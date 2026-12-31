import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, User } from 'firebase/auth';
import { doc, getDoc, getFirestore } from 'firebase/firestore/lite';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const OWNER_EMAILS = [
  'ubamadupossible@gmail.com',
  'anyaeriubapeace@gmail.com',
];

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

const DOCUMENTS_BASE_URL = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/${firebaseConfig.firestoreDatabaseId}/documents`;
const DOC_PATH_PREFIX = `projects/${firebaseConfig.projectId}/databases/${firebaseConfig.firestoreDatabaseId}/documents`;
const RUN_QUERY_URL = `${DOCUMENTS_BASE_URL}:runQuery?key=${encodeURIComponent(firebaseConfig.apiKey)}`;
const BATCH_GET_URL = `${DOCUMENTS_BASE_URL}:batchGet?key=${encodeURIComponent(firebaseConfig.apiKey)}`;

export interface PublicFirestoreDoc {
  id: string;
  data: Record<string, unknown>;
}

export interface PublicDocResult {
  exists: boolean;
  data: Record<string, unknown> | null;
}

function decodeFirestoreValue(raw: unknown): unknown {
  if (!raw || typeof raw !== 'object') return null;
  const val = raw as Record<string, unknown>;
  if ('stringValue' in val) return String(val.stringValue ?? '');
  if ('booleanValue' in val) return Boolean(val.booleanValue);
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('nullValue' in val) return null;
  if ('timestampValue' in val) {
    const ms = Date.parse(String(val.timestampValue));
    return Number.isNaN(ms) ? null : ms;
  }
  if ('arrayValue' in val) {
    const arr = (val.arrayValue as { values?: unknown[] } | undefined)?.values;
    return Array.isArray(arr) ? arr.map(decodeFirestoreValue) : [];
  }
  if ('mapValue' in val) {
    const fields = (val.mapValue as { fields?: Record<string, unknown> } | undefined)?.fields;
    return decodeFirestoreFields(fields);
  }
  return null;
}

function decodeFirestoreFields(fields?: Record<string, unknown>): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  if (!fields || typeof fields !== 'object') return result;
  for (const [key, value] of Object.entries(fields)) {
    result[key] = decodeFirestoreValue(value);
  }
  return result;
}

function isBrowserOffline(): boolean {
  return typeof navigator !== 'undefined' && navigator.onLine === false;
}

/**
 * Queries a publicly readable Firestore collection over the standard REST API
 * using POST :runQuery with a timeout. Returns `null` when offline or when a
 * transient network/CORS error prevents reaching Firestore so callers can keep
 * cached/default content without emitting SDK RPC_ERROR console noise.
 */
export async function runPublicQuery(
  collectionId: string,
  options?: {
    orderByField?: string;
    direction?: 'ASCENDING' | 'DESCENDING';
    limit?: number;
    timeoutMs?: number;
    whereBoolean?: { fieldPath: string; value: boolean };
  },
): Promise<PublicFirestoreDoc[] | null> {
  if (isBrowserOffline()) {
    return null;
  }
  const timeoutMs = options?.timeoutMs ?? 6000;
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;

  const structuredQuery: Record<string, unknown> = {
    from: [{ collectionId }],
  };
  if (options?.whereBoolean) {
    structuredQuery.where = {
      fieldFilter: {
        field: { fieldPath: options.whereBoolean.fieldPath },
        op: 'EQUAL',
        value: { booleanValue: options.whereBoolean.value },
      },
    };
  }
  if (options?.orderByField) {
    structuredQuery.orderBy = [
      {
        field: { fieldPath: options.orderByField },
        direction: options.direction ?? 'ASCENDING',
      },
    ];
  }
  if (typeof options?.limit === 'number') {
    structuredQuery.limit = options.limit;
  }

  try {
    const response = await fetch(RUN_QUERY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ structuredQuery }),
      signal: controller?.signal,
    });
    if (!response.ok) {
      return null;
    }
    const payload = (await response.json()) as Array<{
      document?: { name?: string; fields?: Record<string, unknown> };
    }>;
    if (!Array.isArray(payload)) {
      return [];
    }
    const docs: PublicFirestoreDoc[] = [];
    for (const row of payload) {
      const docObj = row?.document;
      if (!docObj?.name) continue;
      const parts = docObj.name.split('/');
      const id = parts[parts.length - 1] || '';
      if (!id) continue;
      docs.push({ id, data: decodeFirestoreFields(docObj.fields) });
    }
    return docs;
  } catch {
    return null;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/**
 * Fetches a single publicly readable Firestore document using POST :batchGet,
 * which returns HTTP 200 with `{ missing }` instead of HTTP 404 when the doc
 * does not exist yet. Returns `null` on offline/transient network failures.
 */
export async function getPublicDoc(
  collectionId: string,
  docId: string,
  timeoutMs = 6000,
): Promise<PublicDocResult | null> {
  if (isBrowserOffline()) {
    return null;
  }
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
  const fullPath = `${DOC_PATH_PREFIX}/${collectionId}/${docId}`;

  try {
    const response = await fetch(BATCH_GET_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ documents: [fullPath] }),
      signal: controller?.signal,
    });
    if (!response.ok) {
      return null;
    }
    const payload = (await response.json()) as Array<{
      found?: { name?: string; fields?: Record<string, unknown> };
      missing?: string;
    }>;
    const first = Array.isArray(payload) ? payload[0] : undefined;
    if (!first?.found) {
      return { exists: false, data: null };
    }
    return { exists: true, data: decodeFirestoreFields(first.found.fields) };
  } catch {
    return null;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export async function isFirestoreReachable(timeoutMs = 5000): Promise<boolean> {
  if (isBrowserOffline()) {
    return false;
  }
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
  try {
    const response = await fetch(RUN_QUERY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: 'comments' }],
          limit: 1,
        },
      }),
      signal: controller?.signal,
    });
    return response.ok;
  } catch {
    return false;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export async function testConnection(): Promise<boolean> {
  const result = await getPublicDoc('site_meta', 'catalog');
  return result !== null;
}

export async function checkIsAdminUser(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  if (user.email && OWNER_EMAILS.includes(user.email.toLowerCase())) {
    return true;
  }
  const reachable = await isFirestoreReachable();
  if (!reachable) return false;
  const adminPath = `admins/${user.uid}`;
  try {
    const adminSnap = await getDoc(doc(db, 'admins', user.uid));
    return adminSnap.exists();
  } catch (error) {
    console.warn(`Admin verification lookup skipped for ${adminPath}:`, error);
    return false;
  }
}
