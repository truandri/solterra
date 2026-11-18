import React from 'react';
import {
  ArrowRight,
  Leaf,
  ShieldCheck,
  Sun,
  Glasses,
  Luggage,
  Tent,
  Shirt,
  CheckCircle2,
  Award
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ARTICLES } from '../data/articles';
import { ProductCard } from '../components/ProductCard';
import { PageCTA } from '../components/PageCTA';
import { useCart } from '../context/CartContext';

import heroCoastalImg from '../assets/images/hero_coastal_adventure_1794960745571.jpg';

interface HomePageProps {
  setCurrentTab: (tab: string) => void;
  setSelectedCategory: (cat: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ setCurrentTab, setSelectedCategory }) => {
  const { setSelectedArticle } = useCart();

  const bestsellers = PRODUCTS.filter((p) => p.isBestseller).slice(0, 4);
  const featuredArticles = [
    ARTICLES.find((a) => a.dedicatedPageTab === 'hiking-guide') || ARTICLES[0],
    ARTICLES[0],
    ARTICLES[1]
  ].filter((a, index, self) => a && self.findIndex((t) => t.id === a.id) === index).slice(0, 3);

  const handleCategoryClick = (categorySlug: string) => {
    setSelectedCategory(categorySlug);
    setCurrentTab('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categories = [
    {
      id: 'eyewear',
      title: 'Eco Eyewear',
      desc: 'Bio-acetate & ocean net frames with UV400 lenses.',
      icon: Glasses
    },
    {
      id: 'travel-essentials',
      title: 'Travel Essentials',
      desc: 'Upcycled sailcloth bags, titanium kits & packs.',
      icon: Luggage
    },
    {
      id: 'outdoor-gear',
      title: 'Camp & Solar',
      desc: 'Solar lanterns & durable trail hardware.',
      icon: Tent
    },
    {
      id: 'coastal-sun',
      title: 'Sun & Coastal',
      desc: 'Non-nano zinc SPF 50+ & recycled towels.',
      icon: Sun
    },
    {
      id: 'apparel',
      title: 'Apparel & Layers',
      desc: 'PFAS-free shells & organic hemp clothing.',
      icon: Shirt
    }
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Editorial Hero */}
      <section className="bg-[#F4EFEA] pt-12 sm:pt-16 pb-16 sm:pb-20 border-b border-[#023047]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Narrative */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#219ebc]">
                Sustainable Outdoor Marketplace
              </span>

              <h1 className="text-4xl sm:text-6xl font-black text-[#023047] font-['Outfit'] tracking-tight leading-[1.08]">
                Roam Freely. <br />
                <span className="text-[#219ebc]">Tread Lightly.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#023047]/75 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Solterra connects conscious explorers with ethical outdoor brands—featuring bio-acetate UV400 eyewear, upcycled travel packs, and low-impact trail essentials built to last.
              </p>

              {/* Multiple Hero CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
                <button
                  onClick={() => handleCategoryClick('all')}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#023047] hover:bg-[#219ebc] text-white font-bold text-sm transition-colors inline-flex items-center justify-center gap-2"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => {
                    setCurrentTab('sustainability');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white hover:bg-[#FAF8F5] text-[#023047] border border-[#023047]/20 font-bold text-sm transition-colors inline-flex items-center justify-center gap-2"
                >
                  <span>Our Sustainability</span>
                </button>

                <button
                  onClick={() => {
                    setCurrentTab('blog');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-sm font-bold text-[#023047] hover:text-[#219ebc] px-3 py-2 transition-colors inline-flex items-center gap-1"
                >
                  <span>Read the Blog</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Clean Trust Strip */}
              <div className="pt-6 border-t border-[#023047]/10 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-[#023047]/70 font-medium">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#219ebc]" />
                  Audited Eco Materials
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#219ebc]" />
                  Plastic-Free Packaging
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#219ebc]" />
                  1% For Australian Wildlife
                </span>
              </div>
            </div>

            {/* Right Clean Hero Visual */}
            <div className="lg:col-span-5">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-[#023047]/10 bg-[#023047] relative max-w-md mx-auto lg:max-w-none">
                <img
                  src={heroCoastalImg}
                  alt="Adventurer exploring coastal headlands with Solterra gear"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#023047]/75 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                  <span className="text-[11px] uppercase font-bold tracking-widest text-[#8ecae6]">
                    Byron Bay Coastal Trail
                  </span>
                  <p className="text-base font-bold font-['Outfit']">
                    Engineered for sun, salt, and high country.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Categories - Uniform Visual Language */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#219ebc]">
              Collections
            </span>
            <h2 className="text-3xl font-extrabold text-[#023047] font-['Outfit']">
              Gear for Low-Impact Exploration
            </h2>
          </div>
          <button
            onClick={() => handleCategoryClick('all')}
            className="self-start sm:self-auto text-xs font-bold text-[#023047] hover:text-[#219ebc] inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Browse Full Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className="group bg-white p-6 rounded-2xl border border-[#023047]/10 hover:border-[#219ebc] transition-all duration-200 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#F4EFEA] text-[#023047] flex items-center justify-center mb-4 group-hover:bg-[#023047] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-[#023047] text-base font-['Outfit']">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-[#023047]/65 mt-1 leading-relaxed">
                    {cat.desc}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#023047]/10 flex items-center justify-between text-xs font-bold text-[#219ebc]">
                  <span>Shop</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bestsellers Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-widest text-[#219ebc]">
              Trail &amp; Ocean Tested
            </span>
            <h2 className="text-3xl font-extrabold text-[#023047] font-['Outfit']">
              Featured Sustainable Gear
            </h2>
          </div>
          <button
            onClick={() => handleCategoryClick('all')}
            className="self-start sm:self-auto px-4 py-2 rounded-xl bg-white border border-[#023047]/15 hover:border-[#219ebc] text-xs font-bold text-[#023047] inline-flex items-center gap-1.5 transition-colors"
          >
            <span>View All Products ({PRODUCTS.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* The Solterra Standard (3 Clean Pillars) */}
      <section className="bg-[#023047] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#8ecae6]">
                The Solterra Standard
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit']">
                Why Explorers Choose Solterra
              </h2>
              <p className="text-sm text-white/75 leading-relaxed">
                Every brand is audited across materials, repairability, and ethical production before joining our catalog.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => {
                  setCurrentTab('sustainability');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-5 py-3 rounded-xl bg-white text-[#023047] hover:bg-[#FAF8F5] text-xs font-bold transition-colors"
              >
                Explore Sustainability
              </button>
              <button
                onClick={() => {
                  setCurrentTab('about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-bold transition-colors"
              >
                About Our Charter
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: 'Adventure Proven',
                desc: 'Field-tested across Australian trails and coastal reefs for multi-year durability.'
              },
              {
                icon: Leaf,
                title: 'Zero Petroleum Plastics',
                desc: 'Bio-acetate plant cellulose, organic hemp, and recovered marine polymers.'
              },
              {
                icon: Award,
                title: 'Solterra Loop Circularity',
                desc: 'Free in-house repairs and trade-in credit so quality gear never hits landfill.'
              }
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#219ebc]/20 text-[#8ecae6] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-lg text-white font-['Outfit']">{pillar.title}</h3>
                  <p className="text-xs text-white/70 leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Journal & Guides Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-widest text-[#219ebc]">
              Solterra Journal
            </span>
            <h2 className="text-3xl font-extrabold text-[#023047] font-['Outfit']">
              Trail Guides &amp; Sustainable Insights
            </h2>
          </div>
          <button
            onClick={() => {
              setCurrentTab('blog');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="self-start sm:self-auto px-4 py-2 rounded-xl bg-white border border-[#023047]/15 hover:border-[#219ebc] text-xs font-bold text-[#023047] inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Read All Articles ({ARTICLES.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredArticles.map((article) => (
            <div
              key={article.id}
              onClick={() => {
                if (article.dedicatedPageTab) {
                  setCurrentTab(article.dedicatedPageTab);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                  setSelectedArticle(article);
                }
              }}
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
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#219ebc]">
                    <span>{article.category}</span>
                    <span className="text-[#023047]/30">•</span>
                    <span className="text-[#023047]/50 font-medium normal-case">{article.readTime}</span>
                  </div>
                  <h3 className="font-bold text-[#023047] text-base group-hover:text-[#219ebc] transition-colors line-clamp-2 font-['Outfit']">
                    {article.title}
                  </h3>
                  <p className="text-xs text-[#023047]/65 line-clamp-2 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-5 pt-3 border-t border-[#023047]/10 flex items-center justify-between text-xs font-bold text-[#023047]">
                <span>{article.author.name}</span>
                <ArrowRight className="w-4 h-4 text-[#219ebc] group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Unified Multi-CTA Band */}
      <PageCTA
        eyebrow="Start Exploring"
        title="Ready to Gear Up Sustainably?"
        description="Shop our curated ethical brands, verify our environmental audits, or talk to our Byron Bay team."
        currentPage="home"
        setCurrentTab={setCurrentTab}
        setSelectedCategory={setSelectedCategory}
      />
    </div>
  );
};
