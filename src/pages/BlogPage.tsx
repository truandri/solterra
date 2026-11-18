import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  Search,
  X,
  Calendar,
  Clock,
  ArrowRight
} from 'lucide-react';
import { ARTICLES } from '../data/articles';
import { useCart } from '../context/CartContext';
import { Article } from '../types';
import { PageCTA } from '../components/PageCTA';

interface BlogPageProps {
  setCurrentTab: (tab: string) => void;
  setSelectedCategory: (cat: string) => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ setCurrentTab, setSelectedCategory }) => {
  const { setSelectedArticle } = useCart();

  const handleOpenArticle = (article: Article) => {
    if (article.dedicatedPageTab) {
      setCurrentTab(article.dedicatedPageTab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setSelectedArticle(article);
  };

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'All',
    'Sustainable Choices',
    'Sun Protection',
    'Travel Inspiration',
    'Gear Care & Longevity',
    'Brand Spotlight',
    'Outdoor Skills'
  ];

  const filteredArticles = useMemo(() => {
    return ARTICLES.filter((article) => {
      if (activeCategory !== 'All' && article.category !== activeCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesTitle = article.title.toLowerCase().includes(q);
        const matchesExcerpt = article.excerpt.toLowerCase().includes(q);
        const matchesTags = article.tags.some((t) => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesExcerpt && !matchesTags) return false;
      }
      return true;
    });
  }, [activeCategory, searchQuery]);

  const featuredArticle =
    ARTICLES.find((a) => a.dedicatedPageTab === 'hiking-guide') || ARTICLES[0];

  return (
    <div className="space-y-16 pb-20">
      {/* Clean Hero Header */}
      <section className="bg-[#F4EFEA] pt-14 pb-16 border-b border-[#023047]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#219ebc]">
            <BookOpen className="w-4 h-4" />
            <span>The Solterra Journal</span>
          </span>

          <h1 className="text-3xl sm:text-5xl font-black text-[#023047] font-['Outfit'] leading-tight">
            Trail Guides, Sun Science &amp; Responsible Gear
          </h1>

          <p className="text-sm sm:text-base text-[#023047]/75 leading-relaxed max-w-2xl mx-auto">
            Practical guides to UV400 eye protection, low-impact packing, gear repair, and ethical outdoor brands.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => {
                setCurrentTab('hiking-guide');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3 rounded-xl bg-[#023047] hover:bg-[#219ebc] text-white font-bold text-xs sm:text-sm transition-colors inline-flex items-center gap-2"
            >
              <span>Read Hiking &amp; UV400 Guide</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setCurrentTab('products');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3 rounded-xl bg-white hover:bg-[#FAF8F5] text-[#023047] border border-[#023047]/20 font-bold text-xs sm:text-sm transition-colors"
            >
              Shop Sustainable Gear
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Featured Guide Card */}
        {featuredArticle && activeCategory === 'All' && !searchQuery && (
          <div className="bg-white rounded-3xl border border-[#023047]/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div
              onClick={() => handleOpenArticle(featuredArticle)}
              className="lg:col-span-7 aspect-[16/10] lg:aspect-auto overflow-hidden bg-[#F4EFEA] cursor-pointer"
            >
              <img
                src={featuredArticle.coverImage}
                alt={featuredArticle.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#219ebc]">
                  <span>Featured Guide</span>
                  <span className="text-[#023047]/30">•</span>
                  <span className="text-[#023047]/60 font-medium normal-case">{featuredArticle.readTime}</span>
                </div>

                <h2
                  onClick={() => handleOpenArticle(featuredArticle)}
                  className="text-2xl sm:text-3xl font-black text-[#023047] font-['Outfit'] hover:text-[#219ebc] transition-colors leading-tight cursor-pointer"
                >
                  {featuredArticle.title}
                </h2>

                <p className="text-sm text-[#023047]/75 leading-relaxed line-clamp-3">
                  {featuredArticle.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-[#023047]/10 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => handleOpenArticle(featuredArticle)}
                  className="px-5 py-2.5 rounded-xl bg-[#023047] hover:bg-[#219ebc] text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Read Full Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => {
                    setSelectedCategory('eyewear');
                    setCurrentTab('products');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#FAF8F5] hover:bg-[#F4EFEA] text-[#023047] border border-[#023047]/15 text-xs font-bold transition-colors"
                >
                  Shop UV400 Eyewear
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Filter and Search Controls */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 justify-between items-center">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-[#023047]/40 absolute left-3.5 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search guides, UV tips, gear care..."
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-white border border-[#023047]/15 text-xs text-[#023047] focus:outline-none focus:ring-1 focus:ring-[#219ebc]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2.5 text-[#023047]/40 hover:text-[#023047]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="text-xs text-[#023047]/65 self-start sm:self-auto">
              Showing <strong>{filteredArticles.length}</strong> articles
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'bg-[#023047] text-white'
                      : 'bg-white text-[#023047]/70 border border-[#023047]/10 hover:border-[#219ebc]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Articles Grid */}
        {filteredArticles.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-[#023047]/10 space-y-3">
            <BookOpen className="w-8 h-8 text-[#023047]/30 mx-auto" />
            <h3 className="font-bold text-base text-[#023047]">No articles match your search</h3>
            <button
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="text-xs font-bold text-[#219ebc] hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <div
                key={article.id}
                onClick={() => handleOpenArticle(article)}
                className="bg-white rounded-2xl border border-[#023047]/10 hover:border-[#219ebc]/50 overflow-hidden transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-[#F4EFEA]">
                    <img
                      src={article.coverImage}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-6 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold uppercase tracking-wider text-[#219ebc]">
                        {article.category}
                      </span>
                      <span className="flex items-center gap-1 text-[#023047]/50">
                        <Clock className="w-3 h-3" />
                        {article.readTime}
                      </span>
                    </div>

                    <h3 className="font-bold text-[#023047] text-lg group-hover:text-[#219ebc] transition-colors line-clamp-2 leading-snug font-['Outfit']">
                      {article.title}
                    </h3>

                    <p className="text-xs text-[#023047]/70 line-clamp-2 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-5 pt-3 border-t border-[#023047]/10 flex items-center justify-between text-xs text-[#023047]">
                  <span className="flex items-center gap-1.5 text-[#023047]/65">
                    <Calendar className="w-3 h-3" />
                    {article.date}
                  </span>
                  <span className="font-bold text-[#219ebc] inline-flex items-center gap-1">
                    Read
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Multi-CTA Band */}
      <PageCTA
        eyebrow="Apply What You Read"
        title="Equip Your Next Expedition Responsibly"
        description="Explore audited UV400 eyewear, learn about our material standards, or message our outdoor specialists."
        currentPage="blog"
        setCurrentTab={setCurrentTab}
        setSelectedCategory={setSelectedCategory}
        actions={[
          { label: 'Shop Eco Eyewear', tab: 'products', category: 'eyewear', variant: 'primary' },
          { label: 'Our Sustainability', tab: 'sustainability', variant: 'secondary' },
          { label: 'Contact Us', tab: 'contact', variant: 'outline' }
        ]}
      />
    </div>
  );
};
