import { createContext, useCallback, useContext, useEffect, useState, ReactNode } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  deleteField,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore/lite';
import {
  ARTICLES as DEFAULT_ARTICLES,
  BOOKS as DEFAULT_BOOKS,
  Article,
  Book,
} from '../data/content';
import {
  OperationType,
  auth,
  checkIsAdminUser,
  db,
  getPublicDoc,
  googleProvider,
  handleFirestoreError,
  runPublicQuery,
} from '../lib/firebase';
import { markOwnerDevice } from '../utils/visitorTracker';
import monetizationBlueprintVerticalImg from '../assets/images/monetization_blueprint_vertical_1797021793034.jpg';
import wealthPathwaysVerticalImg from '../assets/images/wealth_pathways_vertical_1797021794929.jpg';
import atmModelVerticalImg from '../assets/images/atm_model_vertical_1797023957914.jpg';
import profitAcceleratorVerticalImg from '../assets/images/profit_accelerator_vertical_1797195159603.jpg';

const MODAL_COVERS_BY_KEY: Record<string, string> = {
  'applying-the-atm-model-to-agriculture': atmModelVerticalImg,
  'agricultural-content-monetization-blueprint': monetizationBlueprintVerticalImg,
  'wealth-pathways-in-agriculture': wealthPathwaysVerticalImg,
  'profit-accelerator-kit': profitAcceleratorVerticalImg,
};

const DEFAULT_BOOK_STORAGE_COVER: Record<string, string> = {
  'applying-the-atm-model-to-agriculture': 'assets/aistudio/Gemini_Generated_Image_nhwb8unhwb8unhwb__1__f670a572.jpeg',
  'agricultural-content-monetization-blueprint': 'assets/aistudio/Gemini_Generated_Image_wwv1nawwv1nawwv1__1__1a7ce176.jpeg',
  'wealth-pathways-in-agriculture': 'assets/aistudio/Gemini_Generated_Image_dozf0tdozf0tdozf__1__738c7a91.jpeg',
  'profit-accelerator-kit': 'assets/aistudio/1797194897473_e7089980.jpg',
};

export type NewBookInput = {
  title: string;
  subtitle: string;
  year: string;
  description: string;
  fullCopy?: string;
  coverImage: string;
  coverFit?: 'cover' | 'contain';
  orderUrl?: string;
  highlights: string[];
};

export type NewArticleInput = {
  title: string;
  category: Article['category'];
  date: string;
  readTime: string;
  excerpt: string;
  content: string;
  author: string;
  image: string;
};

export type CommentTargetType = 'article' | 'book';

export interface CommentItem {
  id: string;
  targetType: CommentTargetType;
  targetId: string;
  authorName: string;
  text: string;
  createdAtMs: number;
}

export type NewCommentInput = {
  targetType: CommentTargetType;
  targetId: string;
  authorName: string;
  text: string;
};

export const NEWSLETTER_EMAIL_REGEX = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export interface NewsletterSubscriberItem {
  id: string;
  email: string;
  source: 'footer';
  createdAtMs: number;
}

export interface ContactMessageItem {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  city: string;
  country: string;
  subject: string;
  message: string;
  createdAtMs: number;
}

export type NewContactMessageInput = {
  name: string;
  email: string;
  whatsapp: string;
  city: string;
  country: string;
  subject: string;
  message: string;
};

export const ENGAGEMENT_PATHWAY_TYPES = [
  'Agronomic Consulting',
  'Agribusiness Consulting',
  'Speaking Engagements',
  'Training & Masterclasses',
  'Mentorship',
  'Kaloné Food Partnerships',
  'B.A.N.K. of A Woman Partnerships',
  'Media & Brand Collaborations',
  'General Enquiries',
] as const;

export interface EngagementRequestItem {
  id: string;
  fullName: string;
  email: string;
  whatsapp: string;
  city: string;
  country: string;
  organization: string;
  engagementType: string;
  details: string;
  createdAtMs: number;
}

export interface EnquiryReplyItem {
  id: string;
  enquiryId: string;
  recipientEmail: string;
  recipientName: string;
  subject: string;
  message: string;
  sentBy: string;
  sentAtMs: number;
}

export interface VisitorLogItem {
  id: string;
  path: string;
  device: 'desktop' | 'mobile' | 'tablet';
  referrer: string;
  sessionId: string;
  createdAtMs: number;
}

export type NewEngagementRequestInput = {
  fullName: string;
  email: string;
  whatsapp: string;
  city: string;
  country: string;
  organization?: string;
  engagementType: string;
  details: string;
};

export interface UpcomingProgrammeItem {
  id: string;
  title: string;
  subtitle: string;
  schedule: string;
  location: string;
  details: string;
  registrationUrl: string;
  registrationLabel: string;
  additionalInfo: string;
  flyerImage: string;
  isLive: boolean;
  sortOrder: number;
  createdAtMs: number;
  updatedAtMs: number;
}

export type NewUpcomingProgrammeInput = {
  title: string;
  subtitle?: string;
  schedule?: string;
  location?: string;
  details: string;
  registrationUrl?: string;
  registrationLabel?: string;
  additionalInfo?: string;
  flyerImage: string;
  isLive?: boolean;
};

interface ContentContextValue {
  books: Book[];
  articles: Article[];
  comments: CommentItem[];
  subscribers: NewsletterSubscriberItem[];
  subscribersLoading: boolean;
  contactMessages: ContactMessageItem[];
  contactMessagesLoading: boolean;
  engagementRequests: EngagementRequestItem[];
  engagementRequestsLoading: boolean;
  enquiryReplies: EnquiryReplyItem[];
  enquiryRepliesLoading: boolean;
  visitorLogs: VisitorLogItem[];
  visitorLogsLoading: boolean;
  liveProgrammes: UpcomingProgrammeItem[];
  liveProgrammesLoaded: boolean;
  adminProgrammes: UpcomingProgrammeItem[];
  adminProgrammesLoading: boolean;
  loading: boolean;
  isSeeded: boolean;
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  adminChecked: boolean;
  signInWithGoogle: () => Promise<void>;
  signOutOwner: () => Promise<void>;
  refreshContent: () => Promise<void>;
  addBook: (input: NewBookInput) => Promise<void>;
  updateBook: (bookId: string, input: NewBookInput) => Promise<void>;
  deleteBook: (bookId: string) => Promise<void>;
  addArticle: (input: NewArticleInput) => Promise<void>;
  updateArticle: (articleId: string, input: NewArticleInput) => Promise<void>;
  deleteArticle: (articleId: string) => Promise<void>;
  addComment: (input: NewCommentInput) => Promise<void>;
  deleteComment: (commentId: string) => Promise<void>;
  subscribeNewsletter: (email: string) => Promise<void>;
  fetchSubscribers: () => Promise<NewsletterSubscriberItem[]>;
  deleteSubscriber: (subscriberId: string) => Promise<void>;
  submitContactMessage: (input: NewContactMessageInput) => Promise<void>;
  fetchContactMessages: () => Promise<ContactMessageItem[]>;
  deleteContactMessage: (messageId: string) => Promise<void>;
  submitEngagementRequest: (input: NewEngagementRequestInput) => Promise<void>;
  fetchEngagementRequests: () => Promise<EngagementRequestItem[]>;
  deleteEngagementRequest: (requestId: string) => Promise<void>;
  fetchEnquiryReplies: () => Promise<EnquiryReplyItem[]>;
  saveEnquiryReply: (reply: {
    enquiryId: string;
    recipientEmail: string;
    recipientName: string;
    subject: string;
    message: string;
  }) => Promise<string>;
  deleteEnquiryReply: (replyId: string) => Promise<void>;
  fetchVisitorLogs: () => Promise<VisitorLogItem[]>;
  clearAllVisitorLogs: () => Promise<number>;
  fetchAdminProgrammes: () => Promise<UpcomingProgrammeItem[]>;
  addUpcomingProgramme: (input: NewUpcomingProgrammeInput) => Promise<void>;
  updateUpcomingProgramme: (programmeId: string, input: NewUpcomingProgrammeInput) => Promise<void>;
  setProgrammeLiveStatus: (programmeId: string, isLive: boolean) => Promise<void>;
  deleteUpcomingProgramme: (programmeId: string) => Promise<void>;
}

const ContentContext = createContext<ContentContextValue | null>(null);

function resolveAssetUrl(pathOrUrl: string): string {
  if (
    !pathOrUrl ||
    pathOrUrl.startsWith('http://') ||
    pathOrUrl.startsWith('https://') ||
    pathOrUrl.startsWith('data:') ||
    pathOrUrl.startsWith('/')
  ) {
    return pathOrUrl;
  }
  return `${import.meta.env.BASE_URL}${pathOrUrl}`;
}

function normalizeStoredAssetUrl(url: string): string {
  const trimmed = url.trim();
  const basePrefix = `${import.meta.env.BASE_URL}assets/`;
  if (trimmed.startsWith(basePrefix)) {
    return `assets/${trimmed.slice(basePrefix.length)}`;
  }
  return trimmed;
}


function makeSlugId(title: string, prefix: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
  const suffix = Math.random().toString(36).slice(2, 8);
  const raw = `${base || prefix}-${suffix}`;
  return raw.slice(0, 120);
}

function clampString(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

function serializeDefaultBook(book: Book, index: number, ownerId: string) {
  const coverImage = DEFAULT_BOOK_STORAGE_COVER[book.id] || clampString(book.coverImage, 250000);
  const payload: Record<string, unknown> = {
    title: clampString(book.title, 200),
    subtitle: clampString(book.subtitle, 300),
    year: clampString(book.year, 20),
    description: clampString(book.description, 1000),
    coverImage,
    modalCoverKey: book.id,
    highlights: book.highlights.map((h) => clampString(h, 500)).filter(Boolean).slice(0, 20),
    sortOrder: index + 1,
    ownerId,
    createdAt: serverTimestamp(),
  };
  if (book.fullCopy?.trim()) {
    payload.fullCopy = clampString(book.fullCopy, 12000);
  }
  if (book.coverFit) {
    payload.coverFit = book.coverFit;
  }
  if (book.orderUrl?.trim()) {
    payload.orderUrl = clampString(book.orderUrl, 500);
  }
  return payload;
}

function serializeDefaultArticle(article: Article, index: number, ownerId: string) {
  return {
    title: clampString(article.title, 250),
    category: article.category,
    date: clampString(article.date, 60),
    readTime: clampString(article.readTime, 40),
    excerpt: clampString(article.excerpt, 1000),
    content: clampString(article.content, 30000),
    author: clampString(article.author, 120),
    image: clampString(article.image, 250000),
    sortOrder: index + 1,
    ownerId,
    createdAt: serverTimestamp(),
  };
}

export function ContentProvider({ children }: { children: ReactNode }) {
  const [books, setBooks] = useState<Book[]>(DEFAULT_BOOKS);
  const [articles, setArticles] = useState<Article[]>(DEFAULT_ARTICLES);
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [subscribers, setSubscribers] = useState<NewsletterSubscriberItem[]>([]);
  const [subscribersLoading, setSubscribersLoading] = useState(false);
  const [contactMessages, setContactMessages] = useState<ContactMessageItem[]>([]);
  const [contactMessagesLoading, setContactMessagesLoading] = useState(false);
  const [engagementRequests, setEngagementRequests] = useState<EngagementRequestItem[]>([]);
  const [engagementRequestsLoading, setEngagementRequestsLoading] = useState(false);
  const [enquiryReplies, setEnquiryReplies] = useState<EnquiryReplyItem[]>([]);
  const [enquiryRepliesLoading, setEnquiryRepliesLoading] = useState(false);
  const [visitorLogs, setVisitorLogs] = useState<VisitorLogItem[]>([]);
  const [visitorLogsLoading, setVisitorLogsLoading] = useState(false);
  const [liveProgrammes, setLiveProgrammes] = useState<UpcomingProgrammeItem[]>([]);
  const [liveProgrammesLoaded, setLiveProgrammesLoaded] = useState(false);
  const [adminProgrammes, setAdminProgrammes] = useState<UpcomingProgrammeItem[]>([]);
  const [adminProgrammesLoading, setAdminProgrammesLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isSeeded, setIsSeeded] = useState(false);

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminChecked, setAdminChecked] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      setAdminChecked(false);
      if (nextUser) {
        const adminStatus = await checkIsAdminUser(nextUser);
        setIsAdmin(adminStatus);
        if (adminStatus) {
          markOwnerDevice();
        } else {
          setSubscribers([]);
          setContactMessages([]);
          setEngagementRequests([]);
          setEnquiryReplies([]);
          setVisitorLogs([]);
          setAdminProgrammes([]);
        }
      } else {
        setIsAdmin(false);
        setSubscribers([]);
        setContactMessages([]);
        setEngagementRequests([]);
        setEnquiryReplies([]);
        setVisitorLogs([]);
        setAdminProgrammes([]);
      }
      setAdminChecked(true);
    });
    return unsubscribe;
  }, []);

  const refreshContent = useCallback(async () => {
    setLoading(true);
    try {
      const [commentDocs, metaResult, liveProgDocs] = await Promise.all([
        runPublicQuery('comments', {
          orderByField: 'createdAt',
          direction: 'DESCENDING',
          limit: 200,
        }),
        getPublicDoc('site_meta', 'catalog'),
        runPublicQuery('upcoming_programmes', {
          whereBoolean: { fieldPath: 'isLive', value: true },
          limit: 20,
        }),
      ]);

      if (liveProgDocs) {
        const parsedLive: UpcomingProgrammeItem[] = liveProgDocs
          .map(({ id, data }) => {
            const parseTs = (val: unknown) => {
              if (typeof val === 'number' && Number.isFinite(val)) return val;
              if (typeof val === 'string' && !Number.isNaN(Date.parse(val))) return Date.parse(val);
              return Date.now();
            };
            return {
              id,
              title: String(data.title || ''),
              subtitle: String(data.subtitle || ''),
              schedule: String(data.schedule || ''),
              location: String(data.location || ''),
              details: String(data.details || ''),
              registrationUrl: String(data.registrationUrl || ''),
              registrationLabel: String(data.registrationLabel || ''),
              additionalInfo: String(data.additionalInfo || ''),
              flyerImage: resolveAssetUrl(String(data.flyerImage || '')),
              isLive: Boolean(data.isLive),
              sortOrder: typeof data.sortOrder === 'number' ? data.sortOrder : 0,
              createdAtMs: parseTs(data.createdAt),
              updatedAtMs: parseTs(data.updatedAt),
            };
          })
          .filter((item) => item.isLive && item.title && item.flyerImage)
          .sort((a, b) => a.sortOrder - b.sortOrder || b.updatedAtMs - a.updatedAtMs);
        setLiveProgrammes(parsedLive);
        setLiveProgrammesLoaded(true);
      } else {
        setLiveProgrammesLoaded(true);
      }

      if (!commentDocs || !metaResult) {
        setLoading(false);
        return;
      }

      const loadedComments: CommentItem[] = commentDocs.map(({ id, data }) => {
        const createdAtVal = data.createdAt;
        const createdAtMs =
          typeof createdAtVal === 'number' && Number.isFinite(createdAtVal)
            ? createdAtVal
            : typeof createdAtVal === 'string' && !Number.isNaN(Date.parse(createdAtVal))
              ? Date.parse(createdAtVal)
              : Date.now();
        return {
          id,
          targetType: data.targetType === 'book' ? 'book' : 'article',
          targetId: String(data.targetId || ''),
          authorName: String(data.authorName || 'Reader'),
          text: String(data.text || ''),
          createdAtMs,
        };
      });
      setComments(loadedComments);

      const seededFlag = Boolean(metaResult.exists && metaResult.data?.seeded === true);
      setIsSeeded(seededFlag);

      if (!seededFlag) {
        setBooks(DEFAULT_BOOKS);
        setArticles(DEFAULT_ARTICLES);
        setLoading(false);
        return;
      }

      const [bookDocs, articleDocs] = await Promise.all([
        runPublicQuery('books', {
          orderByField: 'sortOrder',
          direction: 'ASCENDING',
          limit: 100,
        }),
        runPublicQuery('articles', {
          orderByField: 'sortOrder',
          direction: 'ASCENDING',
          limit: 100,
        }),
      ]);

      if (!bookDocs || !articleDocs) {
        setLoading(false);
        return;
      }

      const loadedBooks: Book[] = bookDocs.map(({ id, data }) => {
        const modalKey = typeof data.modalCoverKey === 'string' ? data.modalCoverKey : '';
        return {
          id,
          title: String(data.title || ''),
          subtitle: String(data.subtitle || ''),
          year: String(data.year || ''),
          description: String(data.description || ''),
          fullCopy: typeof data.fullCopy === 'string' ? data.fullCopy : undefined,
          coverImage: resolveAssetUrl(String(data.coverImage || '')),
          modalCoverImage: MODAL_COVERS_BY_KEY[modalKey],
          coverFit: data.coverFit === 'contain' || data.coverFit === 'cover' ? data.coverFit : undefined,
          orderUrl: typeof data.orderUrl === 'string' && data.orderUrl ? data.orderUrl : undefined,
          highlights: Array.isArray(data.highlights)
            ? data.highlights.filter((item): item is string => typeof item === 'string')
            : [],
        };
      });

      const loadedArticles: Article[] = articleDocs.map(({ id, data }) => ({
        id,
        title: String(data.title || ''),
        category: (data.category as Article['category']) || 'Agribusiness',
        date: String(data.date || ''),
        readTime: String(data.readTime || ''),
        excerpt: String(data.excerpt || ''),
        content: String(data.content || ''),
        author: String(data.author || 'Peace Adaeze'),
        image: resolveAssetUrl(String(data.image || '')),
      }));

      setBooks(loadedBooks);
      setArticles(loadedArticles);
    } catch (err) {
      console.warn('Unable to sync Firestore content, keeping cached content:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshContent();
    const handleOnline = () => {
      void refreshContent();
    };
    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, [refreshContent]);

  const signInWithGoogle = useCallback(async () => {
    const result = await signInWithPopup(auth, googleProvider);
    const adminStatus = await checkIsAdminUser(result.user);
    if (!adminStatus) {
      await signOut(auth);
      throw new Error('Access denied. Only authorized website owners can sign in.');
    }
    markOwnerDevice();
  }, []);

  const signOutOwner = useCallback(async () => {
    await signOut(auth);
  }, []);

  const seedDefaultsIfNeeded = useCallback(
    async (
      uid: string,
      options?: { excludeBookId?: string; excludeArticleId?: string },
    ): Promise<boolean> => {
      const metaRef = doc(db, 'site_meta', 'catalog');
      let metaSnap;
      try {
        metaSnap = await getDoc(metaRef);
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, 'site_meta/catalog');
      }

      if (metaSnap.exists() && metaSnap.data()?.seeded === true) {
        return false;
      }

      const batch = writeBatch(db);
      DEFAULT_BOOKS.forEach((book, idx) => {
        if (options?.excludeBookId && book.id === options.excludeBookId) return;
        batch.set(doc(db, 'books', book.id), serializeDefaultBook(book, idx, uid));
      });
      DEFAULT_ARTICLES.forEach((article, idx) => {
        if (options?.excludeArticleId && article.id === options.excludeArticleId) return;
        batch.set(doc(db, 'articles', article.id), serializeDefaultArticle(article, idx, uid));
      });
      batch.set(metaRef, {
        seeded: true,
        updatedBy: uid,
        updatedAt: serverTimestamp(),
      });

      try {
        await batch.commit();
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, 'site_meta/catalog');
      }
      setIsSeeded(true);
      return true;
    },
    [],
  );

  const addBook = useCallback(
    async (input: NewBookInput) => {
      const uid = auth.currentUser?.uid;
      if (!uid) throw new Error('Please sign in as the website owner first.');

      await seedDefaultsIfNeeded(uid);

      const id = makeSlugId(input.title, 'book');
      const highlights = input.highlights
        .map((h) => clampString(h, 500))
        .filter(Boolean)
        .slice(0, 20);

      const payload: Record<string, unknown> = {
        title: clampString(input.title, 200),
        subtitle: clampString(input.subtitle, 300),
        year: clampString(input.year, 20),
        description: clampString(input.description, 1000),
        coverImage: clampString(input.coverImage, 250000),
        highlights,
        sortOrder: -Date.now(),
        ownerId: uid,
        createdAt: serverTimestamp(),
      };
      if (input.fullCopy?.trim()) {
        payload.fullCopy = clampString(input.fullCopy, 12000);
      }
      if (input.coverFit) {
        payload.coverFit = input.coverFit;
      }
      if (input.orderUrl?.trim()) {
        payload.orderUrl = clampString(input.orderUrl, 500);
      }

      const path = `books/${id}`;
      try {
        await setDoc(doc(db, 'books', id), payload);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, path);
      }

      await refreshContent();
    },
    [refreshContent, seedDefaultsIfNeeded],
  );

  const updateBook = useCallback(
    async (bookId: string, input: NewBookInput) => {
      const uid = auth.currentUser?.uid;
      if (!uid) throw new Error('Please sign in as the website owner first.');

      await seedDefaultsIfNeeded(uid);

      const existingBook = books.find((b) => b.id === bookId);
      const normalizedCover = clampString(normalizeStoredAssetUrl(input.coverImage), 250000);
      const existingNormalizedCover = existingBook
        ? normalizeStoredAssetUrl(existingBook.coverImage)
        : '';
      const coverChanged = Boolean(existingNormalizedCover && normalizedCover !== existingNormalizedCover);

      const highlights = input.highlights
        .map((h) => clampString(h, 500))
        .filter(Boolean)
        .slice(0, 20);

      const updates: Record<string, unknown> = {
        title: clampString(input.title, 200),
        subtitle: clampString(input.subtitle, 300),
        year: clampString(input.year, 20),
        description: clampString(input.description, 1000),
        coverImage: normalizedCover,
        highlights,
        fullCopy: input.fullCopy?.trim() ? clampString(input.fullCopy, 12000) : deleteField(),
        orderUrl: input.orderUrl?.trim() ? clampString(input.orderUrl, 500) : deleteField(),
      };

      if (input.coverFit) {
        updates.coverFit = input.coverFit;
      } else {
        updates.coverFit = deleteField();
      }

      if (coverChanged) {
        updates.modalCoverKey = deleteField();
      }

      const path = `books/${bookId}`;
      try {
        await updateDoc(doc(db, 'books', bookId), updates);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, path);
      }

      await refreshContent();
    },
    [books, refreshContent, seedDefaultsIfNeeded],
  );

  const deleteBook = useCallback(
    async (bookId: string) => {
      const uid = auth.currentUser?.uid;
      if (!uid) throw new Error('Please sign in as the website owner first.');

      const seededJustNow = await seedDefaultsIfNeeded(uid, { excludeBookId: bookId });
      if (!seededJustNow) {
        const path = `books/${bookId}`;
        try {
          await deleteDoc(doc(db, 'books', bookId));
        } catch (err) {
          handleFirestoreError(err, OperationType.DELETE, path);
        }
      }

      await refreshContent();
    },
    [refreshContent, seedDefaultsIfNeeded],
  );

  const addArticle = useCallback(
    async (input: NewArticleInput) => {
      const uid = auth.currentUser?.uid;
      if (!uid) throw new Error('Please sign in as the website owner first.');

      await seedDefaultsIfNeeded(uid);

      const id = makeSlugId(input.title, 'article');
      const payload = {
        title: clampString(input.title, 250),
        category: input.category,
        date: clampString(input.date, 60),
        readTime: clampString(input.readTime, 40),
        excerpt: clampString(input.excerpt, 1000),
        content: clampString(input.content, 30000),
        author: clampString(input.author, 120),
        image: clampString(normalizeStoredAssetUrl(input.image), 250000),
        sortOrder: -Date.now(),
        ownerId: uid,
        createdAt: serverTimestamp(),
      };

      const path = `articles/${id}`;
      try {
        await setDoc(doc(db, 'articles', id), payload);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, path);
      }

      await refreshContent();
    },
    [refreshContent, seedDefaultsIfNeeded],
  );

  const updateArticle = useCallback(
    async (articleId: string, input: NewArticleInput) => {
      const uid = auth.currentUser?.uid;
      if (!uid) throw new Error('Please sign in as the website owner first.');

      await seedDefaultsIfNeeded(uid);

      const updates = {
        title: clampString(input.title, 250),
        category: input.category,
        date: clampString(input.date, 60),
        readTime: clampString(input.readTime, 40),
        excerpt: clampString(input.excerpt, 1000),
        content: clampString(input.content, 30000),
        author: clampString(input.author, 120),
        image: clampString(normalizeStoredAssetUrl(input.image), 250000),
      };

      const path = `articles/${articleId}`;
      try {
        await updateDoc(doc(db, 'articles', articleId), updates);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, path);
      }

      await refreshContent();
    },
    [refreshContent, seedDefaultsIfNeeded],
  );

  const deleteArticle = useCallback(
    async (articleId: string) => {
      const uid = auth.currentUser?.uid;
      if (!uid) throw new Error('Please sign in as the website owner first.');

      const seededJustNow = await seedDefaultsIfNeeded(uid, { excludeArticleId: articleId });
      if (!seededJustNow) {
        const path = `articles/${articleId}`;
        try {
          await deleteDoc(doc(db, 'articles', articleId));
        } catch (err) {
          handleFirestoreError(err, OperationType.DELETE, path);
        }
      }

      await refreshContent();
    },
    [refreshContent, seedDefaultsIfNeeded],
  );

  const addComment = useCallback(
    async (input: NewCommentInput) => {
      const cleanAuthor = clampString(input.authorName, 80);
      const cleanText = clampString(input.text, 1500);
      const cleanTargetId = clampString(input.targetId, 128);
      if (!cleanAuthor || !cleanText || !cleanTargetId) {
        throw new Error('Please enter your name and comment.');
      }

      const id = makeSlugId('comment', 'c');
      const payload = {
        targetType: input.targetType,
        targetId: cleanTargetId,
        authorName: cleanAuthor,
        text: cleanText,
        createdAt: serverTimestamp(),
      };

      const path = `comments/${id}`;
      try {
        await setDoc(doc(db, 'comments', id), payload);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, path);
      }

      await refreshContent();
    },
    [refreshContent],
  );

  const deleteComment = useCallback(
    async (commentId: string) => {
      const uid = auth.currentUser?.uid;
      if (!uid) throw new Error('Please sign in as the website owner first.');

      const path = `comments/${commentId}`;
      try {
        await deleteDoc(doc(db, 'comments', commentId));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, path);
      }

      await refreshContent();
    },
    [refreshContent],
  );

  const subscribeNewsletter = useCallback(async (rawEmail: string) => {
    const cleanEmail = rawEmail.trim().toLowerCase().slice(0, 254);
    if (cleanEmail.length < 5 || cleanEmail.length > 254 || !NEWSLETTER_EMAIL_REGEX.test(cleanEmail)) {
      throw new Error('Please enter a valid email address.');
    }

    const id = makeSlugId('sub', 's');
    const path = `newsletter_subscribers/${id}`;
    try {
      await setDoc(doc(db, 'newsletter_subscribers', id), {
        email: cleanEmail,
        source: 'footer',
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    }
  }, []);

  const fetchSubscribers = useCallback(async (): Promise<NewsletterSubscriberItem[]> => {
    const currentUser = auth.currentUser;
    if (!currentUser || !currentUser.emailVerified) {
      setSubscribers([]);
      return [];
    }

    setSubscribersLoading(true);
    try {
      const q = query(
        collection(db, 'newsletter_subscribers'),
        orderBy('createdAt', 'desc'),
        limit(1000),
      );
      const snapshot = await getDocs(q);
      const loaded: NewsletterSubscriberItem[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        const createdAtRaw = data.createdAt as { toMillis?: () => number } | number | string | undefined;
        let createdAtMs = Date.now();
        if (createdAtRaw && typeof createdAtRaw === 'object' && typeof createdAtRaw.toMillis === 'function') {
          createdAtMs = createdAtRaw.toMillis();
        } else if (typeof createdAtRaw === 'number' && Number.isFinite(createdAtRaw)) {
          createdAtMs = createdAtRaw;
        } else if (typeof createdAtRaw === 'string' && !Number.isNaN(Date.parse(createdAtRaw))) {
          createdAtMs = Date.parse(createdAtRaw);
        }
        return {
          id: docSnap.id,
          email: String(data.email || '').trim().toLowerCase(),
          source: 'footer',
          createdAtMs,
        };
      });
      setSubscribers(loaded);
      return loaded;
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'newsletter_subscribers');
    } finally {
      setSubscribersLoading(false);
    }
  }, []);

  const deleteSubscriber = useCallback(async (subscriberId: string) => {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Please sign in as the website owner first.');

    const path = `newsletter_subscribers/${subscriberId}`;
    try {
      await deleteDoc(doc(db, 'newsletter_subscribers', subscriberId));
      setSubscribers((prev) => prev.filter((item) => item.id !== subscriberId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  }, []);

  const submitContactMessage = useCallback(async (input: NewContactMessageInput) => {
    const cleanName = clampString(input.name, 120);
    const cleanEmail = input.email.trim().toLowerCase().slice(0, 254);
    const cleanWhatsapp = clampString(input.whatsapp, 40);
    const cleanCity = clampString(input.city, 100);
    const cleanCountry = clampString(input.country, 100);
    const cleanSubject = clampString(input.subject, 200);
    const cleanMessage = clampString(input.message, 5000);

    if (
      cleanEmail.length < 5 ||
      cleanEmail.length > 254 ||
      !NEWSLETTER_EMAIL_REGEX.test(cleanEmail)
    ) {
      throw new Error('Please enter a valid email address.');
    }
    if (cleanWhatsapp.length < 3) {
      throw new Error('Please enter a valid WhatsApp contact number.');
    }
    if (!cleanName || !cleanCity || !cleanCountry || !cleanSubject || !cleanMessage) {
      throw new Error('Please fill in all required fields.');
    }

    const id = makeSlugId('msg', 'm');
    const path = `contact_messages/${id}`;
    try {
      await setDoc(doc(db, 'contact_messages', id), {
        name: cleanName,
        email: cleanEmail,
        whatsapp: cleanWhatsapp,
        city: cleanCity,
        country: cleanCountry,
        subject: cleanSubject,
        message: cleanMessage,
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    }
  }, []);

  const fetchContactMessages = useCallback(async (): Promise<ContactMessageItem[]> => {
    const currentUser = auth.currentUser;
    if (!currentUser || !currentUser.emailVerified) {
      setContactMessages([]);
      return [];
    }

    setContactMessagesLoading(true);
    try {
      const q = query(
        collection(db, 'contact_messages'),
        orderBy('createdAt', 'desc'),
        limit(500),
      );
      const snapshot = await getDocs(q);
      const loaded: ContactMessageItem[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        const createdAtRaw = data.createdAt as { toMillis?: () => number } | number | string | undefined;
        let createdAtMs = Date.now();
        if (createdAtRaw && typeof createdAtRaw === 'object' && typeof createdAtRaw.toMillis === 'function') {
          createdAtMs = createdAtRaw.toMillis();
        } else if (typeof createdAtRaw === 'number' && Number.isFinite(createdAtRaw)) {
          createdAtMs = createdAtRaw;
        } else if (typeof createdAtRaw === 'string' && !Number.isNaN(Date.parse(createdAtRaw))) {
          createdAtMs = Date.parse(createdAtRaw);
        }
        return {
          id: docSnap.id,
          name: String(data.name || ''),
          email: String(data.email || '').trim().toLowerCase(),
          whatsapp: String(data.whatsapp || ''),
          city: String(data.city || ''),
          country: String(data.country || ''),
          subject: String(data.subject || ''),
          message: String(data.message || ''),
          createdAtMs,
        };
      });
      setContactMessages(loaded);
      return loaded;
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'contact_messages');
    } finally {
      setContactMessagesLoading(false);
    }
  }, []);

  const deleteContactMessage = useCallback(async (messageId: string) => {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Please sign in as the website owner first.');

    const path = `contact_messages/${messageId}`;
    try {
      await deleteDoc(doc(db, 'contact_messages', messageId));
      setContactMessages((prev) => prev.filter((item) => item.id !== messageId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  }, []);

  const submitEngagementRequest = useCallback(async (input: NewEngagementRequestInput) => {
    const cleanFullName = clampString(input.fullName, 120);
    const cleanEmail = input.email.trim().toLowerCase().slice(0, 254);
    const cleanWhatsapp = clampString(input.whatsapp, 40);
    const cleanCity = clampString(input.city, 100);
    const cleanCountry = clampString(input.country, 100);
    const cleanOrganization = clampString(input.organization || '', 150);
    const cleanEngagementType = clampString(input.engagementType, 100);
    const cleanDetails = clampString(input.details, 8000);

    if (
      cleanEmail.length < 5 ||
      cleanEmail.length > 254 ||
      !NEWSLETTER_EMAIL_REGEX.test(cleanEmail)
    ) {
      throw new Error('Please enter a valid email address.');
    }
    if (cleanWhatsapp.length < 3) {
      throw new Error('Please enter a valid WhatsApp contact number.');
    }
    if (
      !(ENGAGEMENT_PATHWAY_TYPES as readonly string[]).includes(cleanEngagementType)
    ) {
      throw new Error('Please select a valid engagement pathway.');
    }
    if (!cleanFullName || !cleanCity || !cleanCountry || !cleanDetails) {
      throw new Error('Please fill in all required engagement details.');
    }

    const id = makeSlugId('enq', 'e');
    const path = `engagement_requests/${id}`;
    try {
      await setDoc(doc(db, 'engagement_requests', id), {
        fullName: cleanFullName,
        email: cleanEmail,
        whatsapp: cleanWhatsapp,
        city: cleanCity,
        country: cleanCountry,
        organization: cleanOrganization,
        engagementType: cleanEngagementType,
        details: cleanDetails,
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    }
  }, []);

  const fetchEngagementRequests = useCallback(async (): Promise<EngagementRequestItem[]> => {
    const currentUser = auth.currentUser;
    if (!currentUser || !currentUser.emailVerified) {
      setEngagementRequests([]);
      return [];
    }

    setEngagementRequestsLoading(true);
    try {
      const q = query(
        collection(db, 'engagement_requests'),
        orderBy('createdAt', 'desc'),
        limit(500),
      );
      const snapshot = await getDocs(q);
      const loaded: EngagementRequestItem[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        const createdAtRaw = data.createdAt as { toMillis?: () => number } | number | string | undefined;
        let createdAtMs = Date.now();
        if (createdAtRaw && typeof createdAtRaw === 'object' && typeof createdAtRaw.toMillis === 'function') {
          createdAtMs = createdAtRaw.toMillis();
        } else if (typeof createdAtRaw === 'number' && Number.isFinite(createdAtRaw)) {
          createdAtMs = createdAtRaw;
        } else if (typeof createdAtRaw === 'string' && !Number.isNaN(Date.parse(createdAtRaw))) {
          createdAtMs = Date.parse(createdAtRaw);
        }
        return {
          id: docSnap.id,
          fullName: String(data.fullName || ''),
          email: String(data.email || '').trim().toLowerCase(),
          whatsapp: String(data.whatsapp || ''),
          city: String(data.city || ''),
          country: String(data.country || ''),
          organization: String(data.organization || ''),
          engagementType: String(data.engagementType || ''),
          details: String(data.details || ''),
          createdAtMs,
        };
      });
      setEngagementRequests(loaded);
      return loaded;
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'engagement_requests');
    } finally {
      setEngagementRequestsLoading(false);
    }
  }, []);

  const deleteEngagementRequest = useCallback(async (requestId: string) => {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Please sign in as the website owner first.');

    const path = `engagement_requests/${requestId}`;
    try {
      await deleteDoc(doc(db, 'engagement_requests', requestId));
      setEngagementRequests((prev) => prev.filter((item) => item.id !== requestId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  }, []);

  const fetchEnquiryReplies = useCallback(async (): Promise<EnquiryReplyItem[]> => {
    const currentUser = auth.currentUser;
    if (!currentUser || !currentUser.emailVerified) {
      setEnquiryReplies([]);
      return [];
    }

    setEnquiryRepliesLoading(true);
    try {
      const q = query(
        collection(db, 'enquiry_replies'),
        orderBy('sentAt', 'desc'),
        limit(500),
      );
      const snapshot = await getDocs(q);
      const loaded: EnquiryReplyItem[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        const sentAtRaw = data.sentAt as { toMillis?: () => number } | number | string | undefined;
        let sentAtMs = Date.now();
        if (sentAtRaw && typeof sentAtRaw === 'object' && typeof sentAtRaw.toMillis === 'function') {
          sentAtMs = sentAtRaw.toMillis();
        } else if (typeof sentAtRaw === 'number' && Number.isFinite(sentAtRaw)) {
          sentAtMs = sentAtRaw;
        } else if (typeof sentAtRaw === 'string' && !Number.isNaN(Date.parse(sentAtRaw))) {
          sentAtMs = Date.parse(sentAtRaw);
        }
        return {
          id: docSnap.id,
          enquiryId: String(data.enquiryId || ''),
          recipientEmail: String(data.recipientEmail || '').trim().toLowerCase(),
          recipientName: String(data.recipientName || ''),
          subject: String(data.subject || ''),
          message: String(data.message || ''),
          sentBy: String(data.sentBy || ''),
          sentAtMs,
        };
      });
      setEnquiryReplies(loaded);
      return loaded;
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'enquiry_replies');
    } finally {
      setEnquiryRepliesLoading(false);
    }
  }, []);

  const saveEnquiryReply = useCallback(
    async (reply: {
      enquiryId: string;
      recipientEmail: string;
      recipientName: string;
      subject: string;
      message: string;
    }): Promise<string> => {
      const currentUser = auth.currentUser;
      if (!currentUser || !currentUser.emailVerified) {
        throw new Error('Please sign in as the website owner first.');
      }
      const replyId = `rep_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      const docPath = `enquiry_replies/${replyId}`;
      try {
        await setDoc(doc(db, 'enquiry_replies', replyId), {
          enquiryId: reply.enquiryId.trim().slice(0, 128),
          recipientEmail: reply.recipientEmail.trim().toLowerCase().slice(0, 254),
          recipientName: reply.recipientName.trim().slice(0, 120),
          subject: reply.subject.trim().slice(0, 200),
          message: reply.message.trim().slice(0, 5000),
          sentBy: currentUser.uid,
          sentAt: serverTimestamp(),
        });
        const newItem: EnquiryReplyItem = {
          id: replyId,
          enquiryId: reply.enquiryId.trim(),
          recipientEmail: reply.recipientEmail.trim().toLowerCase(),
          recipientName: reply.recipientName.trim(),
          subject: reply.subject.trim(),
          message: reply.message.trim(),
          sentBy: currentUser.uid,
          sentAtMs: Date.now(),
        };
        setEnquiryReplies((prev) => [newItem, ...prev]);
        return replyId;
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, docPath);
      }
    },
    [],
  );

  const deleteEnquiryReply = useCallback(async (replyId: string) => {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Please sign in as the website owner first.');

    const path = `enquiry_replies/${replyId}`;
    try {
      await deleteDoc(doc(db, 'enquiry_replies', replyId));
      setEnquiryReplies((prev) => prev.filter((r) => r.id !== replyId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  }, []);

  const fetchVisitorLogs = useCallback(async (): Promise<VisitorLogItem[]> => {
    const currentUser = auth.currentUser;
    if (!currentUser || !currentUser.emailVerified) {
      setVisitorLogs([]);
      return [];
    }

    setVisitorLogsLoading(true);
    try {
      const q = query(
        collection(db, 'visitor_logs'),
        orderBy('createdAt', 'desc'),
        limit(500),
      );
      const snapshot = await getDocs(q);
      const loaded: VisitorLogItem[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        const createdAtRaw = data.createdAt as { toMillis?: () => number } | number | string | undefined;
        let createdAtMs = Date.now();
        if (createdAtRaw && typeof createdAtRaw === 'object' && typeof createdAtRaw.toMillis === 'function') {
          createdAtMs = createdAtRaw.toMillis();
        } else if (typeof createdAtRaw === 'number' && Number.isFinite(createdAtRaw)) {
          createdAtMs = createdAtRaw;
        } else if (typeof createdAtRaw === 'string' && !Number.isNaN(Date.parse(createdAtRaw))) {
          createdAtMs = Date.parse(createdAtRaw);
        }
        return {
          id: docSnap.id,
          path: String(data.path || '/'),
          device: (data.device === 'mobile' || data.device === 'tablet' ? data.device : 'desktop') as 'desktop' | 'mobile' | 'tablet',
          referrer: String(data.referrer || 'Direct'),
          sessionId: String(data.sessionId || ''),
          createdAtMs,
        };
      });
      setVisitorLogs(loaded);
      return loaded;
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'visitor_logs');
    } finally {
      setVisitorLogsLoading(false);
    }
  }, []);

  const clearAllVisitorLogs = useCallback(async (): Promise<number> => {
    const currentUser = auth.currentUser;
    if (!currentUser || !currentUser.emailVerified) {
      throw new Error('You must be signed in as an authorized owner to clean visitor statistics.');
    }

    setVisitorLogsLoading(true);
    let totalDeleted = 0;
    try {
      while (true) {
        const snap = await getDocs(query(collection(db, 'visitor_logs'), limit(400)));
        if (snap.empty) break;
        const batch = writeBatch(db);
        snap.docs.forEach((docSnap) => {
          batch.delete(docSnap.ref);
        });
        await batch.commit();
        totalDeleted += snap.size;
        if (snap.size < 400) break;
      }
      setVisitorLogs([]);
      return totalDeleted;
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, 'visitor_logs');
    } finally {
      setVisitorLogsLoading(false);
    }
  }, []);

  const normalizeRegistrationUrl = (rawUrl?: string): string => {
    const trimmed = clampString(rawUrl || '', 500);
    if (!trimmed) return '';
    if (trimmed.startsWith('/')) return trimmed;
    const withProtocol = /^www\./i.test(trimmed) ? `https://${trimmed}` : trimmed;
    if (!/^https?:\/\//i.test(withProtocol)) {
      throw new Error('Registration link must start with https://, http://, or /.');
    }
    return withProtocol.slice(0, 500);
  };

  const fetchAdminProgrammes = useCallback(async (): Promise<UpcomingProgrammeItem[]> => {
    const currentUser = auth.currentUser;
    if (!currentUser || !currentUser.emailVerified) {
      setAdminProgrammes([]);
      return [];
    }

    setAdminProgrammesLoading(true);
    try {
      const q = query(
        collection(db, 'upcoming_programmes'),
        orderBy('sortOrder', 'asc'),
        limit(50),
      );
      const snapshot = await getDocs(q);
      const parseTs = (raw: unknown) => {
        const obj = raw as { toMillis?: () => number } | number | string | undefined;
        if (obj && typeof obj === 'object' && typeof obj.toMillis === 'function') {
          return obj.toMillis();
        }
        if (typeof obj === 'number' && Number.isFinite(obj)) return obj;
        if (typeof obj === 'string' && !Number.isNaN(Date.parse(obj))) return Date.parse(obj);
        return Date.now();
      };
      const loaded: UpcomingProgrammeItem[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          title: String(data.title || ''),
          subtitle: String(data.subtitle || ''),
          schedule: String(data.schedule || ''),
          location: String(data.location || ''),
          details: String(data.details || ''),
          registrationUrl: String(data.registrationUrl || ''),
          registrationLabel: String(data.registrationLabel || ''),
          additionalInfo: String(data.additionalInfo || ''),
          flyerImage: resolveAssetUrl(String(data.flyerImage || '')),
          isLive: Boolean(data.isLive),
          sortOrder: typeof data.sortOrder === 'number' ? data.sortOrder : 0,
          createdAtMs: parseTs(data.createdAt),
          updatedAtMs: parseTs(data.updatedAt),
        };
      });
      setAdminProgrammes(loaded);
      return loaded;
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'upcoming_programmes');
    } finally {
      setAdminProgrammesLoading(false);
    }
  }, []);

  const addUpcomingProgramme = useCallback(
    async (input: NewUpcomingProgrammeInput) => {
      const uid = auth.currentUser?.uid;
      if (!uid) throw new Error('Please sign in as the website owner first.');

      const cleanTitle = clampString(input.title, 200);
      const cleanDetails = clampString(input.details, 4000);
      const cleanFlyer = clampString(normalizeStoredAssetUrl(input.flyerImage), 250000);
      const cleanRegUrl = normalizeRegistrationUrl(input.registrationUrl);

      if (!cleanTitle || !cleanDetails || !cleanFlyer) {
        throw new Error('Please provide a programme title, details, and flier image.');
      }

      const id = makeSlugId(cleanTitle, 'prog');
      const path = `upcoming_programmes/${id}`;
      try {
        await setDoc(doc(db, 'upcoming_programmes', id), {
          title: cleanTitle,
          subtitle: clampString(input.subtitle || '', 300),
          schedule: clampString(input.schedule || '', 120),
          location: clampString(input.location || '', 120),
          details: cleanDetails,
          registrationUrl: cleanRegUrl,
          registrationLabel: clampString(input.registrationLabel || '', 60),
          additionalInfo: clampString(input.additionalInfo || '', 500),
          flyerImage: cleanFlyer,
          isLive: Boolean(input.isLive),
          sortOrder: -Date.now(),
          ownerId: uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, path);
      }

      await Promise.all([fetchAdminProgrammes(), refreshContent()]);
    },
    [fetchAdminProgrammes, refreshContent],
  );

  const updateUpcomingProgramme = useCallback(
    async (programmeId: string, input: NewUpcomingProgrammeInput) => {
      const uid = auth.currentUser?.uid;
      if (!uid) throw new Error('Please sign in as the website owner first.');

      const cleanTitle = clampString(input.title, 200);
      const cleanDetails = clampString(input.details, 4000);
      const cleanFlyer = clampString(normalizeStoredAssetUrl(input.flyerImage), 250000);
      const cleanRegUrl = normalizeRegistrationUrl(input.registrationUrl);

      if (!cleanTitle || !cleanDetails || !cleanFlyer) {
        throw new Error('Please provide a programme title, details, and flier image.');
      }

      const updates: Record<string, unknown> = {
        title: cleanTitle,
        subtitle: clampString(input.subtitle || '', 300),
        schedule: clampString(input.schedule || '', 120),
        location: clampString(input.location || '', 120),
        details: cleanDetails,
        registrationUrl: cleanRegUrl,
        registrationLabel: clampString(input.registrationLabel || '', 60),
        additionalInfo: clampString(input.additionalInfo || '', 500),
        flyerImage: cleanFlyer,
        updatedAt: serverTimestamp(),
      };
      if (typeof input.isLive === 'boolean') {
        updates.isLive = input.isLive;
      }

      const path = `upcoming_programmes/${programmeId}`;
      try {
        await updateDoc(doc(db, 'upcoming_programmes', programmeId), updates);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, path);
      }

      await Promise.all([fetchAdminProgrammes(), refreshContent()]);
    },
    [fetchAdminProgrammes, refreshContent],
  );

  const setProgrammeLiveStatus = useCallback(
    async (programmeId: string, isLive: boolean) => {
      const uid = auth.currentUser?.uid;
      if (!uid) throw new Error('Please sign in as the website owner first.');

      const path = `upcoming_programmes/${programmeId}`;
      try {
        await updateDoc(doc(db, 'upcoming_programmes', programmeId), {
          isLive,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, path);
      }

      await Promise.all([fetchAdminProgrammes(), refreshContent()]);
    },
    [fetchAdminProgrammes, refreshContent],
  );

  const deleteUpcomingProgramme = useCallback(
    async (programmeId: string) => {
      const uid = auth.currentUser?.uid;
      if (!uid) throw new Error('Please sign in as the website owner first.');

      const path = `upcoming_programmes/${programmeId}`;
      try {
        await deleteDoc(doc(db, 'upcoming_programmes', programmeId));
        setAdminProgrammes((prev) => prev.filter((item) => item.id !== programmeId));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, path);
      }

      await refreshContent();
    },
    [refreshContent],
  );

  return (
    <ContentContext.Provider
      value={{
        books,
        articles,
        comments,
        subscribers,
        subscribersLoading,
        contactMessages,
        contactMessagesLoading,
        engagementRequests,
        engagementRequestsLoading,
        enquiryReplies,
        enquiryRepliesLoading,
        visitorLogs,
        visitorLogsLoading,
        liveProgrammes,
        liveProgrammesLoaded,
        adminProgrammes,
        adminProgrammesLoading,
        loading,
        isSeeded,
        user,
        authReady,
        isAdmin,
        adminChecked,
        signInWithGoogle,
        signOutOwner,
        refreshContent,
        addBook,
        updateBook,
        deleteBook,
        addArticle,
        updateArticle,
        deleteArticle,
        addComment,
        deleteComment,
        subscribeNewsletter,
        fetchSubscribers,
        deleteSubscriber,
        submitContactMessage,
        fetchContactMessages,
        deleteContactMessage,
        submitEngagementRequest,
        fetchEngagementRequests,
        deleteEngagementRequest,
        fetchEnquiryReplies,
        saveEnquiryReply,
        deleteEnquiryReply,
        fetchVisitorLogs,
        clearAllVisitorLogs,
        fetchAdminProgrammes,
        addUpcomingProgramme,
        updateUpcomingProgramme,
        setProgrammeLiveStatus,
        deleteUpcomingProgramme,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
}

export function useContent(): ContentContextValue {
  const ctx = useContext(ContentContext);
  if (!ctx) {
    throw new Error('useContent must be used inside ContentProvider');
  }
  return ctx;
}
