import { doc, serverTimestamp, setDoc } from 'firebase/firestore/lite';
import { auth, db, OWNER_EMAILS } from '../lib/firebase';

const SESSION_KEY = 'pa_anonymous_sid';
const LAST_TRACK_KEY = 'pa_last_tracked';
const OWNER_DEVICE_KEY = 'pa_is_owner_device';

export function isOwnerDevice(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(OWNER_DEVICE_KEY) === '1';
  } catch {
    return false;
  }
}

export function markOwnerDevice(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(OWNER_DEVICE_KEY, '1');
  } catch {
    // Ignore storage failures in restricted browsing contexts
  }
}

function isSignedInOwner(): boolean {
  const email = auth.currentUser?.email?.toLowerCase();
  return Boolean(email && OWNER_EMAILS.includes(email));
}

function getSessionId(): string {
  if (typeof window === 'undefined') return 'server_session';
  try {
    let sid = window.sessionStorage.getItem(SESSION_KEY);
    if (!sid) {
      sid = `s_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;
      window.sessionStorage.setItem(SESSION_KEY, sid);
    }
    return sid;
  } catch {
    return `s_fallback_${Date.now().toString(36)}`;
  }
}

function getDeviceType(): 'mobile' | 'tablet' | 'desktop' {
  if (typeof window === 'undefined') return 'desktop';
  const ua = navigator.userAgent.toLowerCase();
  const width = window.innerWidth;
  if (/ipad|tablet|(android(?!.*mobile))/i.test(ua) || (width >= 640 && width < 1024 && navigator.maxTouchPoints > 0)) {
    return 'tablet';
  }
  if (/mobile|iphone|ipod|blackberry|opera mini|iemobile|wpdesktop/i.test(ua) || width < 640) {
    return 'mobile';
  }
  return 'desktop';
}

function getCleanReferrer(): string {
  if (typeof document === 'undefined' || !document.referrer) return 'Direct';
  try {
    const url = new URL(document.referrer);
    if (url.hostname === window.location.hostname) {
      return 'Direct';
    }
    return url.hostname.slice(0, 250);
  } catch {
    return 'Direct';
  }
}

export async function trackPageView(rawPath: string, isAdminUser = false): Promise<void> {
  if (typeof window === 'undefined') return;
  const path = (rawPath.split('?')[0].split('#')[0] || '/').slice(0, 150);

  // Skip tracking admin routes, signed-in owners, and browsers marked as owner devices
  if (path.startsWith('/admin') || isAdminUser || isSignedInOwner() || isOwnerDevice()) {
    return;
  }

  // Deduplicate rapid repeat hits to the same page in the current session within 3 minutes
  const now = Date.now();
  try {
    const lastTrackRaw = window.sessionStorage.getItem(LAST_TRACK_KEY);
    if (lastTrackRaw) {
      const parsed = JSON.parse(lastTrackRaw) as { path: string; time: number };
      if (parsed.path === path && now - parsed.time < 180000) {
        return; // debounce
      }
    }
    window.sessionStorage.setItem(LAST_TRACK_KEY, JSON.stringify({ path, time: now }));
  } catch {
    // sessionStorage might be restricted; continue safely
  }

  const sessionId = getSessionId();
  const device = getDeviceType();
  const referrer = getCleanReferrer();
  const logId = `v_${now}_${Math.random().toString(36).slice(2, 8)}`;

  try {
    await setDoc(doc(db, 'visitor_logs', logId), {
      path,
      device,
      referrer,
      sessionId,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    // Non-blocking background telemetry error
    console.debug('Visitor track event deferred:', err);
  }
}
