import { useState, useEffect } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { Search, ArrowRight, X, Calendar, Clock, CheckCircle2, ExternalLink, MessageSquare, Pencil } from 'lucide-react';
import { Article, Book } from '../data/content';
import { useContent } from '../context/ContentContext';
import CommentsSection from '../components/CommentsSection';

export default function Insights() {
  const { books, articles, comments, isAdmin } = useContent();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [activeBook, setActiveBook] = useState<Book | null>(null);

  const selectedBookId = searchParams.get('book');
  const selectedArticleId = searchParams.get('article');

  useEffect(() => {
    if (selectedBookId) {
      const matchedBook = books.find((b) => b.id === selectedBookId);
      if (matchedBook) {
        setActiveBook(matchedBook);
      }
    }
    if (selectedArticleId) {
      const matchedArticle = articles.find((a) => a.id === selectedArticleId);
      if (matchedArticle) {
        setActiveArticle(matchedArticle);
      }
    }
    if (location.hash === '#books' || selectedBookId) {
      document.getElementById('books')?.scrollIntoView({ behavior: 'smooth' });
    } else if (location.hash === '#articles' || selectedArticleId) {
      document.getElementById('articles')?.scrollIntoView({ behavior: 'smooth' });
    } else if (location.hash === '#media') {
      document.getElementById('media')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location.hash, selectedBookId, selectedArticleId, books, articles]);

  const handleCloseBookModal = () => {
    setActiveBook(null);
    if (searchParams.has('book')) {
      const next = new URLSearchParams(searchParams);
      next.delete('book');
      setSearchParams(next, { replace: true });
    }
  };

  const handleCloseArticleModal = () => {
    setActiveArticle(null);
    if (searchParams.has('article')) {
      const next = new URLSearchParams(searchParams);
      next.delete('article');
      setSearchParams(next, { replace: true });
    }
  };

  const categories = ['All', 'Agronomy', 'Agribusiness', 'Purpose & Leadership', 'Women Empowerment'];

  const filteredArticles = articles.filter(art => {
    const matchesSearch = art.title.toLowerCase().includes(searchTerm.toLowerCase()) || art.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'All' || art.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const getCommentCount = (targetType: 'article' | 'book', targetId: string) =>
    comments.filter((c) => c.targetType === targetType && c.targetId === targetId).length;

  return (
    <div className="space-y-24 pb-20 bg-[#121212] text-zinc-100">
      
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#18181B] to-[#121212] py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="bg-[#18181B] text-[#D4AF37] text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider inline-block border border-[#D4AF37]/30">
              Knowledge Hub & Publications
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight">
              Insights, Articles & Published Books
            </h1>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
              Explore authoritative articles on greenhouse technology, agricultural monetization, purpose, and {books.length} published {books.length === 1 ? 'book' : 'books'}.
            </p>
          </div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-[#18181B] p-6 rounded-2xl shadow-2xl border border-white/10">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search articles and resources..."
              className="w-full bg-[#121212] text-white pl-11 pr-4 py-2.5 rounded-xl text-xs sm:text-sm border border-white/20 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#D4AF37] text-[#121212] border border-[#D4AF37]'
                    : 'bg-[#121212] text-zinc-300 hover:bg-[#27272A] border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section id="articles" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="space-y-8">
          <div className="border-b border-white/10 pb-4">
            <h2 className="font-serif text-2xl font-bold text-white">Articles & Blog</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredArticles.map((article) => {
              const articleCommentCount = getCommentCount('article', article.id);
              return (
              <div 
                key={article.id} 
                onClick={() => setActiveArticle(article)}
                className="bg-[#18181B] rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex flex-col group cursor-pointer hover:border-[#D4AF37]/50 transition-all"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={article.image} 
                    alt={article.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#D4AF37] text-[#121212] text-xs font-bold px-3 py-1 rounded-full">
                      {article.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {article.date}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {article.readTime}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-[#D4AF37]/90"><MessageSquare className="w-3.5 h-3.5" /> {articleCommentCount}</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-xs text-zinc-400 line-clamp-2">{article.excerpt}</p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="text-xs font-semibold text-zinc-300">By {article.author}</span>
                    <span className="text-xs font-bold text-[#D4AF37] flex items-center gap-1">
                      Read Article <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Published Books */}
      <section id="books" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="space-y-8">
          <div className="border-b border-white/10 pb-4">
            <h2 className="font-serif text-2xl font-bold text-white">Published Books & Publications ({books.length})</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {books.map((book) => (
              <div key={book.id} className="bg-[#18181B] rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex flex-col justify-between group hover:border-[#D4AF37]/40 transition-all">
                <div 
                  onClick={() => setActiveBook(book)}
                  className={`relative h-60 overflow-hidden cursor-pointer ${book.coverFit === 'contain' ? 'bg-white p-3 flex items-center justify-center' : ''}`}
                >
                  <img 
                    src={book.coverImage} 
                    alt={book.title} 
                    referrerPolicy="no-referrer"
                    className={`w-full h-full ${book.coverFit === 'contain' ? 'object-contain object-center' : 'object-cover opacity-90'} group-hover:scale-105 transition-transform duration-500`}
                  />
                  <div className="absolute top-3 right-3 bg-[#121212] text-[#D4AF37] text-xs font-bold px-2.5 py-1 rounded-md border border-[#D4AF37]/30">
                    {book.year}
                  </div>
                </div>
                <div className="p-6 space-y-3 flex-grow flex flex-col justify-between">
                  <div className="space-y-1">
                    <h3 
                      onClick={() => setActiveBook(book)}
                      className="font-serif text-lg font-bold text-white cursor-pointer hover:text-[#D4AF37] transition-colors"
                    >
                      {book.title}
                    </h3>
                    <p className="text-xs text-[#D4AF37] font-medium">{book.subtitle}</p>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">{book.description}</p>
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                    {book.orderUrl ? (
                      <a 
                        href={book.orderUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-[#D4AF37] hover:underline inline-flex items-center gap-1"
                      >
                        Order Book Copy <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <Link to="/work-with-peace" className="text-xs font-semibold text-[#D4AF37] hover:underline inline-flex items-center gap-1">
                        Order Book Copy <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() => setActiveBook(book)}
                      className="text-xs font-medium text-zinc-300 hover:text-white transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>Details</span>
                      <span className="text-[#D4AF37]/90 inline-flex items-center gap-0.5 text-[11px]">
                        <MessageSquare className="w-3 h-3" /> {getCommentCount('book', book.id)}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Media & Brand Collaborations CTA */}
      <section id="media" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="bg-[#18181B] text-white rounded-3xl p-10 sm:p-12 text-center space-y-6 shadow-2xl border border-[#D4AF37]/30">
          <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-widest block">
            Press, Podcasts &amp; Campaigns
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            Media &amp; Brand Collaborations
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 max-w-2xl mx-auto leading-relaxed">
            Looking to feature Peace in an interview, podcast, or editorial piece, or partner on a mission-aligned campaign? Share your idea to explore press features, thought leadership, and brand collaborations.
          </p>
          <div className="pt-2">
            <Link
              to="/work-with-peace?pathway=Media+%26+Brand+Collaborations#enquiry-form"
              className="bg-[#D4AF37] hover:bg-[#C5A059] text-[#121212] px-8 py-3.5 rounded-xl text-sm font-bold shadow-xl transition-all inline-flex items-center gap-2"
            >
              Media &amp; Brand Collaboration <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-[#18181B] text-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-white/25 relative">
            
            <button 
              onClick={handleCloseArticleModal}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-10"
              aria-label="Close article"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative h-72">
              <img 
                src={activeArticle.image} 
                alt={activeArticle.title} 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#18181B] via-transparent to-transparent flex items-end p-6">
                <div>
                  <span className="bg-[#D4AF37] text-[#121212] text-xs font-bold px-3 py-1 rounded-full uppercase">
                    {activeArticle.category}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-2">
                    {activeArticle.title}
                  </h2>
                  <p className="text-xs text-zinc-300 mt-1">By {activeArticle.author} • {activeArticle.date} • {activeArticle.readTime}</p>
                </div>
              </div>
            </div>

            <div className="p-8 space-y-6">
              <div className="prose max-w-none text-sm text-zinc-300 leading-relaxed whitespace-pre-line">
                {activeArticle.content}
              </div>

              <CommentsSection targetType="article" targetId={activeArticle.id} />

              <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div>
                  {isAdmin && (
                    <Link
                      to={`/admin?editArticle=${activeArticle.id}`}
                      onClick={handleCloseArticleModal}
                      className="bg-white/10 hover:bg-white/20 text-[#D4AF37] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Pencil className="w-4 h-4" /> Edit Article
                    </Link>
                  )}
                </div>
                <button 
                  onClick={handleCloseArticleModal}
                  className="bg-[#D4AF37] text-[#121212] px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-[#C5A059] transition-colors"
                >
                  Close Article
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Book Details Modal */}
      {activeBook && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-[#18181B] text-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-white/25 relative flex flex-col md:flex-row">
            <button 
              onClick={handleCloseBookModal}
              className="absolute top-4 right-4 p-2 rounded-full bg-black/50 hover:bg-black/75 text-white transition-colors z-20"
              aria-label="Close book details"
            >
              <X className="w-5 h-5" />
            </button>

            <div className={`w-full md:w-5/12 shrink-0 h-52 sm:h-64 md:h-auto relative overflow-hidden ${activeBook.coverFit === 'contain' ? 'bg-white p-6 flex items-center justify-center' : 'bg-[#121212] md:flex md:items-center md:justify-center'}`}>
              <img 
                src={activeBook.coverImage} 
                alt={activeBook.title} 
                referrerPolicy="no-referrer"
                className={`w-full h-full md:hidden ${activeBook.coverFit === 'contain' ? 'object-contain object-center max-h-80' : 'object-cover object-center'}`}
              />
              {activeBook.modalCoverImage ? (
                <img 
                  src={activeBook.modalCoverImage} 
                  alt={activeBook.title} 
                  referrerPolicy="no-referrer"
                  className="hidden md:block w-full h-full object-cover object-center"
                />
              ) : activeBook.coverFit === 'contain' ? (
                <img 
                  src={activeBook.coverImage} 
                  alt={activeBook.title} 
                  referrerPolicy="no-referrer"
                  className="hidden md:block w-full h-full object-contain object-center max-h-80"
                />
              ) : (
                <>
                  <img 
                    src={activeBook.coverImage} 
                    alt="" 
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="hidden md:block absolute inset-0 w-full h-full object-cover object-center blur-2xl scale-110 opacity-50"
                  />
                  <img 
                    src={activeBook.coverImage} 
                    alt={activeBook.title} 
                    referrerPolicy="no-referrer"
                    className="hidden md:block relative z-[1] w-full h-full object-contain object-center p-3"
                  />
                </>
              )}
            </div>

            <div className="w-full md:w-7/12 flex-1 overflow-y-auto p-6 sm:p-8 space-y-5">
              <div className="space-y-1.5 pr-8">
                <span className="inline-block bg-[#121212] text-[#D4AF37] text-xs font-bold px-3 py-1 rounded-md border border-[#D4AF37]/30">
                  {activeBook.year} Edition
                </span>
                <h2 className="font-serif text-2xl font-bold text-white pt-1">{activeBook.title}</h2>
                <p className="text-xs sm:text-sm text-[#D4AF37] font-medium">{activeBook.subtitle}</p>
              </div>

              <div className="text-xs sm:text-sm text-zinc-300 leading-relaxed whitespace-pre-line">
                {activeBook.fullCopy || activeBook.description}
              </div>

              {activeBook.highlights.length > 0 && (
                <div className="space-y-2.5 pt-2 border-t border-white/10">
                  <h4 className="font-serif text-sm font-bold text-[#D4AF37] uppercase tracking-wider">
                    Inside, You Will Learn How To
                  </h4>
                  <ul className="space-y-2">
                    {activeBook.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10">
                <div className="flex flex-wrap items-center gap-2.5">
                  {activeBook.orderUrl ? (
                    <a 
                      href={activeBook.orderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#D4AF37] hover:bg-[#C5A059] text-[#121212] px-6 py-3 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow-xl transition-colors"
                    >
                      Order Book Copy <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : (
                    <Link 
                      to="/work-with-peace"
                      onClick={handleCloseBookModal}
                      className="bg-[#D4AF37] hover:bg-[#C5A059] text-[#121212] px-6 py-3 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow-xl transition-colors"
                    >
                      Order Book Copy <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                  {isAdmin && (
                    <Link
                      to={`/admin?editBook=${activeBook.id}`}
                      onClick={handleCloseBookModal}
                      className="bg-white/10 hover:bg-white/20 text-[#D4AF37] px-4 py-3 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Pencil className="w-3.5 h-3.5" /> Edit Book
                    </Link>
                  )}
                </div>
                <button 
                  onClick={handleCloseBookModal}
                  className="bg-white/10 hover:bg-white/20 text-white px-5 py-3 rounded-xl text-xs font-semibold transition-colors"
                >
                  Close
                </button>
              </div>

              <CommentsSection targetType="book" targetId={activeBook.id} />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
