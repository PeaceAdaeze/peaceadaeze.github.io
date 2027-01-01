import { useState, useEffect, useRef, FormEvent, ChangeEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  BookOpen,
  FileText,
  MessageSquare,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  ShieldCheck,
  Upload,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
  Lock,
  Save,
  X,
  Mail,
  Download,
  RefreshCw,
  Inbox,
  MapPin,
  Phone,
  Briefcase,
  Building2,
  Megaphone,
  Calendar,
  Radio,
  EyeOff,
  Send,
  CornerDownRight,
  History,
  BarChart3,
  Users,
  Globe,
  Monitor,
  Smartphone,
  Tablet,
  Clock,
} from 'lucide-react';
import {
  useContent,
  NewsletterSubscriberItem,
  UpcomingProgrammeItem,
  EngagementRequestItem,
  EnquiryReplyItem,
} from '../context/ContentContext';
import { Article, Book } from '../data/content';
import { OWNER_EMAILS } from '../lib/firebase';
import { compressImageToDataUrl } from '../utils/imageCompression';
import { isOwnerDevice } from '../utils/visitorTracker';

const DEFAULT_ARTICLE_IMAGE =
  'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&q=80&w=1000';
const DEFAULT_BOOK_IMAGE =
  'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=1000';

const ARTICLE_CATEGORIES: Article['category'][] = [
  'Agribusiness',
  'Agronomy',
  'Purpose & Leadership',
  'Women Empowerment',
];

function formatTodayDate(): string {
  return new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatCommentDate(ms: number): string {
  return new Date(ms).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function escapeCsvCell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export default function Admin() {
  const {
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
    adminProgrammes,
    adminProgrammesLoading,
    loading,
    user,
    authReady,
    isAdmin,
    adminChecked,
    signInWithGoogle,
    signOutOwner,
    addBook,
    updateBook,
    deleteBook,
    addArticle,
    updateArticle,
    deleteArticle,
    deleteComment,
    fetchSubscribers,
    deleteSubscriber,
    fetchContactMessages,
    deleteContactMessage,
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
  } = useContent();

  const [searchParams, setSearchParams] = useSearchParams();
  const bookFormRef = useRef<HTMLFormElement | null>(null);
  const articleFormRef = useRef<HTMLFormElement | null>(null);
  const programmeFormRef = useRef<HTMLFormElement | null>(null);

  const [activeTab, setActiveTab] = useState<
    'books' | 'articles' | 'programmes' | 'comments' | 'subscribers' | 'messages' | 'enquiries' | 'visitors'
  >('books');
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  // Book form state
  const [editingBookId, setEditingBookId] = useState<string | null>(null);
  const [bookTitle, setBookTitle] = useState('');
  const [bookSubtitle, setBookSubtitle] = useState('');
  const [bookYear, setBookYear] = useState(String(new Date().getFullYear()));
  const [bookDescription, setBookDescription] = useState('');
  const [bookFullCopy, setBookFullCopy] = useState('');
  const [bookHighlightsText, setBookHighlightsText] = useState('');
  const [bookOrderUrl, setBookOrderUrl] = useState('');
  const [bookCoverImage, setBookCoverImage] = useState('');
  const [bookCoverFit, setBookCoverFit] = useState<'cover' | 'contain'>('cover');
  const [bookSubmitting, setBookSubmitting] = useState(false);
  const [bookImageBusy, setBookImageBusy] = useState(false);

  // Article form state
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);
  const [articleTitle, setArticleTitle] = useState('');
  const [articleCategory, setArticleCategory] = useState<Article['category']>('Agribusiness');
  const [articleAuthor, setArticleAuthor] = useState('Peace Adaeze');
  const [articleDate, setArticleDate] = useState(formatTodayDate());
  const [articleReadTime, setArticleReadTime] = useState('5 min read');
  const [articleExcerpt, setArticleExcerpt] = useState('');
  const [articleContent, setArticleContent] = useState('');
  const [articleImage, setArticleImage] = useState('');
  const [articleSubmitting, setArticleSubmitting] = useState(false);
  const [articleImageBusy, setArticleImageBusy] = useState(false);

  // Upcoming programme form state
  const [editingProgrammeId, setEditingProgrammeId] = useState<string | null>(null);
  const [progTitle, setProgTitle] = useState('');
  const [progSubtitle, setProgSubtitle] = useState('');
  const [progSchedule, setProgSchedule] = useState('');
  const [progLocation, setProgLocation] = useState('');
  const [progDetails, setProgDetails] = useState('');
  const [progRegUrl, setProgRegUrl] = useState('');
  const [progRegLabel, setProgRegLabel] = useState('Register Now');
  const [progAdditionalInfo, setProgAdditionalInfo] = useState('');
  const [progFlyerImage, setProgFlyerImage] = useState('');
  const [progSubmitting, setProgSubmitting] = useState(false);
  const [progImageBusy, setProgImageBusy] = useState(false);
  const [togglingLiveId, setTogglingLiveId] = useState<string | null>(null);

  // Delete confirmation & feedback
  const [confirmDeleteBookId, setConfirmDeleteBookId] = useState<string | null>(null);
  const [confirmDeleteArticleId, setConfirmDeleteArticleId] = useState<string | null>(null);
  const [confirmDeleteProgrammeId, setConfirmDeleteProgrammeId] = useState<string | null>(null);
  const [confirmDeleteCommentId, setConfirmDeleteCommentId] = useState<string | null>(null);
  const [confirmDeleteSubscriberId, setConfirmDeleteSubscriberId] = useState<string | null>(null);
  const [confirmDeleteMessageId, setConfirmDeleteMessageId] = useState<string | null>(null);
  const [confirmDeleteEnquiryId, setConfirmDeleteEnquiryId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Reply modal state
  const [replyingEnquiry, setReplyingEnquiry] = useState<EngagementRequestItem | null>(null);
  const [replySubject, setReplySubject] = useState('');
  const [replyMessage, setReplyMessage] = useState('');
  const [replySubmitting, setReplySubmitting] = useState(false);

  const openReplyModal = (req: EngagementRequestItem) => {
    setReplyingEnquiry(req);
    setReplySubject(`Re: ${req.engagementType} Enquiry — Peace Adaeze Office`);
    setReplyMessage(`Dear ${req.fullName},\n\nThank you for reaching out regarding your ${req.engagementType} enquiry. We have reviewed your request and would love to connect further.\n\nWarm regards,\nPeace Adaeze Office`);
    setStatusMessage(null);
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyingEnquiry || replySubmitting) return;

    setReplySubmitting(true);
    setStatusMessage(null);
    try {
      const response = await fetch('/api/reply-enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipientEmail: replyingEnquiry.email,
          recipientName: replyingEnquiry.fullName,
          subject: replySubject,
          message: replyMessage,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.sent) {
        throw new Error(data.error || 'Failed to send email reply.');
      }

      // Persist sent reply record to Firestore
      try {
        await saveEnquiryReply({
          enquiryId: replyingEnquiry.id,
          recipientEmail: replyingEnquiry.email,
          recipientName: replyingEnquiry.fullName,
          subject: replySubject,
          message: replyMessage,
        });
      } catch (saveErr) {
        console.warn('Reply sent via email but failed to save record in Firestore:', saveErr);
      }

      setStatusMessage({
        type: 'success',
        text: `Reply successfully delivered to ${replyingEnquiry.email} and saved to your response history!`,
      });
      setReplyingEnquiry(null);
      setReplyMessage('');
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not send reply. Please try again.',
      });
    } finally {
      setReplySubmitting(false);
    }
  };

  const [confirmDeleteReplyId, setConfirmDeleteReplyId] = useState<string | null>(null);
  const [confirmClearVisitors, setConfirmClearVisitors] = useState(false);
  const [clearingVisitors, setClearingVisitors] = useState(false);

  const handleDeleteReply = async (replyId: string) => {
    setDeletingId(replyId);
    setStatusMessage(null);
    try {
      await deleteEnquiryReply(replyId);
      setStatusMessage({
        type: 'success',
        text: 'Sent reply log removed.',
      });
      setConfirmDeleteReplyId(null);
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not remove reply record.',
      });
    } finally {
      setDeletingId(null);
    }
  };

  const resetBookForm = () => {
    setEditingBookId(null);
    setBookTitle('');
    setBookSubtitle('');
    setBookYear(String(new Date().getFullYear()));
    setBookDescription('');
    setBookFullCopy('');
    setBookHighlightsText('');
    setBookOrderUrl('');
    setBookCoverImage('');
    setBookCoverFit('cover');
  };

  const resetArticleForm = () => {
    setEditingArticleId(null);
    setArticleTitle('');
    setArticleCategory('Agribusiness');
    setArticleAuthor('Peace Adaeze');
    setArticleDate(formatTodayDate());
    setArticleReadTime('5 min read');
    setArticleExcerpt('');
    setArticleContent('');
    setArticleImage('');
  };

  const resetProgrammeForm = () => {
    setEditingProgrammeId(null);
    setProgTitle('');
    setProgSubtitle('');
    setProgSchedule('');
    setProgLocation('');
    setProgDetails('');
    setProgRegUrl('');
    setProgRegLabel('Register Now');
    setProgAdditionalInfo('');
    setProgFlyerImage('');
  };

  const startEditBook = (book: Book) => {
    setActiveTab('books');
    setEditingBookId(book.id);
    setBookTitle(book.title);
    setBookSubtitle(book.subtitle);
    setBookYear(book.year);
    setBookDescription(book.description);
    setBookFullCopy(book.fullCopy || '');
    setBookHighlightsText(book.highlights.join('\n'));
    setBookOrderUrl(book.orderUrl || '');
    setBookCoverImage(book.coverImage);
    setBookCoverFit(book.coverFit || 'cover');
    setConfirmDeleteBookId(null);
    setStatusMessage(null);
    setTimeout(() => {
      bookFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const startEditArticle = (article: Article) => {
    setActiveTab('articles');
    setEditingArticleId(article.id);
    setArticleTitle(article.title);
    setArticleCategory(article.category);
    setArticleAuthor(article.author);
    setArticleDate(article.date);
    setArticleReadTime(article.readTime);
    setArticleExcerpt(article.excerpt);
    setArticleContent(article.content);
    setArticleImage(article.image);
    setConfirmDeleteArticleId(null);
    setStatusMessage(null);
    setTimeout(() => {
      articleFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const startEditProgramme = (programme: UpcomingProgrammeItem) => {
    setActiveTab('programmes');
    setEditingProgrammeId(programme.id);
    setProgTitle(programme.title);
    setProgSubtitle(programme.subtitle || '');
    setProgSchedule(programme.schedule || '');
    setProgLocation(programme.location || '');
    setProgDetails(programme.details);
    setProgRegUrl(programme.registrationUrl || '');
    setProgRegLabel(programme.registrationLabel || 'Register Now');
    setProgAdditionalInfo(programme.additionalInfo || '');
    setProgFlyerImage(programme.flyerImage);
    setConfirmDeleteProgrammeId(null);
    setStatusMessage(null);
    setTimeout(() => {
      programmeFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  useEffect(() => {
    const editBookParam = searchParams.get('editBook');
    const editArticleParam = searchParams.get('editArticle');
    if (editBookParam) {
      const target = books.find((b) => b.id === editBookParam);
      if (target) {
        startEditBook(target);
      }
      const next = new URLSearchParams(searchParams);
      next.delete('editBook');
      setSearchParams(next, { replace: true });
    } else if (editArticleParam) {
      const target = articles.find((a) => a.id === editArticleParam);
      if (target) {
        startEditArticle(target);
      }
      const next = new URLSearchParams(searchParams);
      next.delete('editArticle');
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, setSearchParams, books, articles]);

  useEffect(() => {
    if (!authReady || !isAdmin || !adminChecked) return;
    fetchSubscribers().catch((err) => {
      console.warn('Unable to load subscribers:', err);
    });
    fetchContactMessages().catch((err) => {
      console.warn('Unable to load contact messages:', err);
    });
    fetchEngagementRequests().catch((err) => {
      console.warn('Unable to load engagement requests:', err);
    });
    fetchEnquiryReplies().catch((err) => {
      console.warn('Unable to load enquiry replies:', err);
    });
    fetchAdminProgrammes().catch((err) => {
      console.warn('Unable to load upcoming programmes:', err);
    });
    fetchVisitorLogs().catch((err) => {
      console.warn('Unable to load visitor logs:', err);
    });
  }, [
    authReady,
    isAdmin,
    adminChecked,
    fetchSubscribers,
    fetchContactMessages,
    fetchEngagementRequests,
    fetchEnquiryReplies,
    fetchAdminProgrammes,
    fetchVisitorLogs,
  ]);

  const handleSignIn = async () => {
    setAuthError('');
    setSigningIn(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to sign in with Google.');
    } finally {
      setSigningIn(false);
    }
  };

  const handleBookFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBookImageBusy(true);
    setStatusMessage(null);
    try {
      const compressed = await compressImageToDataUrl(file);
      setBookCoverImage(compressed);
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not process the selected cover image.',
      });
    } finally {
      setBookImageBusy(false);
      e.target.value = '';
    }
  };

  const handleArticleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setArticleImageBusy(true);
    setStatusMessage(null);
    try {
      const compressed = await compressImageToDataUrl(file);
      setArticleImage(compressed);
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not process the selected article image.',
      });
    } finally {
      setArticleImageBusy(false);
      e.target.value = '';
    }
  };

  const handleProgrammeFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setProgImageBusy(true);
    setStatusMessage(null);
    try {
      const compressed = await compressImageToDataUrl(file);
      setProgFlyerImage(compressed);
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not process the selected programme flier.',
      });
    } finally {
      setProgImageBusy(false);
      e.target.value = '';
    }
  };

  const handleSubmitBook = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!bookTitle.trim() || !bookSubtitle.trim() || !bookDescription.trim()) {
      setStatusMessage({
        type: 'error',
        text: 'Please fill in the book title, subtitle, and short description.',
      });
      return;
    }

    setBookSubmitting(true);
    try {
      const highlights = bookHighlightsText
        .split('\n')
        .map((line) => line.replace(/^[-•✓📍*\s]+/, '').trim())
        .filter(Boolean);

      const payload = {
        title: bookTitle.trim(),
        subtitle: bookSubtitle.trim(),
        year: bookYear.trim() || String(new Date().getFullYear()),
        description: bookDescription.trim(),
        fullCopy: bookFullCopy.trim() || undefined,
        coverImage: bookCoverImage.trim() || DEFAULT_BOOK_IMAGE,
        coverFit: bookCoverFit,
        orderUrl: bookOrderUrl.trim() || undefined,
        highlights,
      };

      if (editingBookId) {
        await updateBook(editingBookId, payload);
        resetBookForm();
        setStatusMessage({
          type: 'success',
          text: 'Book changes saved! Updates are now live on the website.',
        });
      } else {
        await addBook(payload);
        resetBookForm();
        setStatusMessage({
          type: 'success',
          text: 'Book published successfully! It is now live on the Home and Insights pages.',
        });
      }
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to save book. Please check your inputs and try again.',
      });
    } finally {
      setBookSubmitting(false);
    }
  };

  const handleDeleteBook = async (bookId: string) => {
    setStatusMessage(null);
    setDeletingId(bookId);
    try {
      await deleteBook(bookId);
      setConfirmDeleteBookId(null);
      if (editingBookId === bookId) {
        resetBookForm();
      }
      setStatusMessage({
        type: 'success',
        text: 'Book deleted from the live website.',
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to delete book.',
      });
    } finally {
      setDeletingId(null);
    }
  };

  const handleSubmitArticle = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!articleTitle.trim() || !articleExcerpt.trim() || !articleContent.trim()) {
      setStatusMessage({
        type: 'error',
        text: 'Please fill in the article title, excerpt, and full content.',
      });
      return;
    }

    setArticleSubmitting(true);
    try {
      const payload = {
        title: articleTitle.trim(),
        category: articleCategory,
        author: articleAuthor.trim() || 'Peace Adaeze',
        date: articleDate.trim() || formatTodayDate(),
        readTime: articleReadTime.trim() || '5 min read',
        excerpt: articleExcerpt.trim(),
        content: articleContent.trim(),
        image: articleImage.trim() || DEFAULT_ARTICLE_IMAGE,
      };

      if (editingArticleId) {
        await updateArticle(editingArticleId, payload);
        resetArticleForm();
        setStatusMessage({
          type: 'success',
          text: 'Article changes saved! Updates are now live on the website.',
        });
      } else {
        await addArticle(payload);
        resetArticleForm();
        setStatusMessage({
          type: 'success',
          text: 'Article published successfully! It is now live on the Home and Insights pages.',
        });
      }
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to save the article. Please try again.',
      });
    } finally {
      setArticleSubmitting(false);
    }
  };

  const handleDeleteArticle = async (articleId: string) => {
    setStatusMessage(null);
    setDeletingId(articleId);
    try {
      await deleteArticle(articleId);
      setConfirmDeleteArticleId(null);
      if (editingArticleId === articleId) {
        resetArticleForm();
      }
      setStatusMessage({
        type: 'success',
        text: 'Article deleted from the live website.',
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to delete article.',
      });
    } finally {
      setDeletingId(null);
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    setStatusMessage(null);
    setDeletingId(commentId);
    try {
      await deleteComment(commentId);
      setConfirmDeleteCommentId(null);
      setStatusMessage({
        type: 'success',
        text: 'Comment deleted.',
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to delete comment.',
      });
    } finally {
      setDeletingId(null);
    }
  };

  const handleRefreshSubscribers = async () => {
    setStatusMessage(null);
    try {
      await fetchSubscribers();
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to refresh subscriber list.',
      });
    }
  };

  const handleDeleteSubscriber = async (subscriberId: string) => {
    setStatusMessage(null);
    setDeletingId(subscriberId);
    try {
      await deleteSubscriber(subscriberId);
      setConfirmDeleteSubscriberId(null);
      setStatusMessage({
        type: 'success',
        text: 'Subscriber removed from the list.',
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to remove subscriber.',
      });
    } finally {
      setDeletingId(null);
    }
  };

  const handleRefreshMessages = async () => {
    setStatusMessage(null);
    try {
      await fetchContactMessages();
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to refresh contact messages.',
      });
    }
  };

  const handleDeleteMessage = async (messageId: string) => {
    setStatusMessage(null);
    setDeletingId(messageId);
    try {
      await deleteContactMessage(messageId);
      setConfirmDeleteMessageId(null);
      setStatusMessage({
        type: 'success',
        text: 'Message removed from the inbox.',
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to remove message.',
      });
    } finally {
      setDeletingId(null);
    }
  };

  const handleRefreshEnquiries = async () => {
    setStatusMessage(null);
    try {
      await Promise.all([fetchEngagementRequests(), fetchEnquiryReplies()]);
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to refresh engagement requests.',
      });
    }
  };

  const handleRefreshVisitors = async () => {
    setStatusMessage(null);
    try {
      await fetchVisitorLogs();
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to refresh visitor analytics.',
      });
    }
  };

  const handleClearVisitors = async () => {
    setClearingVisitors(true);
    setStatusMessage(null);
    try {
      const deletedCount = await clearAllVisitorLogs();
      setConfirmClearVisitors(false);
      setStatusMessage({
        type: 'success',
        text:
          deletedCount > 0
            ? `Visitor statistics cleaned (${deletedCount} ${deletedCount === 1 ? 'record' : 'records'} removed).`
            : 'Visitor statistics are already empty.',
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to clean visitor statistics.',
      });
    } finally {
      setClearingVisitors(false);
    }
  };

  // Compute visitor analytics summary from loaded logs
  const uniqueVisitorSessions = new Set(visitorLogs.map((v) => v.sessionId).filter(Boolean)).size;
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const viewsTodayCount = visitorLogs.filter((v) => v.createdAtMs >= startOfToday.getTime()).length;

  const pageCountsMap = new Map<string, number>();
  const deviceCountsMap: Record<'desktop' | 'mobile' | 'tablet', number> = {
    desktop: 0,
    mobile: 0,
    tablet: 0,
  };
  const referrerCountsMap = new Map<string, number>();

  for (const log of visitorLogs) {
    const cleanPath = log.path || '/';
    pageCountsMap.set(cleanPath, (pageCountsMap.get(cleanPath) || 0) + 1);
    deviceCountsMap[log.device] = (deviceCountsMap[log.device] || 0) + 1;
    const cleanRef = log.referrer || 'Direct';
    referrerCountsMap.set(cleanRef, (referrerCountsMap.get(cleanRef) || 0) + 1);
  }

  const topPages = Array.from(pageCountsMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);
  const topReferrers = Array.from(referrerCountsMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  const formatVisitorPageLabel = (path: string): string => {
    if (path === '/') return 'Homepage';
    if (path === '/about') return 'About Peace';
    if (path === '/expertise') return 'Expertise & Divisions';
    if (path.startsWith('/expertise/')) return `Expertise · ${path.split('/')[2]}`;
    if (path === '/portfolio') return 'Project Gallery';
    if (path === '/kalone-food') return 'Kaloné Food';
    if (path === '/purpose') return 'Purpose & Self-Discovery';
    if (path === '/bank-of-a-woman') return 'B.A.N.K. of A Woman';
    if (path === '/insights') return 'Insights & Books';
    if (path === '/work-with-peace') return 'Work With Peace';
    if (path === '/contact') return 'Contact';
    return path;
  };

  const handleDeleteEnquiry = async (requestId: string) => {
    setStatusMessage(null);
    setDeletingId(requestId);
    try {
      await deleteEngagementRequest(requestId);
      setConfirmDeleteEnquiryId(null);
      setStatusMessage({
        type: 'success',
        text: 'Engagement request removed.',
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to remove engagement request.',
      });
    } finally {
      setDeletingId(null);
    }
  };

  const handleSaveProgramme = async (publishLive: boolean) => {
    setStatusMessage(null);

    if (!progTitle.trim() || !progDetails.trim()) {
      setStatusMessage({
        type: 'error',
        text: 'Please enter the programme title and details before saving.',
      });
      return;
    }

    if (!progFlyerImage.trim()) {
      setStatusMessage({
        type: 'error',
        text: 'Please upload the programme flier or paste an image URL.',
      });
      return;
    }

    setProgSubmitting(true);
    try {
      const payload = {
        title: progTitle.trim(),
        subtitle: progSubtitle.trim(),
        schedule: progSchedule.trim(),
        location: progLocation.trim(),
        details: progDetails.trim(),
        registrationUrl: progRegUrl.trim(),
        registrationLabel: progRegLabel.trim() || 'Register Now',
        additionalInfo: progAdditionalInfo.trim(),
        flyerImage: progFlyerImage.trim(),
        isLive: publishLive,
      };

      if (editingProgrammeId) {
        await updateUpcomingProgramme(editingProgrammeId, payload);
        resetProgrammeForm();
        setStatusMessage({
          type: 'success',
          text: publishLive
            ? 'Programme updated and is now LIVE! Visitors will see the announcement popup when they open the website.'
            : 'Programme updated and saved as a draft (not currently shown to visitors).',
        });
      } else {
        await addUpcomingProgramme(payload);
        resetProgrammeForm();
        setStatusMessage({
          type: 'success',
          text: publishLive
            ? 'Programme published LIVE! Its flier and details now pop up automatically for website visitors.'
            : 'Programme saved as a draft. Click "Go Live" anytime to show the popup on the website.',
        });
      }
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to save upcoming programme. Please check your inputs and try again.',
      });
    } finally {
      setProgSubmitting(false);
    }
  };

  const handleToggleProgrammeLive = async (programme: UpcomingProgrammeItem) => {
    setStatusMessage(null);
    setTogglingLiveId(programme.id);
    const nextLive = !programme.isLive;
    try {
      await setProgrammeLiveStatus(programme.id, nextLive);
      setStatusMessage({
        type: 'success',
        text: nextLive
          ? `"${programme.title}" is now LIVE! Visitors will see this flier popup when opening the site.`
          : `"${programme.title}" has been taken offline and will no longer pop up on the site.`,
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to update live status.',
      });
    } finally {
      setTogglingLiveId(null);
    }
  };

  const handleDeleteProgramme = async (programmeId: string) => {
    setStatusMessage(null);
    setDeletingId(programmeId);
    try {
      await deleteUpcomingProgramme(programmeId);
      setConfirmDeleteProgrammeId(null);
      if (editingProgrammeId === programmeId) {
        resetProgrammeForm();
      }
      setStatusMessage({
        type: 'success',
        text: 'Programme announcement deleted.',
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to delete programme.',
      });
    } finally {
      setDeletingId(null);
    }
  };

  const uniqueSubscribers: NewsletterSubscriberItem[] = (() => {
    const seen = new Set<string>();
    const list: NewsletterSubscriberItem[] = [];
    for (const item of subscribers) {
      const normalized = item.email.trim().toLowerCase();
      if (!normalized || seen.has(normalized)) continue;
      seen.add(normalized);
      list.push({ ...item, email: normalized });
    }
    return list;
  })();

  const handleDownloadSubscribersCsv = () => {
    if (uniqueSubscribers.length === 0) {
      setStatusMessage({
        type: 'error',
        text: 'There are no newsletter subscribers to export yet.',
      });
      return;
    }

    const header = ['Email', 'Subscribed Date (UTC)', 'Source'].map(escapeCsvCell).join(',');
    const rows = uniqueSubscribers.map((sub) => {
      const isoDate = new Date(sub.createdAtMs).toISOString().replace('T', ' ').slice(0, 19);
      return [sub.email, isoDate, sub.source].map(escapeCsvCell).join(',');
    });
    const csvContent = [header, ...rows].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const today = new Date().toISOString().slice(0, 10);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `peace-adaeze-newsletter-subscribers-${today}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setStatusMessage({
      type: 'success',
      text: `Downloaded ${uniqueSubscribers.length} unique subscriber ${uniqueSubscribers.length === 1 ? 'email' : 'emails'} as CSV.`,
    });
  };

  const getCommentTargetTitle = (targetType: 'article' | 'book', targetId: string): string => {
    if (targetType === 'book') {
      return books.find((b) => b.id === targetId)?.title || targetId;
    }
    return articles.find((a) => a.id === targetId)?.title || targetId;
  };

  if (!authReady || (user && !adminChecked)) {
    return (
      <div className="min-h-[70vh] bg-[#F8F7F0] text-[#252A25] flex items-center justify-center p-6">
        <div className="flex items-center gap-3 text-zinc-600 text-sm">
          <Loader2 className="w-5 h-5 animate-spin text-[#7A5E25]" />
          <span>Checking owner session...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[75vh] bg-[#F8F7F0] text-[#252A25] flex items-center justify-center px-4 py-20">
        <div className="max-w-md w-full bg-white border border-[#1B3527]/10 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#EEF1E8] border border-[#1B3527]/15 flex items-center justify-center mx-auto text-[#7A5E25]">
            <Lock className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#7A5E25] block">
              Website Owner Portal
            </span>
            <h1 className="font-serif text-3xl font-bold text-[#1B3527]">Owner Sign In</h1>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Sign in with the website owner Google account to manage books, articles, comments, subscribers, and contact messages.
            </p>
          </div>

          {authError && (
            <div className="bg-red-50 border border-red-300 text-red-800 text-xs rounded-xl p-3 text-left flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              <span>{authError}</span>
            </div>
          )}

          <button
            type="button"
            onClick={handleSignIn}
            disabled={signingIn}
            className="w-full bg-[#1B3527] hover:bg-[#244634] disabled:opacity-60 text-[#F8F7F0] font-bold py-3.5 px-6 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 shadow-lg cursor-pointer"
          >
            {signingIn ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Signing In...
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                Sign In with Google
              </>
            )}
          </button>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-zinc-600 hover:text-[#7A5E25] transition-colors"
          >
            Back to Homepage <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-[75vh] bg-[#F8F7F0] text-[#252A25] flex items-center justify-center px-4 py-20">
        <div className="max-w-lg w-full bg-white border border-red-300 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-center mx-auto text-red-600">
            <AlertCircle className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h1 className="font-serif text-2xl font-bold text-[#1B3527]">Owner Access Required</h1>
            <p className="text-sm text-zinc-600 leading-relaxed">
              You are currently signed in as <span className="font-semibold text-[#1B3527]">{user.email}</span>.
              Only authorized website owner accounts can manage books, articles, and comments.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleSignIn}
              className="bg-[#1B3527] hover:bg-[#244634] text-[#F8F7F0] font-bold px-5 py-2.5 rounded-xl text-sm transition-colors cursor-pointer"
            >
              Switch Google Account
            </button>
            <button
              type="button"
              onClick={signOutOwner}
              className="bg-[#F8F7F0] hover:bg-[#EEF1E8] text-[#1B3527] border border-[#1B3527]/20 font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F7F0] text-[#252A25] pb-20">
      {/* Header */}
      <section className="bg-[#1B3527] text-[#F8F7F0] py-12 border-b border-[#B69A5A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D8BE7D] inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" /> Owner Content Manager
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#F8F7F0]">
              Manage Books, Articles, Comments, Subscribers &amp; Messages
            </h1>
            <p className="text-xs sm:text-sm text-[#D6DDD6]">
              Signed in as <span className="text-white font-medium">{user.email}</span>. Changes appear live across your website immediately.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/insights"
              className="bg-[#234131] hover:bg-[#2B4E3B] text-[#F8F7F0] border border-[#F8F7F0]/20 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
            >
              View Live Insights <ExternalLink className="w-4 h-4 text-[#B69A5A]" />
            </Link>
            <button
              type="button"
              onClick={signOutOwner}
              className="bg-[#234131] hover:bg-[#2B4E3B] text-[#F8F7F0] border border-[#F8F7F0]/20 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-8">
        {/* Status Banner */}
        {statusMessage && (
          <div
            className={`rounded-2xl p-4 border flex items-start gap-3 text-sm ${
              statusMessage.type === 'success'
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : 'bg-red-50 border-red-300 text-red-900'
            }`}
          >
            {statusMessage.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            )}
            <span className="flex-1">{statusMessage.text}</span>
          </div>
        )}

        {/* Section Tabs */}
        <div className="flex flex-wrap gap-3 border-b border-[#1B3527]/10 pb-4">
          <button
            type="button"
            onClick={() => {
              setActiveTab('books');
              setStatusMessage(null);
            }}
            className={`px-5 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'books'
                ? 'bg-[#1B3527] text-[#F8F7F0] shadow-lg'
                : 'bg-white text-[#252A25] hover:bg-[#EEF1E8] border border-[#1B3527]/10'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Books ({books.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('articles');
              setStatusMessage(null);
            }}
            className={`px-5 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'articles'
                ? 'bg-[#1B3527] text-[#F8F7F0] shadow-lg'
                : 'bg-white text-[#252A25] hover:bg-[#EEF1E8] border border-[#1B3527]/10'
            }`}
          >
            <FileText className="w-4 h-4" />
            Articles ({articles.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('programmes');
              setStatusMessage(null);
            }}
            className={`px-5 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'programmes'
                ? 'bg-[#1B3527] text-[#F8F7F0] shadow-lg'
                : 'bg-white text-[#252A25] hover:bg-[#EEF1E8] border border-[#1B3527]/10'
            }`}
          >
            <Megaphone className="w-4 h-4" />
            Programmes ({adminProgrammes.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('comments');
              setStatusMessage(null);
            }}
            className={`px-5 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'comments'
                ? 'bg-[#1B3527] text-[#F8F7F0] shadow-lg'
                : 'bg-white text-[#252A25] hover:bg-[#EEF1E8] border border-[#1B3527]/10'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            Comments ({comments.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('subscribers');
              setStatusMessage(null);
            }}
            className={`px-5 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'subscribers'
                ? 'bg-[#1B3527] text-[#F8F7F0] shadow-lg'
                : 'bg-white text-[#252A25] hover:bg-[#EEF1E8] border border-[#1B3527]/10'
            }`}
          >
            <Mail className="w-4 h-4" />
            Subscribers ({uniqueSubscribers.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('messages');
              setStatusMessage(null);
            }}
            className={`px-5 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'messages'
                ? 'bg-[#1B3527] text-[#F8F7F0] shadow-lg'
                : 'bg-white text-[#252A25] hover:bg-[#EEF1E8] border border-[#1B3527]/10'
            }`}
          >
            <Inbox className="w-4 h-4" />
            Messages ({contactMessages.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('enquiries');
              setStatusMessage(null);
            }}
            className={`px-5 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'enquiries'
                ? 'bg-[#1B3527] text-[#F8F7F0] shadow-lg'
                : 'bg-white text-[#252A25] hover:bg-[#EEF1E8] border border-[#1B3527]/10'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            Enquiries ({engagementRequests.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('visitors');
              setStatusMessage(null);
            }}
            className={`px-5 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'visitors'
                ? 'bg-[#1B3527] text-[#F8F7F0] shadow-lg'
                : 'bg-white text-[#252A25] hover:bg-[#EEF1E8] border border-[#1B3527]/10'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Visitors ({visitorLogs.length})
          </button>
        </div>

        {/* BOOKS MANAGER */}
        {activeTab === 'books' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Add / Edit Book Form */}
            <form
              ref={bookFormRef}
              onSubmit={handleSubmitBook}
              className="lg:col-span-5 bg-white border border-[#1B3527]/10 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl scroll-mt-24"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#1B3527]/10 pb-4">
                <div className="flex items-center gap-2">
                  {editingBookId ? (
                    <Pencil className="w-5 h-5 text-[#7A5E25]" />
                  ) : (
                    <Plus className="w-5 h-5 text-[#7A5E25]" />
                  )}
                  <h2 className="font-serif text-xl font-bold text-[#1B3527]">
                    {editingBookId ? 'Edit Book' : 'Add New Book'}
                  </h2>
                </div>
                {editingBookId && (
                  <button
                    type="button"
                    onClick={resetBookForm}
                    className="text-xs text-zinc-500 hover:text-[#1B3527] inline-flex items-center gap-1 bg-[#F8F7F0] px-2.5 py-1 rounded-lg cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" /> Cancel
                  </button>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#1B3527]/80 block">Book Title *</label>
                <input
                  type="text"
                  required
                  maxLength={200}
                  value={bookTitle}
                  onChange={(e) => setBookTitle(e.target.value)}
                  placeholder="e.g., Smart Greenhouse Economics"
                  className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-4 py-2.5 text-sm text-[#1B3527] placeholder-zinc-500 focus:outline-none focus:border-[#7A5E25]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-xs font-semibold text-[#1B3527]/80 block">Subtitle *</label>
                  <input
                    type="text"
                    required
                    maxLength={300}
                    value={bookSubtitle}
                    onChange={(e) => setBookSubtitle(e.target.value)}
                    placeholder="Concise tagline or subtitle"
                    className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-4 py-2.5 text-sm text-[#1B3527] placeholder-zinc-500 focus:outline-none focus:border-[#7A5E25]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1B3527]/80 block">Year *</label>
                  <input
                    type="text"
                    required
                    maxLength={20}
                    value={bookYear}
                    onChange={(e) => setBookYear(e.target.value)}
                    placeholder="2026"
                    className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-4 py-2.5 text-sm text-[#1B3527] placeholder-zinc-500 focus:outline-none focus:border-[#7A5E25]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#1B3527]/80 block">Short Card Summary *</label>
                <textarea
                  required
                  rows={3}
                  maxLength={1000}
                  value={bookDescription}
                  onChange={(e) => setBookDescription(e.target.value)}
                  placeholder="Brief overview displayed on the book card..."
                  className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-4 py-2.5 text-sm text-[#1B3527] placeholder-zinc-500 focus:outline-none focus:border-[#7A5E25]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#1B3527]/80 block">Full Book Details (Learn More Modal)</label>
                <textarea
                  rows={4}
                  maxLength={12000}
                  value={bookFullCopy}
                  onChange={(e) => setBookFullCopy(e.target.value)}
                  placeholder="Detailed copy shown when a visitor clicks Learn More..."
                  className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-4 py-2.5 text-sm text-[#1B3527] placeholder-zinc-500 focus:outline-none focus:border-[#7A5E25]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#1B3527]/80 block">
                  Key Takeaways / Highlights (one per line)
                </label>
                <textarea
                  rows={3}
                  value={bookHighlightsText}
                  onChange={(e) => setBookHighlightsText(e.target.value)}
                  placeholder={"Spot profitable agribusiness niches\nBuild repeatable cashflow systems"}
                  className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-4 py-2.5 text-sm text-[#1B3527] placeholder-zinc-500 focus:outline-none focus:border-[#7A5E25]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#1B3527]/80 block">Order / Selar Link</label>
                <input
                  type="url"
                  maxLength={500}
                  value={bookOrderUrl}
                  onChange={(e) => setBookOrderUrl(e.target.value)}
                  placeholder="https://selar.com/..."
                  className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-4 py-2.5 text-sm text-[#1B3527] placeholder-zinc-500 focus:outline-none focus:border-[#7A5E25]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#1B3527]/80 block">Book Cover Image</label>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="bg-[#F8F7F0] hover:bg-[#EFECE0] border border-[#B69A5A]/50 text-[#7A5E25] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors">
                    {bookImageBusy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                    <span>{bookImageBusy ? 'Processing...' : 'Upload Image'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleBookFileChange}
                      className="hidden"
                    />
                  </label>
                  <select
                    value={bookCoverFit}
                    onChange={(e) => setBookCoverFit(e.target.value as 'cover' | 'contain')}
                    className="bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-3 py-2 text-xs text-[#1B3527] focus:outline-none focus:border-[#7A5E25]"
                  >
                    <option value="cover">Fill Card (Cover)</option>
                    <option value="contain">Full Cover (Contain)</option>
                  </select>
                </div>
                <input
                  type="text"
                  value={bookCoverImage}
                  onChange={(e) => setBookCoverImage(e.target.value)}
                  placeholder="Or paste an image URL (https://...)"
                  className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-4 py-2 text-xs text-[#1B3527] placeholder-zinc-500 focus:outline-none focus:border-[#7A5E25]"
                />
                {bookCoverImage && (
                  <div className="h-36 rounded-xl overflow-hidden border border-[#1B3527]/10 bg-[#F8F7F0]">
                    <img
                      src={bookCoverImage}
                      alt="Book cover preview"
                      className={`w-full h-full ${bookCoverFit === 'contain' ? 'object-contain p-2' : 'object-cover'}`}
                    />
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={bookSubmitting || bookImageBusy}
                  className="flex-1 bg-[#B69A5A] hover:bg-[#C7AC6E] disabled:opacity-60 text-[#1B3527] font-bold py-3.5 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  {bookSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> {editingBookId ? 'Saving...' : 'Publishing Book...'}
                    </>
                  ) : editingBookId ? (
                    <>
                      <Save className="w-4 h-4" /> Save Changes
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" /> Publish Book
                    </>
                  )}
                </button>
                {editingBookId && (
                  <button
                    type="button"
                    onClick={resetBookForm}
                    className="bg-[#F8F7F0] hover:bg-[#1B3527]/10 text-[#1B3527] border border-[#1B3527]/15 font-semibold px-4 py-3.5 rounded-xl text-sm transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            {/* Existing Books List */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl font-bold text-[#1B3527]">Published Books</h2>
                {loading && <span className="text-xs text-zinc-600">Syncing...</span>}
              </div>

              {books.length === 0 ? (
                <div className="bg-white border border-[#1B3527]/10 rounded-3xl p-10 text-center text-zinc-600 text-sm">
                  No books are currently published. Use the form to add your first book.
                </div>
              ) : (
                <div className="space-y-4">
                  {books.map((book) => (
                    <div
                      key={book.id}
                      className={`bg-white border rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between shadow-xl transition-colors ${
                        editingBookId === book.id ? 'border-[#B69A5A]' : 'border-[#1B3527]/10'
                      }`}
                    >
                      <div className="flex items-start gap-4 min-w-0 flex-1">
                        <img
                          src={book.coverImage}
                          alt={book.title}
                          referrerPolicy="no-referrer"
                          className="w-20 h-24 rounded-xl object-cover shrink-0 border border-[#1B3527]/10 bg-[#F8F7F0]"
                        />
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[11px] font-bold bg-[#B69A5A]/15 text-[#7A5E25] px-2.5 py-0.5 rounded-md border border-[#B69A5A]/35">
                              {book.year}
                            </span>
                            {book.orderUrl && (
                              <a
                                href={book.orderUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[11px] text-zinc-600 hover:text-[#7A5E25] inline-flex items-center gap-1"
                              >
                                Order Link <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                          <h3 className="font-serif text-lg font-bold text-[#1B3527]">{book.title}</h3>
                          <p className="text-xs text-[#7A5E25] font-medium line-clamp-1">{book.subtitle}</p>
                          <p className="text-xs text-zinc-600 line-clamp-2">{book.description}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                        {confirmDeleteBookId === book.id ? (
                          <>
                            <button
                              type="button"
                              disabled={deletingId === book.id}
                              onClick={() => handleDeleteBook(book.id)}
                              className="bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
                            >
                              {deletingId === book.id ? 'Deleting...' : 'Confirm Delete'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteBookId(null)}
                              className="bg-[#F8F7F0] hover:bg-[#1B3527]/10 text-[#1B3527] border border-[#1B3527]/15 text-xs font-semibold px-3 py-2 rounded-xl transition-colors cursor-pointer"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => startEditBook(book)}
                              className="bg-[#B69A5A]/15 hover:bg-[#B69A5A]/25 text-[#7A5E25] border border-[#B69A5A]/40 text-xs font-semibold px-3.5 py-2 rounded-xl inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" /> Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteBookId(book.id)}
                              className="bg-red-50 hover:bg-red-100 text-red-700 border border-red-300 text-xs font-semibold px-3.5 py-2 rounded-xl inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Delete
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ARTICLES MANAGER */}
        {activeTab === 'articles' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Add / Edit Article Form */}
            <form
              ref={articleFormRef}
              onSubmit={handleSubmitArticle}
              className="lg:col-span-5 bg-white border border-[#1B3527]/10 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl scroll-mt-24"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#1B3527]/10 pb-4">
                <div className="flex items-center gap-2">
                  {editingArticleId ? (
                    <Pencil className="w-5 h-5 text-[#7A5E25]" />
                  ) : (
                    <Plus className="w-5 h-5 text-[#7A5E25]" />
                  )}
                  <h2 className="font-serif text-xl font-bold text-[#1B3527]">
                    {editingArticleId ? 'Edit Article' : 'Add New Article'}
                  </h2>
                </div>
                {editingArticleId && (
                  <button
                    type="button"
                    onClick={resetArticleForm}
                    className="text-xs text-zinc-500 hover:text-[#1B3527] inline-flex items-center gap-1 bg-[#F8F7F0] px-2.5 py-1 rounded-lg cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" /> Cancel
                  </button>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#1B3527]/80 block">Article Title *</label>
                <input
                  type="text"
                  required
                  maxLength={250}
                  value={articleTitle}
                  onChange={(e) => setArticleTitle(e.target.value)}
                  placeholder="e.g., Maximizing Bell Pepper Yields in Soilless Substrates"
                  className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-4 py-2.5 text-sm text-[#1B3527] placeholder-zinc-500 focus:outline-none focus:border-[#7A5E25]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1B3527]/80 block">Category *</label>
                  <select
                    value={articleCategory}
                    onChange={(e) => setArticleCategory(e.target.value as Article['category'])}
                    className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-3.5 py-2.5 text-sm text-[#1B3527] focus:outline-none focus:border-[#7A5E25]"
                  >
                    {ARTICLE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1B3527]/80 block">Author *</label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={articleAuthor}
                    onChange={(e) => setArticleAuthor(e.target.value)}
                    className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-4 py-2.5 text-sm text-[#1B3527] placeholder-zinc-500 focus:outline-none focus:border-[#7A5E25]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1B3527]/80 block">Publication Date *</label>
                  <input
                    type="text"
                    required
                    maxLength={60}
                    value={articleDate}
                    onChange={(e) => setArticleDate(e.target.value)}
                    className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-4 py-2.5 text-sm text-[#1B3527] placeholder-zinc-500 focus:outline-none focus:border-[#7A5E25]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1B3527]/80 block">Read Time *</label>
                  <input
                    type="text"
                    required
                    maxLength={40}
                    value={articleReadTime}
                    onChange={(e) => setArticleReadTime(e.target.value)}
                    placeholder="5 min read"
                    className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-4 py-2.5 text-sm text-[#1B3527] placeholder-zinc-500 focus:outline-none focus:border-[#7A5E25]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#1B3527]/80 block">Short Excerpt *</label>
                <textarea
                  required
                  rows={2}
                  maxLength={1000}
                  value={articleExcerpt}
                  onChange={(e) => setArticleExcerpt(e.target.value)}
                  placeholder="Short teaser summary displayed on article cards..."
                  className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-4 py-2.5 text-sm text-[#1B3527] placeholder-zinc-500 focus:outline-none focus:border-[#7A5E25]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#1B3527]/80 block">Full Article Content *</label>
                <textarea
                  required
                  rows={7}
                  maxLength={30000}
                  value={articleContent}
                  onChange={(e) => setArticleContent(e.target.value)}
                  placeholder="Write your full article here..."
                  className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-4 py-2.5 text-sm text-[#1B3527] placeholder-zinc-500 focus:outline-none focus:border-[#7A5E25]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#1B3527]/80 block">Article Header Image</label>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="bg-[#F8F7F0] hover:bg-[#EFECE0] border border-[#B69A5A]/50 text-[#7A5E25] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors">
                    {articleImageBusy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                    <span>{articleImageBusy ? 'Processing...' : 'Upload Image'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleArticleFileChange}
                      className="hidden"
                    />
                  </label>
                </div>
                <input
                  type="text"
                  value={articleImage}
                  onChange={(e) => setArticleImage(e.target.value)}
                  placeholder="Or paste an image URL (https://...)"
                  className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-4 py-2 text-xs text-[#1B3527] placeholder-zinc-500 focus:outline-none focus:border-[#7A5E25]"
                />
                {articleImage && (
                  <div className="h-36 rounded-xl overflow-hidden border border-[#1B3527]/10 bg-[#F8F7F0]">
                    <img
                      src={articleImage}
                      alt="Article preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={articleSubmitting || articleImageBusy}
                  className="flex-1 bg-[#B69A5A] hover:bg-[#C7AC6E] disabled:opacity-60 text-[#1B3527] font-bold py-3.5 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  {articleSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> {editingArticleId ? 'Saving...' : 'Publishing Article...'}
                    </>
                  ) : editingArticleId ? (
                    <>
                      <Save className="w-4 h-4" /> Save Changes
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" /> Publish Article
                    </>
                  )}
                </button>
                {editingArticleId && (
                  <button
                    type="button"
                    onClick={resetArticleForm}
                    className="bg-[#F8F7F0] hover:bg-[#1B3527]/10 text-[#1B3527] border border-[#1B3527]/15 font-semibold px-4 py-3.5 rounded-xl text-sm transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            {/* Existing Articles List */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl font-bold text-[#1B3527]">Published Articles</h2>
                {loading && <span className="text-xs text-zinc-600">Syncing...</span>}
              </div>

              {articles.length === 0 ? (
                <div className="bg-white border border-[#1B3527]/10 rounded-3xl p-10 text-center text-zinc-600 text-sm">
                  No articles are currently published. Use the form to add your first article.
                </div>
              ) : (
                <div className="space-y-4">
                  {articles.map((article) => (
                    <div
                      key={article.id}
                      className={`bg-white border rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between shadow-xl transition-colors ${
                        editingArticleId === article.id ? 'border-[#B69A5A]' : 'border-[#1B3527]/10'
                      }`}
                    >
                      <div className="flex items-start gap-4 min-w-0 flex-1">
                        <img
                          src={article.image}
                          alt={article.title}
                          referrerPolicy="no-referrer"
                          className="w-24 h-20 rounded-xl object-cover shrink-0 border border-[#1B3527]/10 bg-[#F8F7F0]"
                        />
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-[11px] text-zinc-600">
                            <span className="bg-[#B69A5A] text-[#1B3527] font-bold px-2.5 py-0.5 rounded-full">
                              {article.category}
                            </span>
                            <span>{article.date}</span>
                            <span>•</span>
                            <span>{article.readTime}</span>
                          </div>
                          <h3 className="font-serif text-lg font-bold text-[#1B3527]">{article.title}</h3>
                          <p className="text-xs text-zinc-600 line-clamp-2">{article.excerpt}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                        {confirmDeleteArticleId === article.id ? (
                          <>
                            <button
                              type="button"
                              disabled={deletingId === article.id}
                              onClick={() => handleDeleteArticle(article.id)}
                              className="bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
                            >
                              {deletingId === article.id ? 'Deleting...' : 'Confirm Delete'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteArticleId(null)}
                              className="bg-[#F8F7F0] hover:bg-[#1B3527]/10 text-[#1B3527] border border-[#1B3527]/15 text-xs font-semibold px-3 py-2 rounded-xl transition-colors cursor-pointer"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => startEditArticle(article)}
                              className="bg-[#B69A5A]/15 hover:bg-[#B69A5A]/25 text-[#7A5E25] border border-[#B69A5A]/40 text-xs font-semibold px-3.5 py-2 rounded-xl inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" /> Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteArticleId(article.id)}
                              className="bg-red-50 hover:bg-red-100 text-red-700 border border-red-300 text-xs font-semibold px-3.5 py-2 rounded-xl inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Delete
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* COMMENTS MODERATION */}
        {activeTab === 'comments' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold text-[#1B3527]">Reader Comments</h2>
              {loading && <span className="text-xs text-zinc-600">Syncing...</span>}
            </div>

            {comments.length === 0 ? (
              <div className="bg-white border border-[#1B3527]/10 rounded-3xl p-10 text-center text-zinc-600 text-sm">
                No comments have been posted yet.
              </div>
            ) : (
              <div className="space-y-4">
                {comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="bg-white border border-[#1B3527]/10 rounded-2xl p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between shadow-xl"
                  >
                    <div className="space-y-1.5 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-zinc-600">
                        <span className="bg-[#B69A5A]/15 text-[#7A5E25] font-bold px-2.5 py-0.5 rounded-md border border-[#B69A5A]/35 uppercase">
                          {comment.targetType}
                        </span>
                        <span className="text-zinc-700 font-medium truncate">
                          On: {getCommentTargetTitle(comment.targetType, comment.targetId)}
                        </span>
                        <span>•</span>
                        <span>{formatCommentDate(comment.createdAtMs)}</span>
                      </div>
                      <p className="text-xs font-bold text-[#1B3527]">{comment.authorName}</p>
                      <p className="text-sm text-zinc-700 leading-relaxed whitespace-pre-line">
                        {comment.text}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                      {confirmDeleteCommentId === comment.id ? (
                        <>
                          <button
                            type="button"
                            disabled={deletingId === comment.id}
                            onClick={() => handleDeleteComment(comment.id)}
                            className="bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
                          >
                            {deletingId === comment.id ? 'Deleting...' : 'Confirm Delete'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteCommentId(null)}
                            className="bg-[#F8F7F0] hover:bg-[#1B3527]/10 text-[#1B3527] border border-[#1B3527]/15 text-xs font-semibold px-3 py-2 rounded-xl transition-colors cursor-pointer"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteCommentId(comment.id)}
                          className="bg-red-50 hover:bg-red-100 text-red-700 border border-red-300 text-xs font-semibold px-3.5 py-2 rounded-xl inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Delete
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* NEWSLETTER SUBSCRIBERS */}
        {activeTab === 'subscribers' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="font-serif text-xl font-bold text-[#1B3527]">
                  Newsletter Subscribers ({uniqueSubscribers.length})
                </h2>
                <p className="text-xs text-zinc-600">
                  Emails saved from the footer newsletter signup form. Duplicate emails are automatically merged when viewing and exporting.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleRefreshSubscribers}
                  disabled={subscribersLoading}
                  className="bg-white hover:bg-[#F8F7F0] disabled:opacity-60 text-[#1B3527] border border-[#1B3527]/15 px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${subscribersLoading ? 'animate-spin' : ''}`} />
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={handleDownloadSubscribersCsv}
                  disabled={uniqueSubscribers.length === 0 || subscribersLoading}
                  className="bg-[#B69A5A] hover:bg-[#C7AC6E] disabled:opacity-50 text-[#1B3527] px-5 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-colors shadow-lg cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Download CSV
                </button>
              </div>
            </div>

            {subscribersLoading && uniqueSubscribers.length === 0 ? (
              <div className="bg-white border border-[#1B3527]/10 rounded-3xl p-10 flex items-center justify-center gap-2.5 text-zinc-600 text-sm">
                <Loader2 className="w-4 h-4 animate-spin text-[#7A5E25]" />
                <span>Loading newsletter subscribers...</span>
              </div>
            ) : uniqueSubscribers.length === 0 ? (
              <div className="bg-white border border-[#1B3527]/10 rounded-3xl p-10 text-center text-zinc-600 text-sm">
                No newsletter subscribers yet. New signups from the footer form will appear here automatically.
              </div>
            ) : (
              <div className="bg-white border border-[#1B3527]/10 rounded-3xl overflow-hidden shadow-xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#F8F7F0] border-b border-[#1B3527]/10 text-[11px] uppercase tracking-wider text-zinc-600">
                      <tr>
                        <th className="px-6 py-4 font-semibold">Email Address</th>
                        <th className="px-6 py-4 font-semibold">Subscribed</th>
                        <th className="px-6 py-4 font-semibold">Source</th>
                        <th className="px-6 py-4 font-semibold text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1B3527]/10">
                      {uniqueSubscribers.map((sub) => (
                        <tr key={sub.id} className="hover:bg-[#F8F7F0]/60 transition-colors">
                          <td className="px-6 py-4 font-medium text-[#1B3527] break-all">{sub.email}</td>
                          <td className="px-6 py-4 text-xs text-zinc-700 whitespace-nowrap">
                            {formatCommentDate(sub.createdAtMs)}
                          </td>
                          <td className="px-6 py-4">
                            <span className="bg-[#B69A5A]/15 text-[#7A5E25] text-[11px] font-bold px-2.5 py-0.5 rounded-md border border-[#B69A5A]/35 uppercase">
                              {sub.source}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right whitespace-nowrap">
                            {confirmDeleteSubscriberId === sub.id ? (
                              <div className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  disabled={deletingId === sub.id}
                                  onClick={() => handleDeleteSubscriber(sub.id)}
                                  className="bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-xs font-bold px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
                                >
                                  {deletingId === sub.id ? 'Removing...' : 'Confirm'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteSubscriberId(null)}
                                  className="bg-[#F8F7F0] hover:bg-[#1B3527]/10 text-[#1B3527] border border-[#1B3527]/15 text-xs font-semibold px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteSubscriberId(sub.id)}
                                className="bg-red-50 hover:bg-red-100 text-red-700 border border-red-300 text-xs font-semibold px-3 py-1.5 rounded-xl inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" /> Remove
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* CONTACT MESSAGES */}
        {activeTab === 'messages' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="font-serif text-xl font-bold text-[#1B3527]">
                  Contact Messages ({contactMessages.length})
                </h2>
                <p className="text-xs text-zinc-600">
                  Direct enquiries submitted from the Get in Touch form on the Contact page.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleRefreshMessages}
                  disabled={contactMessagesLoading}
                  className="bg-white hover:bg-[#F8F7F0] disabled:opacity-60 text-[#1B3527] border border-[#1B3527]/15 px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${contactMessagesLoading ? 'animate-spin' : ''}`} />
                  Refresh
                </button>
              </div>
            </div>

            {contactMessagesLoading && contactMessages.length === 0 ? (
              <div className="bg-white border border-[#1B3527]/10 rounded-3xl p-10 flex items-center justify-center gap-2.5 text-zinc-600 text-sm">
                <Loader2 className="w-4 h-4 animate-spin text-[#7A5E25]" />
                <span>Loading contact messages...</span>
              </div>
            ) : contactMessages.length === 0 ? (
              <div className="bg-white border border-[#1B3527]/10 rounded-3xl p-10 text-center text-zinc-600 text-sm">
                No contact messages yet. Submissions from the Get in Touch form will appear here automatically.
              </div>
            ) : (
              <div className="space-y-4">
                {contactMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className="bg-white border border-[#1B3527]/10 rounded-2xl p-6 space-y-4 shadow-xl"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-zinc-600">
                          <span className="bg-[#B69A5A]/15 text-[#7A5E25] font-bold px-2.5 py-0.5 rounded-md border border-[#B69A5A]/35">
                            {msg.subject}
                          </span>
                          <span>•</span>
                          <span>{formatCommentDate(msg.createdAtMs)}</span>
                        </div>
                        <h3 className="font-serif text-lg font-bold text-[#1B3527]">{msg.name}</h3>
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-zinc-700 pt-1">
                          <a
                            href={`mailto:${msg.email}`}
                            className="inline-flex items-center gap-1.5 text-[#7A5E25] hover:underline break-all"
                          >
                            <Mail className="w-3.5 h-3.5 shrink-0" />
                            {msg.email}
                          </a>
                          <span className="inline-flex items-center gap-1.5 text-zinc-700">
                            <Phone className="w-3.5 h-3.5 shrink-0 text-[#7A5E25]" />
                            {msg.whatsapp}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-zinc-700">
                            <MapPin className="w-3.5 h-3.5 shrink-0 text-[#7A5E25]" />
                            {msg.city}, {msg.country}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 self-end sm:self-start">
                        <a
                          href={`mailto:${msg.email}?subject=${encodeURIComponent(`Re: ${msg.subject}`)}`}
                          className="bg-[#B69A5A]/15 hover:bg-[#B69A5A]/25 text-[#7A5E25] border border-[#B69A5A]/40 text-xs font-semibold px-3.5 py-2 rounded-xl inline-flex items-center gap-1.5 transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" /> Reply
                        </a>
                        {confirmDeleteMessageId === msg.id ? (
                          <>
                            <button
                              type="button"
                              disabled={deletingId === msg.id}
                              onClick={() => handleDeleteMessage(msg.id)}
                              className="bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
                            >
                              {deletingId === msg.id ? 'Removing...' : 'Confirm'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteMessageId(null)}
                              className="bg-[#F8F7F0] hover:bg-[#1B3527]/10 text-[#1B3527] border border-[#1B3527]/15 text-xs font-semibold px-3 py-2 rounded-xl transition-colors cursor-pointer"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteMessageId(msg.id)}
                            className="bg-red-50 hover:bg-red-100 text-red-700 border border-red-300 text-xs font-semibold px-3.5 py-2 rounded-xl inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Remove
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="bg-[#F8F7F0] border border-[#1B3527]/10 rounded-xl p-4 text-sm text-[#252A25] leading-relaxed whitespace-pre-line break-words">
                      {msg.message}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ENGAGEMENT REQUESTS */}
        {activeTab === 'enquiries' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="font-serif text-xl font-bold text-[#1B3527]">
                  Engagement Enquiries ({engagementRequests.length})
                </h2>
                <p className="text-xs text-zinc-600">
                  Submissions from the Work With Peace engagement request form across all 9 pathways.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleRefreshEnquiries}
                  disabled={engagementRequestsLoading}
                  className="bg-white hover:bg-[#F8F7F0] disabled:opacity-60 text-[#1B3527] border border-[#1B3527]/15 px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${engagementRequestsLoading ? 'animate-spin' : ''}`} />
                  Refresh
                </button>
              </div>
            </div>

            {engagementRequestsLoading && engagementRequests.length === 0 ? (
              <div className="bg-white border border-[#1B3527]/10 rounded-3xl p-10 flex items-center justify-center gap-2.5 text-zinc-600 text-sm">
                <Loader2 className="w-4 h-4 animate-spin text-[#7A5E25]" />
                <span>Loading engagement requests...</span>
              </div>
            ) : engagementRequests.length === 0 ? (
              <div className="bg-white border border-[#1B3527]/10 rounded-3xl p-10 text-center text-zinc-600 text-sm">
                No engagement requests yet. Submissions from the Work With Peace form will appear here automatically.
              </div>
            ) : (
              <div className="space-y-4">
                {engagementRequests.map((req) => {
                  const reqReplies = enquiryReplies.filter((r) => r.enquiryId === req.id);
                  return (
                    <div
                      key={req.id}
                      className="bg-white border border-[#1B3527]/10 rounded-2xl p-6 space-y-4 shadow-xl"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-[11px] text-zinc-600">
                            <span className="bg-[#B69A5A] text-[#1B3527] font-bold px-2.5 py-0.5 rounded-md">
                              {req.engagementType}
                            </span>
                            {reqReplies.length > 0 ? (
                              <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 font-semibold px-2 py-0.5 rounded-md text-[11px] inline-flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                                Replied ({reqReplies.length})
                              </span>
                            ) : (
                              <span className="bg-amber-50 text-amber-800 border border-amber-200 font-medium px-2 py-0.5 rounded-md text-[11px]">
                                Awaiting Reply
                              </span>
                            )}
                            <span>•</span>
                            <span>{formatCommentDate(req.createdAtMs)}</span>
                            {req.organization && (
                              <>
                                <span>•</span>
                                <span className="inline-flex items-center gap-1 text-[#1B3527] font-medium">
                                  <Building2 className="w-3 h-3 text-[#7A5E25]" />
                                  {req.organization}
                                </span>
                              </>
                            )}
                          </div>
                          <h3 className="font-serif text-lg font-bold text-[#1B3527]">{req.fullName}</h3>
                          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-zinc-700 pt-1">
                            <a
                              href={`mailto:${req.email}`}
                              className="inline-flex items-center gap-1.5 text-[#7A5E25] hover:underline break-all"
                            >
                              <Mail className="w-3.5 h-3.5 shrink-0" />
                              {req.email}
                            </a>
                            <span className="inline-flex items-center gap-1.5 text-zinc-700">
                              <Phone className="w-3.5 h-3.5 shrink-0 text-[#7A5E25]" />
                              {req.whatsapp}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-zinc-700">
                              <MapPin className="w-3.5 h-3.5 shrink-0 text-[#7A5E25]" />
                              {req.city}, {req.country}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 self-end sm:self-start">
                          <button
                            type="button"
                            onClick={() => openReplyModal(req)}
                            className="bg-[#B69A5A]/15 hover:bg-[#B69A5A]/25 text-[#7A5E25] border border-[#B69A5A]/40 text-xs font-semibold px-3.5 py-2 rounded-xl inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <Mail className="w-3.5 h-3.5" /> {reqReplies.length > 0 ? 'Reply Again' : 'Reply'}
                          </button>
                          {confirmDeleteEnquiryId === req.id ? (
                            <>
                              <button
                                type="button"
                                disabled={deletingId === req.id}
                                onClick={() => handleDeleteEnquiry(req.id)}
                                className="bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
                              >
                                {deletingId === req.id ? 'Removing...' : 'Confirm'}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteEnquiryId(null)}
                                className="bg-[#F8F7F0] hover:bg-[#1B3527]/10 text-[#1B3527] border border-[#1B3527]/15 text-xs font-semibold px-3 py-2 rounded-xl transition-colors cursor-pointer"
                              >
                                Cancel
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteEnquiryId(req.id)}
                              className="bg-red-50 hover:bg-red-100 text-red-700 border border-red-300 text-xs font-semibold px-3.5 py-2 rounded-xl inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Remove
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="bg-[#F8F7F0] border border-[#1B3527]/10 rounded-xl p-4 text-sm text-[#252A25] leading-relaxed whitespace-pre-line break-words">
                        {req.details}
                      </div>

                      {/* Display Responses to Sent Mail */}
                      {reqReplies.length > 0 && (
                        <div className="pt-3 border-t border-[#1B3527]/10 space-y-3">
                          <div className="flex items-center gap-2 text-xs font-bold text-[#1B3527]">
                            <CornerDownRight className="w-4 h-4 text-[#7A5E25]" />
                            <span>Your Sent Responses ({reqReplies.length})</span>
                          </div>
                          <div className="space-y-3 pl-2 sm:pl-4 border-l-2 border-[#B69A5A]/50">
                            {reqReplies.map((reply) => (
                              <div
                                key={reply.id}
                                className="bg-[#EEF1E8]/70 border border-[#1B3527]/12 rounded-xl p-4 space-y-2 text-xs"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2 text-zinc-600 border-b border-[#1B3527]/10 pb-2">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="font-bold text-[#1B3527]">
                                      To: {reply.recipientName} ({reply.recipientEmail})
                                    </span>
                                    <span>•</span>
                                    <span className="text-zinc-500">{formatCommentDate(reply.sentAtMs)}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    {confirmDeleteReplyId === reply.id ? (
                                      <>
                                        <button
                                          type="button"
                                          disabled={deletingId === reply.id}
                                          onClick={() => handleDeleteReply(reply.id)}
                                          className="bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-[11px] font-bold px-2 py-1 rounded-lg transition-colors cursor-pointer"
                                        >
                                          {deletingId === reply.id ? 'Removing...' : 'Confirm'}
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => setConfirmDeleteReplyId(null)}
                                          className="bg-[#F8F7F0] hover:bg-[#1B3527]/10 text-[#1B3527] text-[11px] font-medium px-2 py-1 rounded-lg transition-colors cursor-pointer"
                                        >
                                          Cancel
                                        </button>
                                      </>
                                    ) : (
                                      <button
                                        type="button"
                                        onClick={() => setConfirmDeleteReplyId(reply.id)}
                                        className="text-red-600 hover:text-red-700 hover:underline text-[11px] inline-flex items-center gap-1 cursor-pointer"
                                        title="Remove this response record"
                                      >
                                        <Trash2 className="w-3 h-3" /> Remove Log
                                      </button>
                                    )}
                                  </div>
                                </div>
                                <div className="font-semibold text-[#1B3527]">
                                  Subject: <span className="font-normal text-zinc-800">{reply.subject}</span>
                                </div>
                                <div className="text-[#252A25] whitespace-pre-line leading-relaxed bg-white/80 p-3 rounded-lg border border-[#1B3527]/10">
                                  {reply.message}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* VISITORS & TRAFFIC ANALYTICS */}
        {activeTab === 'visitors' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="font-serif text-xl font-bold text-[#1B3527]">
                  Site Visitors & Traffic Analytics
                </h2>
                <p className="text-xs text-zinc-600">
                  Anonymous pageviews from the latest {visitorLogs.length} visits (capped at 500 records). Site owner visits (while signed in or anytime later on this browser) and admin routes are automatically excluded.
                </p>
                {isOwnerDevice() && (
                  <p className="text-[11px] text-[#7A5E25] font-medium flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    This browser is marked as an owner device and will not be counted in visitor statistics.
                  </p>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={handleRefreshVisitors}
                  disabled={visitorLogsLoading || clearingVisitors}
                  className="bg-white hover:bg-[#F8F7F0] disabled:opacity-60 text-[#1B3527] border border-[#1B3527]/15 px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${visitorLogsLoading ? 'animate-spin' : ''}`} />
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClearVisitors(true)}
                  disabled={visitorLogsLoading || clearingVisitors || visitorLogs.length === 0}
                  className="bg-white hover:bg-red-50 disabled:opacity-50 text-red-700 border border-red-200 px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clean Statistics
                </button>
              </div>
            </div>

            {confirmClearVisitors && (
              <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5 text-xs text-red-900">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <span>
                    This will permanently delete all recorded visitor statistics ({visitorLogs.length} {visitorLogs.length === 1 ? 'record' : 'records'}) and reset all counts to zero.
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleClearVisitors}
                    disabled={clearingVisitors}
                    className="bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {clearingVisitors && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    Yes, Clear All
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClearVisitors(false)}
                    disabled={clearingVisitors}
                    className="bg-white hover:bg-zinc-100 text-zinc-700 border border-zinc-200 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Summary KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border border-[#1B3527]/10 rounded-2xl p-5 shadow-lg space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  <span>Page Views</span>
                  <BarChart3 className="w-4 h-4 text-[#7A5E25]" />
                </div>
                <div className="font-serif text-3xl font-bold text-[#1B3527]">{visitorLogs.length}</div>
                <p className="text-[11px] text-zinc-500">Recent tracked page hits</p>
              </div>

              <div className="bg-white border border-[#1B3527]/10 rounded-2xl p-5 shadow-lg space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  <span>Unique Sessions</span>
                  <Users className="w-4 h-4 text-[#7A5E25]" />
                </div>
                <div className="font-serif text-3xl font-bold text-[#1B3527]">{uniqueVisitorSessions}</div>
                <p className="text-[11px] text-zinc-500">Distinct anonymous visitors</p>
              </div>

              <div className="bg-white border border-[#1B3527]/10 rounded-2xl p-5 shadow-lg space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  <span>Views Today</span>
                  <Clock className="w-4 h-4 text-[#7A5E25]" />
                </div>
                <div className="font-serif text-3xl font-bold text-[#1B3527]">{viewsTodayCount}</div>
                <p className="text-[11px] text-zinc-500">Since midnight local time</p>
              </div>

              <div className="bg-white border border-[#1B3527]/10 rounded-2xl p-5 shadow-lg space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  <span>Top Page</span>
                  <Globe className="w-4 h-4 text-[#7A5E25]" />
                </div>
                <div className="font-serif text-xl font-bold text-[#1B3527] truncate" title={topPages[0]?.[0] || ''}>
                  {topPages[0] ? formatVisitorPageLabel(topPages[0][0]) : '—'}
                </div>
                <p className="text-[11px] text-zinc-500">
                  {topPages[0] ? `${topPages[0][1]} ${topPages[0][1] === 1 ? 'view' : 'views'}` : 'No data yet'}
                </p>
              </div>
            </div>

            {visitorLogsLoading && visitorLogs.length === 0 ? (
              <div className="bg-white border border-[#1B3527]/10 rounded-3xl p-10 flex items-center justify-center gap-2.5 text-zinc-600 text-sm">
                <Loader2 className="w-4 h-4 animate-spin text-[#7A5E25]" />
                <span>Loading visitor analytics...</span>
              </div>
            ) : visitorLogs.length === 0 ? (
              <div className="bg-white border border-[#1B3527]/10 rounded-3xl p-10 text-center text-zinc-600 text-sm">
                No visitor traffic recorded yet. Public visits to your site will appear here automatically.
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Top Pages */}
                  <div className="lg:col-span-6 bg-white border border-[#1B3527]/10 rounded-2xl p-6 shadow-xl space-y-4">
                    <h3 className="font-serif text-lg font-bold text-[#1B3527]">Most Visited Pages</h3>
                    <div className="space-y-3">
                      {topPages.map(([path, count]) => {
                        const pct = Math.max(4, Math.round((count / visitorLogs.length) * 100));
                        return (
                          <div key={path} className="space-y-1">
                            <div className="flex items-center justify-between text-xs gap-2">
                              <span className="font-semibold text-[#1B3527] truncate">
                                {formatVisitorPageLabel(path)}{' '}
                                <span className="font-normal text-zinc-400">({path})</span>
                              </span>
                              <span className="font-bold text-[#7A5E25] shrink-0">
                                {count} ({Math.round((count / visitorLogs.length) * 100)}%)
                              </span>
                            </div>
                            <div className="h-2 bg-[#EEF1E8] rounded-full overflow-hidden">
                              <div
                                className="h-full bg-[#1B3527] rounded-full transition-all"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Devices & Traffic Sources */}
                  <div className="lg:col-span-6 space-y-6">
                    <div className="bg-white border border-[#1B3527]/10 rounded-2xl p-6 shadow-xl space-y-4">
                      <h3 className="font-serif text-lg font-bold text-[#1B3527]">Device Breakdown</h3>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="bg-[#F8F7F0] border border-[#1B3527]/10 rounded-xl p-4 text-center space-y-1">
                          <Smartphone className="w-5 h-5 text-[#7A5E25] mx-auto" />
                          <div className="font-serif text-xl font-bold text-[#1B3527]">{deviceCountsMap.mobile}</div>
                          <div className="text-[11px] text-zinc-600">
                            Mobile ({Math.round((deviceCountsMap.mobile / visitorLogs.length) * 100)}%)
                          </div>
                        </div>
                        <div className="bg-[#F8F7F0] border border-[#1B3527]/10 rounded-xl p-4 text-center space-y-1">
                          <Monitor className="w-5 h-5 text-[#7A5E25] mx-auto" />
                          <div className="font-serif text-xl font-bold text-[#1B3527]">{deviceCountsMap.desktop}</div>
                          <div className="text-[11px] text-zinc-600">
                            Desktop ({Math.round((deviceCountsMap.desktop / visitorLogs.length) * 100)}%)
                          </div>
                        </div>
                        <div className="bg-[#F8F7F0] border border-[#1B3527]/10 rounded-xl p-4 text-center space-y-1">
                          <Tablet className="w-5 h-5 text-[#7A5E25] mx-auto" />
                          <div className="font-serif text-xl font-bold text-[#1B3527]">{deviceCountsMap.tablet}</div>
                          <div className="text-[11px] text-zinc-600">
                            Tablet ({Math.round((deviceCountsMap.tablet / visitorLogs.length) * 100)}%)
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white border border-[#1B3527]/10 rounded-2xl p-6 shadow-xl space-y-3">
                      <h3 className="font-serif text-lg font-bold text-[#1B3527]">Top Traffic Sources</h3>
                      <div className="space-y-2">
                        {topReferrers.map(([ref, count]) => (
                          <div
                            key={ref}
                            className="flex items-center justify-between text-xs py-2 px-3 rounded-xl bg-[#F8F7F0] border border-[#1B3527]/10"
                          >
                            <span className="font-medium text-[#1B3527] truncate">{ref}</span>
                            <span className="font-bold text-[#7A5E25] shrink-0">
                              {count} {count === 1 ? 'visit' : 'visits'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Visits Log */}
                <div className="bg-white border border-[#1B3527]/10 rounded-2xl p-6 shadow-xl space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-lg font-bold text-[#1B3527]">Recent Visits</h3>
                    <span className="text-[11px] text-zinc-500">Showing latest 50 of {visitorLogs.length}</span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-[#1B3527]/10 text-zinc-500 uppercase tracking-wider text-[11px]">
                          <th className="py-2.5 pr-4 font-semibold">Date & Time</th>
                          <th className="py-2.5 pr-4 font-semibold">Page</th>
                          <th className="py-2.5 pr-4 font-semibold">Device</th>
                          <th className="py-2.5 font-semibold">Source</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#1B3527]/10">
                        {visitorLogs.slice(0, 50).map((log) => (
                          <tr key={log.id} className="hover:bg-[#F8F7F0]/70 transition-colors">
                            <td className="py-3 pr-4 text-zinc-600 whitespace-nowrap">
                              {formatCommentDate(log.createdAtMs)}
                            </td>
                            <td className="py-3 pr-4 font-medium text-[#1B3527]">
                              {formatVisitorPageLabel(log.path)}{' '}
                              <span className="text-zinc-400 font-normal">{log.path}</span>
                            </td>
                            <td className="py-3 pr-4 capitalize text-zinc-700">{log.device}</td>
                            <td className="py-3 text-zinc-600 truncate max-w-[200px]">{log.referrer || 'Direct'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* UPCOMING PROGRAMMES POPUP MANAGER */}
        {activeTab === 'programmes' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Add / Edit Upcoming Programme Form */}
            <form
              ref={programmeFormRef}
              onSubmit={(e) => {
                e.preventDefault();
                handleSaveProgramme(true);
              }}
              className="lg:col-span-5 bg-white border border-[#1B3527]/10 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl scroll-mt-24"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#1B3527]/10 pb-4">
                <div className="flex items-center gap-2">
                  {editingProgrammeId ? (
                    <Pencil className="w-5 h-5 text-[#7A5E25]" />
                  ) : (
                    <Megaphone className="w-5 h-5 text-[#7A5E25]" />
                  )}
                  <h2 className="font-serif text-xl font-bold text-[#1B3527]">
                    {editingProgrammeId ? 'Edit Upcoming Programme' : 'New Programme Announcement'}
                  </h2>
                </div>
                {editingProgrammeId && (
                  <button
                    type="button"
                    onClick={resetProgrammeForm}
                    className="text-xs text-zinc-500 hover:text-[#1B3527] inline-flex items-center gap-1 bg-[#F8F7F0] px-2.5 py-1 rounded-lg cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" /> Cancel
                  </button>
                )}
              </div>

              <p className="text-xs text-zinc-600 leading-relaxed">
                Upload the event flier and enter the details below. When set to Live, this programme automatically pops up for visitors when they open the website, and they can close it anytime.
              </p>

              {/* Flier Upload */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#1B3527]/80 block">Programme Flier *</label>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="bg-[#F8F7F0] hover:bg-[#EFECE0] border border-[#B69A5A]/50 text-[#7A5E25] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors">
                    {progImageBusy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                    <span>{progImageBusy ? 'Processing Flier...' : 'Upload Flier Image'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleProgrammeFileChange}
                      className="hidden"
                    />
                  </label>
                </div>
                <input
                  type="text"
                  value={progFlyerImage}
                  onChange={(e) => setProgFlyerImage(e.target.value)}
                  placeholder="Or paste flier image URL (https://...)"
                  className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-4 py-2 text-xs text-[#1B3527] placeholder-zinc-500 focus:outline-none focus:border-[#7A5E25]"
                />
                {progFlyerImage && (
                  <div className="h-52 rounded-xl overflow-hidden border border-[#1B3527]/10 bg-[#F8F7F0] flex items-center justify-center p-2">
                    <img
                      src={progFlyerImage}
                      alt="Programme flier preview"
                      className="max-h-full w-auto object-contain rounded-lg"
                    />
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#1B3527]/80 block">Programme Title *</label>
                <input
                  type="text"
                  required
                  maxLength={200}
                  value={progTitle}
                  onChange={(e) => setProgTitle(e.target.value)}
                  placeholder="e.g., Find Purpose Before Love Finds You"
                  className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-4 py-2.5 text-sm text-[#1B3527] placeholder-zinc-500 focus:outline-none focus:border-[#7A5E25]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#1B3527]/80 block">Subtitle / Tagline</label>
                <input
                  type="text"
                  maxLength={250}
                  value={progSubtitle}
                  onChange={(e) => setProgSubtitle(e.target.value)}
                  placeholder="e.g., A Three-Week Coaching Programme for Singles"
                  className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-4 py-2.5 text-sm text-[#1B3527] placeholder-zinc-500 focus:outline-none focus:border-[#7A5E25]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1B3527]/80 block">Date &amp; Time</label>
                  <input
                    type="text"
                    maxLength={150}
                    value={progSchedule}
                    onChange={(e) => setProgSchedule(e.target.value)}
                    placeholder="e.g., May 4 – May 25, 2026 · 7 PM WAT"
                    className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-4 py-2.5 text-sm text-[#1B3527] placeholder-zinc-500 focus:outline-none focus:border-[#7A5E25]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1B3527]/80 block">Venue / Mode</label>
                  <input
                    type="text"
                    maxLength={150}
                    value={progLocation}
                    onChange={(e) => setProgLocation(e.target.value)}
                    placeholder="e.g., Virtual (Zoom) or Lagos"
                    className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-4 py-2.5 text-sm text-[#1B3527] placeholder-zinc-500 focus:outline-none focus:border-[#7A5E25]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#1B3527]/80 block">Programme Details *</label>
                <textarea
                  required
                  rows={5}
                  maxLength={8000}
                  value={progDetails}
                  onChange={(e) => setProgDetails(e.target.value)}
                  placeholder="Describe what participants will learn, who it is for, and key highlights..."
                  className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-4 py-2.5 text-sm text-[#1B3527] placeholder-zinc-500 focus:outline-none focus:border-[#7A5E25]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-xs font-semibold text-[#1B3527]/80 block">Registration Link</label>
                  <input
                    type="text"
                    maxLength={500}
                    value={progRegUrl}
                    onChange={(e) => setProgRegUrl(e.target.value)}
                    placeholder="https://selar.com/... or /work-with-peace"
                    className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-4 py-2.5 text-sm text-[#1B3527] placeholder-zinc-500 focus:outline-none focus:border-[#7A5E25]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1B3527]/80 block">Button Label</label>
                  <input
                    type="text"
                    maxLength={60}
                    value={progRegLabel}
                    onChange={(e) => setProgRegLabel(e.target.value)}
                    placeholder="Register Now"
                    className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-4 py-2.5 text-sm text-[#1B3527] placeholder-zinc-500 focus:outline-none focus:border-[#7A5E25]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#1B3527]/80 block">
                  Additional Registration Info (Optional)
                </label>
                <textarea
                  rows={2}
                  maxLength={1000}
                  value={progAdditionalInfo}
                  onChange={(e) => setProgAdditionalInfo(e.target.value)}
                  placeholder="Fee, payment instructions, WhatsApp contact, or early-bird notes..."
                  className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-4 py-2.5 text-sm text-[#1B3527] placeholder-zinc-500 focus:outline-none focus:border-[#7A5E25]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={progSubmitting || progImageBusy}
                  className="flex-1 min-w-[160px] bg-[#B69A5A] hover:bg-[#C7AC6E] disabled:opacity-60 text-[#1B3527] font-bold py-3.5 px-4 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  {progSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Saving...
                    </>
                  ) : (
                    <>
                      <Radio className="w-4 h-4" /> Go Live Now
                    </>
                  )}
                </button>
                <button
                  type="button"
                  disabled={progSubmitting || progImageBusy}
                  onClick={() => handleSaveProgramme(false)}
                  className="bg-[#F8F7F0] hover:bg-[#1B3527]/10 disabled:opacity-60 text-[#1B3527] border border-[#1B3527]/15 font-semibold px-4 py-3.5 rounded-xl text-sm transition-colors cursor-pointer"
                >
                  Save Draft
                </button>
              </div>
            </form>

            {/* Saved Programmes List */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <h2 className="font-serif text-xl font-bold text-[#1B3527]">Upcoming Programmes</h2>
                  <p className="text-xs text-zinc-600">
                    {adminProgrammes.some((p) => p.isLive)
                      ? `${adminProgrammes.filter((p) => p.isLive).length} live announcement currently popping up for site visitors.`
                      : 'No announcement is currently live. Click Go Live on any programme to show the site popup.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => fetchAdminProgrammes()}
                  disabled={adminProgrammesLoading}
                  className="bg-white hover:bg-[#F8F7F0] disabled:opacity-60 text-[#1B3527] border border-[#1B3527]/15 px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${adminProgrammesLoading ? 'animate-spin' : ''}`} />
                  Refresh
                </button>
              </div>

              {adminProgrammesLoading && adminProgrammes.length === 0 ? (
                <div className="bg-white border border-[#1B3527]/10 rounded-3xl p-10 flex items-center justify-center gap-2.5 text-zinc-600 text-sm">
                  <Loader2 className="w-4 h-4 animate-spin text-[#7A5E25]" />
                  <span>Loading programmes...</span>
                </div>
              ) : adminProgrammes.length === 0 ? (
                <div className="bg-white border border-[#1B3527]/10 rounded-3xl p-10 text-center text-zinc-600 text-sm">
                  No programme announcements yet. Upload a flier and add details on the left, then click Go Live Now.
                </div>
              ) : (
                <div className="space-y-4">
                  {adminProgrammes.map((programme) => (
                    <div
                      key={programme.id}
                      className={`bg-white border rounded-2xl p-4 sm:p-5 space-y-4 shadow-xl transition-colors ${
                        programme.isLive
                          ? 'border-emerald-500/60'
                          : editingProgrammeId === programme.id
                            ? 'border-[#B69A5A]'
                            : 'border-[#1B3527]/10'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row gap-4 items-start justify-between">
                        <div className="flex items-start gap-4 min-w-0 flex-1">
                          <img
                            src={programme.flyerImage}
                            alt={programme.title}
                            referrerPolicy="no-referrer"
                            className="w-20 h-28 rounded-xl object-contain shrink-0 border border-[#1B3527]/10 bg-[#F8F7F0] p-1"
                          />
                          <div className="space-y-1.5 min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md border ${
                                  programme.isLive
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                                    : 'bg-[#F8F7F0] text-zinc-600 border-[#1B3527]/15'
                                }`}
                              >
                                {programme.isLive ? 'Live on Site' : 'Draft'}
                              </span>
                              {programme.schedule && (
                                <span className="text-[11px] text-zinc-700 inline-flex items-center gap-1">
                                  <Calendar className="w-3 h-3 text-[#7A5E25]" />
                                  {programme.schedule}
                                </span>
                              )}
                              {programme.location && (
                                <span className="text-[11px] text-zinc-600 inline-flex items-center gap-1">
                                  <MapPin className="w-3 h-3 text-[#7A5E25]" />
                                  {programme.location}
                                </span>
                              )}
                            </div>

                            <h3 className="font-serif text-lg font-bold text-[#1B3527]">{programme.title}</h3>
                            {programme.subtitle && (
                              <p className="text-xs text-[#7A5E25] font-medium">{programme.subtitle}</p>
                            )}
                            <p className="text-xs text-zinc-600 line-clamp-2">{programme.details}</p>

                            {programme.registrationUrl && (
                              <div className="pt-1 flex flex-wrap items-center gap-2 text-[11px] text-zinc-600">
                                <span className="text-zinc-700 font-semibold">
                                  {programme.registrationLabel || 'Register Now'}:
                                </span>
                                <span className="truncate max-w-xs text-[#7A5E25]">
                                  {programme.registrationUrl}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0 self-end sm:self-start">
                          <button
                            type="button"
                            disabled={togglingLiveId === programme.id}
                            onClick={() => handleToggleProgrammeLive(programme)}
                            className={`text-xs font-bold px-3.5 py-2 rounded-xl inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60 ${
                              programme.isLive
                                ? 'bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-300'
                                : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md'
                            }`}
                          >
                            {togglingLiveId === programme.id ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : programme.isLive ? (
                              <EyeOff className="w-3.5 h-3.5" />
                            ) : (
                              <Radio className="w-3.5 h-3.5" />
                            )}
                            {programme.isLive ? 'Take Offline' : 'Go Live'}
                          </button>

                          {confirmDeleteProgrammeId === programme.id ? (
                            <>
                              <button
                                type="button"
                                disabled={deletingId === programme.id}
                                onClick={() => handleDeleteProgramme(programme.id)}
                                className="bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
                              >
                                {deletingId === programme.id ? 'Deleting...' : 'Confirm'}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteProgrammeId(null)}
                                className="bg-[#F8F7F0] hover:bg-[#1B3527]/10 text-[#1B3527] border border-[#1B3527]/15 text-xs font-semibold px-3 py-2 rounded-xl transition-colors cursor-pointer"
                              >
                                Cancel
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={() => startEditProgramme(programme)}
                                className="bg-[#B69A5A]/15 hover:bg-[#B69A5A]/25 text-[#7A5E25] border border-[#B69A5A]/40 text-xs font-semibold px-3.5 py-2 rounded-xl inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                              >
                                <Pencil className="w-3.5 h-3.5" /> Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteProgrammeId(programme.id)}
                                className="bg-red-50 hover:bg-red-100 text-red-700 border border-red-300 text-xs font-semibold px-3.5 py-2 rounded-xl inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" /> Delete
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Reply Modal */}
      {replyingEnquiry && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-[#1B3527]/15 space-y-6 text-[#252A25]">
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#7A5E25]">Direct Email Reply</span>
              <h3 className="font-serif text-2xl font-bold text-[#1B3527]">Reply to {replyingEnquiry.fullName}</h3>
              <p className="text-xs text-zinc-600">
                This reply will be delivered directly to <strong className="text-[#1B3527]">{replyingEnquiry.email}</strong> via Peace’s official office mail service.
              </p>
            </div>

            {/* Previous Responses for this Enquiry */}
            {(() => {
              const previous = enquiryReplies.filter((r) => r.enquiryId === replyingEnquiry.id);
              if (previous.length === 0) return null;
              return (
                <div className="bg-[#EEF1E8] border border-[#1B3527]/15 rounded-xl p-3.5 space-y-2 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-[#1B3527]">
                    <History className="w-3.5 h-3.5 text-[#7A5E25]" />
                    <span>Past Responses Sent ({previous.length})</span>
                  </div>
                  <div className="max-h-36 overflow-y-auto space-y-2 pr-1">
                    {previous.map((r) => (
                      <div key={r.id} className="bg-white p-2.5 rounded-lg border border-[#1B3527]/10 text-[11px] space-y-1">
                        <div className="flex items-center justify-between text-zinc-500 text-[10px]">
                          <span>{formatCommentDate(r.sentAtMs)}</span>
                          <span className="font-semibold text-[#1B3527] truncate max-w-[200px]">{r.subject}</span>
                        </div>
                        <div className="text-zinc-700 whitespace-pre-line line-clamp-3">
                          {r.message}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}

            <form onSubmit={handleSendReply} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">Recipient Email</label>
                <input 
                  type="email" 
                  disabled 
                  value={replyingEnquiry.email}
                  className="w-full bg-zinc-100 text-zinc-700 px-4 py-2.5 rounded-xl text-xs font-medium border border-zinc-200"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">Subject *</label>
                <input 
                  type="text" 
                  required 
                  value={replySubject}
                  onChange={(e) => setReplySubject(e.target.value)}
                  className="w-full bg-[#F8F7F0] text-[#1B3527] px-4 py-2.5 rounded-xl text-xs border border-[#1B3527]/20 focus:outline-none focus:border-[#7A5E25]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">Message *</label>
                <textarea 
                  required 
                  rows={6}
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                  className="w-full bg-[#F8F7F0] text-[#1B3527] px-4 py-3 rounded-xl text-xs border border-[#1B3527]/20 focus:outline-none focus:border-[#7A5E25] leading-relaxed"
                ></textarea>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  disabled={replySubmitting}
                  onClick={() => setReplyingEnquiry(null)}
                  className="bg-[#F8F7F0] hover:bg-zinc-200 text-[#1B3527] px-5 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={replySubmitting}
                  className="bg-[#1B3527] hover:bg-[#244634] disabled:opacity-60 text-white px-6 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-2 shadow-lg cursor-pointer"
                >
                  {replySubmitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" /> Sending Reply...
                    </>
                  ) : (
                    <>
                      Send Reply <ArrowRight className="w-3.5 h-3.5 text-[#B69A5A]" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
