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
    <div className="space-y-24 pb-20 bg-[#F8F7F0] text-[#252A25]">
      
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#EEF1E8] to-[#F8F7F0] py-16 border-b border-[#1B3527]/10 text-[#1B3527]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7A5E25] block">
              Knowledge Hub & Publications
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#1B3527] tracking-tight">
              Insights, Articles & Published Books
            </h1>
            <p className="text-base sm:text-lg text-[#4A554C] leading-relaxed">
              Explore authoritative articles on greenhouse technology, agricultural monetization, purpose, and {books.length} published {books.length === 1 ? 'book' : 'books'}.
            </p>
          </div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-6 rounded-2xl shadow-xl border border-[#1B3527]/10">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B756B]" />
            <input 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search articles and resources..."
              className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-[#6B756B] pl-11 pr-4 py-2.5 rounded-xl text-xs sm:text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#1B3527]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#1B3527] text-[#F8F7F0] border border-[#1B3527] font-bold shadow-sm'
                    : 'bg-[#F8F7F0] text-[#252A25] hover:bg-[#EEF1E8] border border-[#1B3527]/12'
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
          <div className="border-b border-[#1B3527]/10 pb-4">
            <h2 className="font-serif text-2xl font-bold text-[#1B3527]">Articles & Blog</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredArticles.map((article) => {
              const articleCommentCount = getCommentCount('article', article.id);
              return (
              <div 
                key={article.id} 
                onClick={() => setActiveArticle(article)}
                className="bg-white rounded-2xl overflow-hidden shadow-xl border border-[#1B3527]/10 flex flex-col group cursor-pointer hover:border-[#B69A5A]/60 hover:shadow-2xl transition-all"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={article.image} 
                    alt={article.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#B69A5A] text-[#1B3527] text-xs font-bold px-3 py-1 rounded-full shadow">
                      {article.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500">
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {article.date}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {article.readTime}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-[#7A5E25] font-medium"><MessageSquare className="w-3.5 h-3.5" /> {articleCommentCount}</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#1B3527] group-hover:text-[#7A5E25] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-xs text-[#4A554C] line-clamp-2 text-justify">{article.excerpt}</p>
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-xs font-semibold text-zinc-700">By {article.author}</span>
                    <span className="text-xs font-bold text-[#7A5E25] flex items-center gap-1">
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
          <div className="border-b border-[#1B3527]/10 pb-4">
            <h2 className="font-serif text-2xl font-bold text-[#1B3527]">Published Books & Publications ({books.length})</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {books.map((book) => (
              <div key={book.id} className="bg-white rounded-2xl overflow-hidden shadow-xl border border-[#1B3527]/10 flex flex-col justify-between group hover:border-[#B69A5A]/60 hover:shadow-2xl transition-all">
                <div 
                  onClick={() => setActiveBook(book)}
                  className={`relative h-60 overflow-hidden cursor-pointer ${book.coverFit === 'contain' ? 'bg-[#F8F7F0] p-3 flex items-center justify-center' : ''}`}
                >
                  <img 
                    src={book.coverImage} 
                    alt={book.title} 
                    referrerPolicy="no-referrer"
                    className={`w-full h-full ${book.coverFit === 'contain' ? 'object-contain object-center' : 'object-cover'} group-hover:scale-105 transition-transform duration-500`}
                  />
                  <div className="absolute top-3 right-3 bg-[#1B3527] text-[#B69A5A] text-xs font-bold px-2.5 py-1 rounded-md border border-[#B69A5A]/40">
                    {book.year}
                  </div>
                </div>
                <div className="p-6 space-y-3 flex-grow flex flex-col justify-between">
                  <div className="space-y-1">
                    <h3 
                      onClick={() => setActiveBook(book)}
                      className="font-serif text-lg font-bold text-[#1B3527] cursor-pointer hover:text-[#7A5E25] transition-colors"
                    >
                      {book.title}
                    </h3>
                    <p className="text-xs text-[#7A5E25] font-semibold">{book.subtitle}</p>
                  </div>
                  <p className="text-xs text-[#4A554C] leading-relaxed text-justify">{book.description}</p>
                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                    {book.orderUrl ? (
                      <a 
                        href={book.orderUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-[#7A5E25] hover:underline inline-flex items-center gap-1"
                      >
                        Order Book Copy <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <Link to="/work-with-peace" className="text-xs font-semibold text-[#7A5E25] hover:underline inline-flex items-center gap-1">
                        Order Book Copy <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() => setActiveBook(book)}
                      className="text-xs font-medium text-zinc-700 hover:text-[#1B3527] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Details</span>
                      <span className="text-[#7A5E25] inline-flex items-center gap-0.5 text-[11px]">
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
        <div className="bg-[#EEF1E8] text-[#1B3527] rounded-3xl p-10 sm:p-12 text-center space-y-6 shadow-xl border border-[#1B3527]/12">
          <span className="text-[#7A5E25] text-xs font-semibold uppercase tracking-widest block">
            Press, Podcasts &amp; Campaigns
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1B3527]">
            Media &amp; Brand Collaborations
          </h2>
          <p className="text-sm sm:text-base text-[#4A554C] max-w-2xl mx-auto leading-relaxed">
            Looking to feature Peace in an interview, podcast, or editorial piece, or partner on a mission-aligned campaign? Share your idea to explore press features, thought leadership, and brand collaborations.
          </p>
          <div className="pt-2">
            <Link
              to="/work-with-peace?pathway=Media+%26+Brand+Collaborations#enquiry-form"
              className="bg-[#1B3527] hover:bg-[#244634] text-[#F8F7F0] px-8 py-3.5 rounded-xl text-sm font-bold shadow-xl transition-all inline-flex items-center gap-2"
            >
              Media &amp; Brand Collaboration <ArrowRight className="w-4 h-4 text-[#B69A5A]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 bg-[#1B3527]/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-white text-[#252A25] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#B69A5A]/40 relative">
            
            <button 
              onClick={handleCloseArticleModal}
              className="absolute top-6 right-6 p-2 rounded-full bg-[#1B3527]/75 hover:bg-[#1B3527] text-white transition-colors z-10 cursor-pointer"
              aria-label="Close article"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative h-72">
              <img 
                src={activeArticle.image} 
                alt={activeArticle.title} 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B3527] via-[#1B3527]/40 to-transparent flex items-end p-6">
                <div>
                  <span className="bg-[#B69A5A] text-[#1B3527] text-xs font-bold px-3 py-1 rounded-full uppercase">
                    {activeArticle.category}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-2">
                    {activeArticle.title}
                  </h2>
                  <p className="text-xs text-[#F8F7F0]/85 mt-1">By {activeArticle.author} • {activeArticle.date} • {activeArticle.readTime}</p>
                </div>
              </div>
            </div>

            <div className="p-8 space-y-6">
              <div className="prose max-w-none text-sm text-[#252A25] leading-relaxed whitespace-pre-line text-justify">
                {activeArticle.content}
              </div>

              <CommentsSection targetType="article" targetId={activeArticle.id} />

              <div className="pt-6 border-t border-[#1B3527]/10 flex flex-wrap items-center justify-between gap-3">
                <div>
                  {isAdmin && (
                    <Link
                      to={`/admin?editArticle=${activeArticle.id}`}
                      onClick={handleCloseArticleModal}
                      className="bg-[#EEF1E8] hover:bg-[#1B3527]/10 text-[#7A5E25] border border-[#B69A5A]/40 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Pencil className="w-4 h-4" /> Edit Article
                    </Link>
                  )}
                </div>
                <button 
                  onClick={handleCloseArticleModal}
                  className="bg-[#1B3527] text-[#F8F7F0] px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-[#244634] transition-colors cursor-pointer"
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
        <div className="fixed inset-0 z-50 bg-[#1B3527]/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white text-[#252A25] rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-[#B69A5A]/40 relative flex flex-col md:flex-row">
            <button 
              onClick={handleCloseBookModal}
              className="absolute top-4 right-4 p-2 rounded-full bg-[#F8F7F0] hover:bg-[#1B3527] text-[#1B3527] hover:text-white border border-[#1B3527]/15 transition-colors z-20 cursor-pointer"
              aria-label="Close book details"
            >
              <X className="w-5 h-5" />
            </button>

            <div className={`w-full md:w-5/12 shrink-0 h-52 sm:h-64 md:h-auto relative overflow-hidden ${activeBook.coverFit === 'contain' ? 'bg-[#EEF1E8] p-6 flex items-center justify-center' : 'bg-[#1B3527] md:flex md:items-center md:justify-center'}`}>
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
                <span className="inline-block bg-[#1B3527] text-[#B69A5A] text-xs font-bold px-3 py-1 rounded-md border border-[#B69A5A]/40">
                  {activeBook.year} Edition
                </span>
                <h2 className="font-serif text-2xl font-bold text-[#1B3527] pt-1">{activeBook.title}</h2>
                <p className="text-xs sm:text-sm text-[#7A5E25] font-semibold">{activeBook.subtitle}</p>
              </div>

              <div className="text-xs sm:text-sm text-[#252A25] leading-relaxed whitespace-pre-line text-justify">
                {activeBook.fullCopy || activeBook.description}
              </div>

              {activeBook.highlights.length > 0 && (
                <div className="space-y-2.5 pt-2 border-t border-[#1B3527]/10">
                  <h4 className="font-serif text-sm font-bold text-[#7A5E25] uppercase tracking-wider">
                    Inside, You Will Learn How To
                  </h4>
                  <ul className="space-y-2">
                    {activeBook.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-[#252A25]">
                        <CheckCircle2 className="w-4 h-4 text-[#7A5E25] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#1B3527]/10">
                <div className="flex flex-wrap items-center gap-2.5">
                  {activeBook.orderUrl ? (
                    <a 
                      href={activeBook.orderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#1B3527] hover:bg-[#244634] text-[#F8F7F0] px-6 py-3 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow-lg transition-colors"
                    >
                      Order Book Copy <ExternalLink className="w-4 h-4 text-[#B69A5A]" />
                    </a>
                  ) : (
                    <Link 
                      to="/work-with-peace"
                      onClick={handleCloseBookModal}
                      className="bg-[#1B3527] hover:bg-[#244634] text-[#F8F7F0] px-6 py-3 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow-lg transition-colors"
                    >
                      Order Book Copy <ArrowRight className="w-4 h-4 text-[#B69A5A]" />
                    </Link>
                  )}
                  {isAdmin && (
                    <Link
                      to={`/admin?editBook=${activeBook.id}`}
                      onClick={handleCloseBookModal}
                      className="bg-[#EEF1E8] hover:bg-[#1B3527]/10 text-[#7A5E25] border border-[#B69A5A]/40 px-4 py-3 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Pencil className="w-3.5 h-3.5" /> Edit Book
                    </Link>
                  )}
                </div>
                <button 
                  onClick={handleCloseBookModal}
                  className="bg-[#1B3527]/8 hover:bg-[#1B3527]/15 text-[#1B3527] px-5 py-3 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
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
