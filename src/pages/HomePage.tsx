import React from 'react';
import {
  ArrowRight,
  Leaf,
  ShieldCheck,
  Award,
  CheckCircle2
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ARTICLES } from '../data/articles';
import { ProductCard } from '../components/ProductCard';
import { PageCTA } from '../components/PageCTA';
import { useCart } from '../context/CartContext';

import heroLandscapeImg from '../assets/images/exp_great_ocean_1794960746750.jpg';
import ethosCoastalImg from '../assets/images/hero_coastal_adventure_1794960745571.jpg';
import catEyewearImg from '../assets/images/prod_aura_eyewear_1794960749056.jpg';
import catTravelImg from '../assets/images/prod_sailcloth_duffel_1794960750862.jpg';
import catCampImg from '../assets/images/prod_solar_camp_1794960750779.jpg';
import catCoastalImg from '../assets/images/prod_sun_coastal_1794960751880.jpg';
import catApparelImg from '../assets/images/prod_storm_anorak_1794960751441.jpg';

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

  const primaryCategories = [
    {
      id: 'eyewear',
      title: 'Eco Eyewear',
      subtitle: 'Plant bio-acetate & ghost-net UV400 frames',
      image: catEyewearImg
    },
    {
      id: 'travel-essentials',
      title: 'Travel Essentials',
      subtitle: 'Upcycled sailcloth packs, titanium & merino kits',
      image: catTravelImg
    }
  ];

  const secondaryCategories = [
    {
      id: 'outdoor-gear',
      title: 'Camp & Solar',
      subtitle: 'Solar beacons & rugged alpine gear',
      image: catCampImg
    },
    {
      id: 'coastal-sun',
      title: 'Sun & Coastal',
      subtitle: 'Non-nano zinc SPF 50+ & sand-free towels',
      image: catCoastalImg
    },
    {
      id: 'apparel',
      title: 'Apparel & Layers',
      subtitle: 'PFAS-free shells & organic hemp clothing',
      image: catApparelImg
    }
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Full-Bleed Cinematic Hero */}
      <section className="relative min-h-[540px] sm:min-h-[620px] flex items-center bg-[#023047] overflow-hidden">
        <img
          src={heroLandscapeImg}
          alt="Sunlit Australian coastal cliffs, turquoise waves, and golden sandy shoreline"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#023047]/90 via-[#023047]/65 to-[#023047]/20" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full">
          <div className="max-w-2xl space-y-6 text-white">
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#8ecae6]">
              Sea • Sun • Sand • Mountains
            </span>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black font-['Outfit'] tracking-tight leading-[1.04]">
              Roam Freely. <br />
              Tread Lightly.
            </h1>

            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
              Curated sustainable outdoor gear, polarized UV400 eco-eyewear, and responsible travel essentials crafted for Australian coastlines and high country.
            </p>

            {/* Clear Multi-CTA Hero Controls */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => handleCategoryClick('all')}
                className="px-7 py-4 rounded-xl bg-[#fb8500] hover:bg-[#fb8500]/90 text-white font-bold text-sm transition-colors inline-flex items-center gap-2"
              >
                <span>Shop Sustainable Gear</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  setCurrentTab('sustainability');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-7 py-4 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white border border-white/25 font-bold text-sm transition-colors"
              >
                Our Sustainability
              </button>

              <button
                onClick={() => {
                  setCurrentTab('hiking-guide');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-4 py-3 text-sm font-semibold text-[#8ecae6] hover:text-white transition-colors inline-flex items-center gap-1"
              >
                <span>Hiking &amp; UV400 Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Minimal Trust Row */}
            <div className="pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/80 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#8ecae6]" />
                90+ Audited Eco Materials
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#8ecae6]" />
                100% Plastic-Free Shipping
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#8ecae6]" />
                1% For Australian Wildlands
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Photo-Backed Editorial Collections (2 Large + 3 Supporting) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-widest text-[#219ebc]">
              Curated Collections
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#023047] font-['Outfit']">
              Equip Every Horizon
            </h2>
          </div>
          <button
            onClick={() => handleCategoryClick('all')}
            className="self-start sm:self-auto text-xs font-bold text-[#023047] hover:text-[#219ebc] inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Browse All Products</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Top Row: 2 Wide Photo Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {primaryCategories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              className="group relative aspect-[16/10] rounded-3xl overflow-hidden bg-[#023047] cursor-pointer"
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#023047]/90 via-[#023047]/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 text-white">
                <div className="space-y-1">
                  <h3 className="text-2xl font-black font-['Outfit']">{cat.title}</h3>
                  <p className="text-xs sm:text-sm text-white/80">{cat.subtitle}</p>
                </div>
                <span className="w-10 h-10 rounded-full bg-white text-[#023047] group-hover:bg-[#fb8500] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Row: 3 Supporting Photo Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {secondaryCategories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#023047] cursor-pointer"
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#023047]/90 via-[#023047]/25 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3 text-white">
                <div>
                  <h3 className="text-lg font-bold font-['Outfit']">{cat.title}</h3>
                  <p className="text-xs text-white/80 line-clamp-1">{cat.subtitle}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#8ecae6] group-hover:translate-x-1 transition-transform shrink-0" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-widest text-[#219ebc]">
              Trail &amp; Ocean Tested
            </span>
            <h2 className="text-3xl font-extrabold text-[#023047] font-['Outfit']">
              Solterra Bestsellers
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

      {/* Brand Values Editorial Split (Photo + Pillars) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#023047] text-white rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto relative bg-[#023047]">
            <img
              src={ethosCoastalImg}
              alt="Adventurer with sustainable canvas backpack looking over sunlit coastal cove"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-between space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#8ecae6]">
                The Solterra Standard
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] leading-tight">
                Quality Adventure Gear Without the Ecological Cost
              </h2>
              <p className="text-sm text-white/75 leading-relaxed max-w-xl">
                Every brand in our marketplace passes an independent 100-point review across low-impact materials, field durability, and circular repairability.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  icon: ShieldCheck,
                  title: 'Built to Endure',
                  desc: 'Field-tested for harsh sun, salt spray, and alpine trails.'
                },
                {
                  icon: Leaf,
                  title: 'Bio & Ocean Materials',
                  desc: 'Plant cellulose, hemp, and recovered marine polymers.'
                },
                {
                  icon: Award,
                  title: 'Solterra Loop',
                  desc: 'Free repairs and trade-in credit so gear stays in circulation.'
                }
              ].map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2"
                  >
                    <Icon className="w-5 h-5 text-[#8ecae6]" />
                    <h3 className="font-bold text-sm text-white">{pillar.title}</h3>
                    <p className="text-xs text-white/65 leading-relaxed">{pillar.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => {
                  setCurrentTab('sustainability');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-3 rounded-xl bg-white text-[#023047] hover:bg-[#FAF8F5] text-xs font-bold transition-colors"
              >
                Explore Sustainability
              </button>
              <button
                onClick={() => {
                  setCurrentTab('about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-bold transition-colors"
              >
                About Our Charter
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Journal & Guides Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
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
