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
} from 'lucide-react';
import { useContent, NewsletterSubscriberItem } from '../context/ContentContext';
import { Article, Book } from '../data/content';
import { OWNER_EMAILS } from '../lib/firebase';
import { compressImageToDataUrl } from '../utils/imageCompression';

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
  } = useContent();

  const [searchParams, setSearchParams] = useSearchParams();
  const bookFormRef = useRef<HTMLFormElement | null>(null);
  const articleFormRef = useRef<HTMLFormElement | null>(null);

  const [activeTab, setActiveTab] = useState<'books' | 'articles' | 'comments' | 'subscribers'>('books');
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

  // Delete confirmation & feedback
  const [confirmDeleteBookId, setConfirmDeleteBookId] = useState<string | null>(null);
  const [confirmDeleteArticleId, setConfirmDeleteArticleId] = useState<string | null>(null);
  const [confirmDeleteCommentId, setConfirmDeleteCommentId] = useState<string | null>(null);
  const [confirmDeleteSubscriberId, setConfirmDeleteSubscriberId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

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
  }, [authReady, isAdmin, adminChecked, fetchSubscribers]);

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
      <div className="min-h-[70vh] bg-[#121212] text-white flex items-center justify-center p-6">
        <div className="flex items-center gap-3 text-zinc-300 text-sm">
          <Loader2 className="w-5 h-5 animate-spin text-[#D4AF37]" />
          <span>Checking owner session...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[75vh] bg-[#121212] text-white flex items-center justify-center px-4 py-20">
        <div className="max-w-md w-full bg-[#18181B] border border-[#D4AF37]/30 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center mx-auto text-[#D4AF37]">
            <Lock className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37] block">
              Website Owner Portal
            </span>
            <h1 className="font-serif text-3xl font-bold text-white">Owner Sign In</h1>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Sign in with the website owner Google account to manage books, articles, comments, and newsletter subscribers.
            </p>
          </div>

          {authError && (
            <div className="bg-red-950/60 border border-red-500/40 text-red-200 text-xs rounded-xl p-3 text-left flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
              <span>{authError}</span>
            </div>
          )}

          <button
            type="button"
            onClick={handleSignIn}
            disabled={signingIn}
            className="w-full bg-[#D4AF37] hover:bg-[#C5A059] disabled:opacity-60 text-[#121212] font-bold py-3.5 px-6 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 shadow-lg cursor-pointer"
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
            to="/insights"
            className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-[#D4AF37] transition-colors"
          >
            Back to Insights & Books <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-[75vh] bg-[#121212] text-white flex items-center justify-center px-4 py-20">
        <div className="max-w-lg w-full bg-[#18181B] border border-red-500/30 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center justify-center mx-auto text-red-400">
            <AlertCircle className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h1 className="font-serif text-2xl font-bold text-white">Owner Access Required</h1>
            <p className="text-sm text-zinc-300 leading-relaxed">
              You are currently signed in as <span className="font-semibold text-white">{user.email}</span>.
              Only authorized website owner accounts (<span className="text-[#D4AF37]">{OWNER_EMAILS.join(', ')}</span>) can manage books, articles, and comments.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleSignIn}
              className="bg-[#D4AF37] hover:bg-[#C5A059] text-[#121212] font-bold px-5 py-2.5 rounded-xl text-sm transition-colors cursor-pointer"
            >
              Switch Google Account
            </button>
            <button
              type="button"
              onClick={signOutOwner}
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#121212] text-zinc-100 pb-20">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#18181B] to-[#121212] py-12 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="bg-[#D4AF37]/15 text-[#D4AF37] text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1.5 border border-[#D4AF37]/30">
              <ShieldCheck className="w-3.5 h-3.5" /> Owner Content Manager
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Manage Books, Articles, Comments &amp; Subscribers
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400">
              Signed in as <span className="text-white font-medium">{user.email}</span>. Changes appear live across your website immediately.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/insights"
              className="bg-white/10 hover:bg-white/20 text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
            >
              View Live Insights <ExternalLink className="w-4 h-4 text-[#D4AF37]" />
            </Link>
            <button
              type="button"
              onClick={signOutOwner}
              className="bg-[#18181B] hover:bg-white/10 text-zinc-300 border border-white/15 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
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
                ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-200'
                : 'bg-red-950/50 border-red-500/40 text-red-200'
            }`}
          >
            {statusMessage.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            )}
            <span className="flex-1">{statusMessage.text}</span>
          </div>
        )}

        {/* Section Tabs */}
        <div className="flex flex-wrap gap-3 border-b border-white/10 pb-4">
          <button
            type="button"
            onClick={() => {
              setActiveTab('books');
              setStatusMessage(null);
            }}
            className={`px-5 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'books'
                ? 'bg-[#D4AF37] text-[#121212] shadow-lg'
                : 'bg-[#18181B] text-zinc-300 hover:bg-[#27272A] border border-white/10'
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
                ? 'bg-[#D4AF37] text-[#121212] shadow-lg'
                : 'bg-[#18181B] text-zinc-300 hover:bg-[#27272A] border border-white/10'
            }`}
          >
            <FileText className="w-4 h-4" />
            Articles ({articles.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('comments');
              setStatusMessage(null);
            }}
            className={`px-5 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'comments'
                ? 'bg-[#D4AF37] text-[#121212] shadow-lg'
                : 'bg-[#18181B] text-zinc-300 hover:bg-[#27272A] border border-white/10'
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
                ? 'bg-[#D4AF37] text-[#121212] shadow-lg'
                : 'bg-[#18181B] text-zinc-300 hover:bg-[#27272A] border border-white/10'
            }`}
          >
            <Mail className="w-4 h-4" />
            Subscribers ({uniqueSubscribers.length})
          </button>
        </div>

        {/* BOOKS MANAGER */}
        {activeTab === 'books' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Add / Edit Book Form */}
            <form
              ref={bookFormRef}
              onSubmit={handleSubmitBook}
              className="lg:col-span-5 bg-[#18181B] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl scroll-mt-24"
            >
              <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  {editingBookId ? (
                    <Pencil className="w-5 h-5 text-[#D4AF37]" />
                  ) : (
                    <Plus className="w-5 h-5 text-[#D4AF37]" />
                  )}
                  <h2 className="font-serif text-xl font-bold text-white">
                    {editingBookId ? 'Edit Book' : 'Add New Book'}
                  </h2>
                </div>
                {editingBookId && (
                  <button
                    type="button"
                    onClick={resetBookForm}
                    className="text-xs text-zinc-400 hover:text-white inline-flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded-lg cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" /> Cancel
                  </button>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-300 block">Book Title *</label>
                <input
                  type="text"
                  required
                  maxLength={200}
                  value={bookTitle}
                  onChange={(e) => setBookTitle(e.target.value)}
                  placeholder="e.g., Smart Greenhouse Economics"
                  className="w-full bg-[#121212] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-300 block">Subtitle *</label>
                  <input
                    type="text"
                    required
                    maxLength={300}
                    value={bookSubtitle}
                    onChange={(e) => setBookSubtitle(e.target.value)}
                    placeholder="Concise tagline or subtitle"
                    className="w-full bg-[#121212] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-300 block">Year *</label>
                  <input
                    type="text"
                    required
                    maxLength={20}
                    value={bookYear}
                    onChange={(e) => setBookYear(e.target.value)}
                    placeholder="2026"
                    className="w-full bg-[#121212] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-300 block">Short Card Summary *</label>
                <textarea
                  required
                  rows={3}
                  maxLength={1000}
                  value={bookDescription}
                  onChange={(e) => setBookDescription(e.target.value)}
                  placeholder="Brief overview displayed on the book card..."
                  className="w-full bg-[#121212] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-300 block">Full Book Details (Learn More Modal)</label>
                <textarea
                  rows={4}
                  maxLength={12000}
                  value={bookFullCopy}
                  onChange={(e) => setBookFullCopy(e.target.value)}
                  placeholder="Detailed copy shown when a visitor clicks Learn More..."
                  className="w-full bg-[#121212] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-300 block">
                  Key Takeaways / Highlights (one per line)
                </label>
                <textarea
                  rows={3}
                  value={bookHighlightsText}
                  onChange={(e) => setBookHighlightsText(e.target.value)}
                  placeholder={"Spot profitable agribusiness niches\nBuild repeatable cashflow systems"}
                  className="w-full bg-[#121212] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-300 block">Order / Selar Link</label>
                <input
                  type="url"
                  maxLength={500}
                  value={bookOrderUrl}
                  onChange={(e) => setBookOrderUrl(e.target.value)}
                  placeholder="https://selar.com/..."
                  className="w-full bg-[#121212] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-zinc-300 block">Book Cover Image</label>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="bg-[#121212] hover:bg-[#27272A] border border-[#D4AF37]/40 text-[#D4AF37] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors">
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
                    className="bg-[#121212] border border-white/15 rounded-xl px-3 py-2 text-xs text-zinc-300 focus:outline-none focus:border-[#D4AF37]"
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
                  className="w-full bg-[#121212] border border-white/15 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                />
                {bookCoverImage && (
                  <div className="h-36 rounded-xl overflow-hidden border border-white/10 bg-[#121212]">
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
                  className="flex-1 bg-[#D4AF37] hover:bg-[#C5A059] disabled:opacity-60 text-[#121212] font-bold py-3.5 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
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
                    className="bg-white/10 hover:bg-white/20 text-white font-semibold px-4 py-3.5 rounded-xl text-sm transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            {/* Existing Books List */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl font-bold text-white">Published Books</h2>
                {loading && <span className="text-xs text-zinc-400">Syncing...</span>}
              </div>

              {books.length === 0 ? (
                <div className="bg-[#18181B] border border-white/10 rounded-3xl p-10 text-center text-zinc-400 text-sm">
                  No books are currently published. Use the form to add your first book.
                </div>
              ) : (
                <div className="space-y-4">
                  {books.map((book) => (
                    <div
                      key={book.id}
                      className={`bg-[#18181B] border rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between shadow-xl transition-colors ${
                        editingBookId === book.id ? 'border-[#D4AF37]' : 'border-white/10'
                      }`}
                    >
                      <div className="flex items-start gap-4 min-w-0 flex-1">
                        <img
                          src={book.coverImage}
                          alt={book.title}
                          referrerPolicy="no-referrer"
                          className="w-20 h-24 rounded-xl object-cover shrink-0 border border-white/10 bg-[#121212]"
                        />
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[11px] font-bold bg-[#121212] text-[#D4AF37] px-2.5 py-0.5 rounded-md border border-[#D4AF37]/30">
                              {book.year}
                            </span>
                            {book.orderUrl && (
                              <a
                                href={book.orderUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[11px] text-zinc-400 hover:text-[#D4AF37] inline-flex items-center gap-1"
                              >
                                Order Link <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                          <h3 className="font-serif text-lg font-bold text-white">{book.title}</h3>
                          <p className="text-xs text-[#D4AF37] font-medium line-clamp-1">{book.subtitle}</p>
                          <p className="text-xs text-zinc-400 line-clamp-2">{book.description}</p>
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
                              className="bg-white/10 hover:bg-white/20 text-zinc-200 text-xs font-semibold px-3 py-2 rounded-xl transition-colors cursor-pointer"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => startEditBook(book)}
                              className="bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#D4AF37] border border-[#D4AF37]/30 text-xs font-semibold px-3.5 py-2 rounded-xl inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" /> Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteBookId(book.id)}
                              className="bg-red-950/50 hover:bg-red-900/70 text-red-300 border border-red-500/30 text-xs font-semibold px-3.5 py-2 rounded-xl inline-flex items-center gap-1.5 transition-colors cursor-pointer"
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
              className="lg:col-span-5 bg-[#18181B] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl scroll-mt-24"
            >
              <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  {editingArticleId ? (
                    <Pencil className="w-5 h-5 text-[#D4AF37]" />
                  ) : (
                    <Plus className="w-5 h-5 text-[#D4AF37]" />
                  )}
                  <h2 className="font-serif text-xl font-bold text-white">
                    {editingArticleId ? 'Edit Article' : 'Add New Article'}
                  </h2>
                </div>
                {editingArticleId && (
                  <button
                    type="button"
                    onClick={resetArticleForm}
                    className="text-xs text-zinc-400 hover:text-white inline-flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded-lg cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" /> Cancel
                  </button>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-300 block">Article Title *</label>
                <input
                  type="text"
                  required
                  maxLength={250}
                  value={articleTitle}
                  onChange={(e) => setArticleTitle(e.target.value)}
                  placeholder="e.g., Maximizing Bell Pepper Yields in Soilless Substrates"
                  className="w-full bg-[#121212] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-300 block">Category *</label>
                  <select
                    value={articleCategory}
                    onChange={(e) => setArticleCategory(e.target.value as Article['category'])}
                    className="w-full bg-[#121212] border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  >
                    {ARTICLE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-300 block">Author *</label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={articleAuthor}
                    onChange={(e) => setArticleAuthor(e.target.value)}
                    className="w-full bg-[#121212] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-300 block">Publication Date *</label>
                  <input
                    type="text"
                    required
                    maxLength={60}
                    value={articleDate}
                    onChange={(e) => setArticleDate(e.target.value)}
                    className="w-full bg-[#121212] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-300 block">Read Time *</label>
                  <input
                    type="text"
                    required
                    maxLength={40}
                    value={articleReadTime}
                    onChange={(e) => setArticleReadTime(e.target.value)}
                    placeholder="5 min read"
                    className="w-full bg-[#121212] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-300 block">Short Excerpt *</label>
                <textarea
                  required
                  rows={2}
                  maxLength={1000}
                  value={articleExcerpt}
                  onChange={(e) => setArticleExcerpt(e.target.value)}
                  placeholder="Short teaser summary displayed on article cards..."
                  className="w-full bg-[#121212] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-300 block">Full Article Content *</label>
                <textarea
                  required
                  rows={7}
                  maxLength={30000}
                  value={articleContent}
                  onChange={(e) => setArticleContent(e.target.value)}
                  placeholder="Write your full article here..."
                  className="w-full bg-[#121212] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-zinc-300 block">Article Header Image</label>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="bg-[#121212] hover:bg-[#27272A] border border-[#D4AF37]/40 text-[#D4AF37] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors">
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
                  className="w-full bg-[#121212] border border-white/15 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                />
                {articleImage && (
                  <div className="h-36 rounded-xl overflow-hidden border border-white/10 bg-[#121212]">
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
                  className="flex-1 bg-[#D4AF37] hover:bg-[#C5A059] disabled:opacity-60 text-[#121212] font-bold py-3.5 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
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
                    className="bg-white/10 hover:bg-white/20 text-white font-semibold px-4 py-3.5 rounded-xl text-sm transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            {/* Existing Articles List */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl font-bold text-white">Published Articles</h2>
                {loading && <span className="text-xs text-zinc-400">Syncing...</span>}
              </div>

              {articles.length === 0 ? (
                <div className="bg-[#18181B] border border-white/10 rounded-3xl p-10 text-center text-zinc-400 text-sm">
                  No articles are currently published. Use the form to add your first article.
                </div>
              ) : (
                <div className="space-y-4">
                  {articles.map((article) => (
                    <div
                      key={article.id}
                      className={`bg-[#18181B] border rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between shadow-xl transition-colors ${
                        editingArticleId === article.id ? 'border-[#D4AF37]' : 'border-white/10'
                      }`}
                    >
                      <div className="flex items-start gap-4 min-w-0 flex-1">
                        <img
                          src={article.image}
                          alt={article.title}
                          referrerPolicy="no-referrer"
                          className="w-24 h-20 rounded-xl object-cover shrink-0 border border-white/10 bg-[#121212]"
                        />
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-[11px] text-zinc-400">
                            <span className="bg-[#D4AF37] text-[#121212] font-bold px-2.5 py-0.5 rounded-full">
                              {article.category}
                            </span>
                            <span>{article.date}</span>
                            <span>•</span>
                            <span>{article.readTime}</span>
                          </div>
                          <h3 className="font-serif text-lg font-bold text-white">{article.title}</h3>
                          <p className="text-xs text-zinc-400 line-clamp-2">{article.excerpt}</p>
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
                              className="bg-white/10 hover:bg-white/20 text-zinc-200 text-xs font-semibold px-3 py-2 rounded-xl transition-colors cursor-pointer"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => startEditArticle(article)}
                              className="bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#D4AF37] border border-[#D4AF37]/30 text-xs font-semibold px-3.5 py-2 rounded-xl inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" /> Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteArticleId(article.id)}
                              className="bg-red-950/50 hover:bg-red-900/70 text-red-300 border border-red-500/30 text-xs font-semibold px-3.5 py-2 rounded-xl inline-flex items-center gap-1.5 transition-colors cursor-pointer"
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
              <h2 className="font-serif text-xl font-bold text-white">Reader Comments</h2>
              {loading && <span className="text-xs text-zinc-400">Syncing...</span>}
            </div>

            {comments.length === 0 ? (
              <div className="bg-[#18181B] border border-white/10 rounded-3xl p-10 text-center text-zinc-400 text-sm">
                No comments have been posted yet.
              </div>
            ) : (
              <div className="space-y-4">
                {comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="bg-[#18181B] border border-white/10 rounded-2xl p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between shadow-xl"
                  >
                    <div className="space-y-1.5 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-zinc-400">
                        <span className="bg-[#121212] text-[#D4AF37] font-bold px-2.5 py-0.5 rounded-md border border-[#D4AF37]/30 uppercase">
                          {comment.targetType}
                        </span>
                        <span className="text-zinc-300 font-medium truncate">
                          On: {getCommentTargetTitle(comment.targetType, comment.targetId)}
                        </span>
                        <span>•</span>
                        <span>{formatCommentDate(comment.createdAtMs)}</span>
                      </div>
                      <p className="text-xs font-bold text-white">{comment.authorName}</p>
                      <p className="text-sm text-zinc-300 leading-relaxed whitespace-pre-line">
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
                            className="bg-white/10 hover:bg-white/20 text-zinc-200 text-xs font-semibold px-3 py-2 rounded-xl transition-colors cursor-pointer"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteCommentId(comment.id)}
                          className="bg-red-950/50 hover:bg-red-900/70 text-red-300 border border-red-500/30 text-xs font-semibold px-3.5 py-2 rounded-xl inline-flex items-center gap-1.5 transition-colors cursor-pointer"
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
                <h2 className="font-serif text-xl font-bold text-white">
                  Newsletter Subscribers ({uniqueSubscribers.length})
                </h2>
                <p className="text-xs text-zinc-400">
                  Emails saved from the footer newsletter signup form. Duplicate emails are automatically merged when viewing and exporting.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleRefreshSubscribers}
                  disabled={subscribersLoading}
                  className="bg-[#18181B] hover:bg-[#27272A] disabled:opacity-60 text-zinc-200 border border-white/15 px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${subscribersLoading ? 'animate-spin' : ''}`} />
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={handleDownloadSubscribersCsv}
                  disabled={uniqueSubscribers.length === 0 || subscribersLoading}
                  className="bg-[#D4AF37] hover:bg-[#C5A059] disabled:opacity-50 text-[#121212] px-5 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-colors shadow-lg cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Download CSV
                </button>
              </div>
            </div>

            {subscribersLoading && uniqueSubscribers.length === 0 ? (
              <div className="bg-[#18181B] border border-white/10 rounded-3xl p-10 flex items-center justify-center gap-2.5 text-zinc-300 text-sm">
                <Loader2 className="w-4 h-4 animate-spin text-[#D4AF37]" />
                <span>Loading newsletter subscribers...</span>
              </div>
            ) : uniqueSubscribers.length === 0 ? (
              <div className="bg-[#18181B] border border-white/10 rounded-3xl p-10 text-center text-zinc-400 text-sm">
                No newsletter subscribers yet. New signups from the footer form will appear here automatically.
              </div>
            ) : (
              <div className="bg-[#18181B] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#141417] border-b border-white/10 text-[11px] uppercase tracking-wider text-zinc-400">
                      <tr>
                        <th className="px-6 py-4 font-semibold">Email Address</th>
                        <th className="px-6 py-4 font-semibold">Subscribed</th>
                        <th className="px-6 py-4 font-semibold">Source</th>
                        <th className="px-6 py-4 font-semibold text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {uniqueSubscribers.map((sub) => (
                        <tr key={sub.id} className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-6 py-4 font-medium text-white break-all">{sub.email}</td>
                          <td className="px-6 py-4 text-xs text-zinc-300 whitespace-nowrap">
                            {formatCommentDate(sub.createdAtMs)}
                          </td>
                          <td className="px-6 py-4">
                            <span className="bg-[#121212] text-[#D4AF37] text-[11px] font-bold px-2.5 py-0.5 rounded-md border border-[#D4AF37]/30 uppercase">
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
                                  className="bg-white/10 hover:bg-white/20 text-zinc-200 text-xs font-semibold px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteSubscriberId(sub.id)}
                                className="bg-red-950/50 hover:bg-red-900/70 text-red-300 border border-red-500/30 text-xs font-semibold px-3 py-1.5 rounded-xl inline-flex items-center gap-1.5 transition-colors cursor-pointer"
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
      </div>
    </div>
  );
}
