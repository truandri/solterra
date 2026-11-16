import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Eye,
  Glasses,
  Leaf,
  Mountain,
  Recycle,
  Share2,
  ShieldCheck,
  Sparkles,
  Sun,
  Tag
} from 'lucide-react';
import artHikingUv400Img from '../assets/articles/art-hiking-uv400-backpacks.svg';
import avatarMaya from '../assets/team/avatar-maya.svg';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';

interface HikingGearGuidePageProps {
  setCurrentTab: (tab: string) => void;
  setSelectedCategory: (cat: string) => void;
}

export const HikingGearGuidePage: React.FC<HikingGearGuidePageProps> = ({
  setCurrentTab,
  setSelectedCategory
}) => {
  const { setSelectedProduct, formatPrice } = useCart();
  const [copiedLink, setCopiedLink] = useState(false);

  const recommendedProducts = PRODUCTS.filter((p) =>
    ['sol-eye-01', 'sol-eye-02', 'sol-trv-01'].includes(p.id)
  );

  const handleShare = () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#/blog/eco-friendly-hiking-backpacks-uv400-sunglasses`;
    navigator.clipboard?.writeText(shareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const uvProtectionBenefits = [
    'Eye strain during long hikes',
    'Photokeratitis (sunburn of the eye)',
    'Long-term cataract development',
    'Retinal damage from prolonged exposure',
    'Reduced visibility and trail safety'
  ];

  const ecoEyewearPillars = [
    {
      title: 'Recycled Materials',
      desc: 'Many brands now use recycled ocean plastic, recycled polyester, and reclaimed materials to create durable, lightweight frames.',
      icon: Recycle,
      accent: 'bg-[#219ebc]/15 text-[#219ebc]'
    },
    {
      title: 'Bio-Based Frames',
      desc: 'Plant-derived materials such as castor bean oil and sustainably sourced wood reduce reliance on petroleum-based plastics.',
      icon: Leaf,
      accent: 'bg-emerald-500/15 text-emerald-700'
    },
    {
      title: 'Ethical Manufacturing',
      desc: 'Responsible production methods, fair labour practices, and carbon reduction initiatives all contribute to a smaller environmental footprint.',
      icon: ShieldCheck,
      accent: 'bg-[#ffb703]/25 text-[#023047]'
    },
    {
      title: 'Long-Term Durability',
      desc: 'Products designed to last longer create less waste and reduce replacement frequency, making durability one of the most sustainable features available.',
      icon: Sparkles,
      accent: 'bg-[#fb8500]/15 text-[#fb8500]'
    }
  ];

  const eyewearBrands = [
    {
      rank: '01',
      name: 'Good Citizens',
      origin: 'Melbourne, Australia',
      summary:
        'Melbourne-based Good Citizens has built a reputation for creating premium sunglasses from recycled and recyclable materials. Their approach focuses on circular design, aiming to eliminate waste while producing stylish, durable eyewear.',
      bestFor: 'Sustainable everyday wear and travel.'
    },
    {
      rank: '02',
      name: 'SOEK® Australia',
      origin: 'Australia',
      summary:
        'SOEK combines fashion-forward designs with sustainability, using plant-based materials and environmentally responsible manufacturing practices.',
      bestFor: 'Travellers seeking lightweight and eco-friendly sunglasses.'
    },
    {
      rank: '03',
      name: 'Otis Eyewear',
      origin: 'Western Australia',
      summary:
        'Founded in Western Australia, Otis is known for mineral glass lenses that offer superior clarity and scratch resistance compared to traditional plastic lenses.',
      bestFor: 'Serious hikers wanting long-lasting performance and optical clarity.'
    },
    {
      rank: '04',
      name: 'Sunski',
      origin: 'Global Eco Outdoor',
      summary:
        'Although not Australian, Sunski has gained a strong following among environmentally conscious hikers due to its recycled plastic frames and commitment to sustainable production.',
      bestFor: 'Adventure travel and outdoor recreation.'
    },
    {
      rank: '05',
      name: 'Sea2See',
      origin: 'Marine Plastic Initiative',
      summary:
        'Sea2See transforms recovered marine plastic waste into high-quality eyewear, helping remove plastic from oceans while creating functional outdoor products.',
      bestFor: 'Sustainability-focused consumers seeking maximum environmental impact.'
    }
  ];

  const backpackFeatures = [
    'Recycled nylon or recycled polyester construction',
    'Bluesign® approved materials',
    'PFAS-free water-resistant coatings',
    'Repair programs and replacement parts',
    'Ethical manufacturing certifications'
  ];

  const backpackBrands = ['Patagonia', 'Osprey', 'Gregory', 'Fjällräven', 'Deuter'];

  const buyerGuideRows = [
    { feature: 'UV400 Protection', why: 'Blocks harmful UVA and UVB rays' },
    { feature: 'Polarised Lenses', why: 'Reduces glare from water, rock, and roads' },
    { feature: 'Lightweight Frames', why: 'Improves comfort on long hikes' },
    { feature: 'Non-Slip Nose Pads', why: 'Keeps sunglasses secure during activity' },
    { feature: 'Scratch Resistance', why: 'Extends product lifespan' },
    { feature: 'Sustainable Materials', why: 'Reduces environmental impact' }
  ];

  const seoKeywords = [
    'environmentally friendly sunglasses UV400',
    'eco friendly sunglasses Australia',
    'sustainable sunglasses brands',
    'UV protection sunglasses',
    'hiking sunglasses Australia',
    'best sunglasses for hiking',
    'sustainable travel gear',
    'eco friendly hiking backpack',
    'outdoor sunglasses UV400'
  ];

  return (
    <article className="pb-20">
      {/* Top Breadcrumb & Navigation Strip */}
      <div className="bg-white border-b border-[#023047]/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => {
              setCurrentTab('blog');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#023047] hover:text-[#219ebc] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Journal & Stories</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#ffb703]/20 text-[#023047] text-[11px] font-bold uppercase tracking-wider">
              Sun Protection & Trail Gear
            </span>
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF8F5] hover:bg-[#219ebc]/15 text-xs font-bold text-[#023047] border border-[#023047]/10 transition-colors"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-[#219ebc]" />
                  <span>Share Guide</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Hero Editorial Header */}
      <header className="bg-gradient-to-b from-[#F4EFEA] via-[#FAF8F5] to-white pt-10 pb-12 border-b border-[#023047]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#023047] text-white text-xs font-bold uppercase tracking-wider shadow-sm">
            <Sun className="w-3.5 h-3.5 text-[#ffb703]" />
            <span>Australian Adventure Field Guide</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-[#023047] font-['Outfit'] leading-tight tracking-tight">
            Eco-Friendly Hiking Backpacks &amp; UV400 Sunglasses: The Essential Guide for Sustainable Australian Adventures
          </h1>

          {/* Author & Read Info */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#023047]/10">
            <div className="flex items-center gap-3">
              <img
                src={avatarMaya}
                alt="Maya Henderson"
                className="w-11 h-11 rounded-full object-cover border-2 border-[#219ebc]"
              />
              <div>
                <div className="text-sm font-bold text-[#023047]">Maya Henderson</div>
                <div className="text-xs text-[#023047]/60">Head of Gear Research &amp; Trail Guide</div>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-[#023047]/70 font-medium">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#fb8500]" />
                November 16, 2026
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#219ebc]" />
                7 min read
              </span>
            </div>
          </div>

          {/* Cover Artwork */}
          <div className="aspect-[16/10] rounded-3xl overflow-hidden shadow-xl border border-[#023047]/10 bg-[#023047]">
            <img
              src={artHikingUv400Img}
              alt="Eco-Friendly Hiking Backpacks and UV400 Sunglasses illustration"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* Main Article Body */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-12">
        {/* Introduction */}
        <section className="space-y-5 text-base sm:text-lg text-[#023047]/85 leading-relaxed">
          <p className="font-medium text-[#023047]">
            Whether you&apos;re tackling Tasmania&apos;s Overland Track, exploring the Blue Mountains, or planning your next eco-conscious overseas adventure, choosing sustainable hiking gear matters. Today&apos;s outdoor enthusiasts want more than performance. They want products that protect both themselves and the natural environments they love.
          </p>
          <p>
            One often-overlooked piece of hiking gear is a quality pair of environmentally friendly sunglasses with UV400 protection. Alongside a reliable hiking backpack, sustainable sunglasses help reduce your environmental footprint while providing essential protection during long days on the trail.
          </p>
        </section>

        {/* Section 1: Why UV400 Sunglasses Are Essential */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-[#023047]/10 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#ffb703]/20 text-[#023047] flex items-center justify-center shrink-0">
              <Eye className="w-6 h-6 text-[#fb8500]" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#023047] font-['Outfit']">
              Why UV400 Sunglasses Are Essential for Hikers
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#023047]/80 leading-relaxed">
            Australian conditions are among the harshest in the world when it comes to sun exposure. UV rays can damage your eyes even on cloudy days, especially when hiking at altitude or near reflective surfaces such as water, sand, and snow.
          </p>

          <div className="bg-[#FAF8F5] rounded-2xl p-6 border-l-4 border-[#fb8500] space-y-4">
            <p className="text-sm font-bold text-[#023047]">
              UV400 sunglasses block 99-100% of harmful UVA and UVB radiation, helping to protect against:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#023047]/85">
              {uvProtectionBenefits.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#fb8500] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-[#023047] text-white text-xs sm:text-sm font-semibold flex items-center gap-3">
            <Sun className="w-5 h-5 text-[#ffb703] shrink-0" />
            <span>
              For hikers, UV400 protection should be considered non-negotiable when choosing sunglasses.
            </span>
          </div>
        </section>

        {/* Section 2: What Makes Sunglasses Environmentally Friendly? */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#023047] font-['Outfit']">
              What Makes Sunglasses Environmentally Friendly?
            </h2>
            <p className="text-sm sm:text-base text-[#023047]/80">
              Sustainable sunglasses go beyond recycled packaging. The most eco-friendly brands focus on:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {ecoEyewearPillars.map((pillar) => {
              const IconComp = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white rounded-3xl p-6 border border-[#023047]/10 shadow-sm space-y-3"
                >
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${pillar.accent}`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#023047] font-['Outfit']">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#023047]/75 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 3: Best Australian and Eco-Conscious Sunglasses Brands */}
        <section className="space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#219ebc]">
              <Glasses className="w-4 h-4" />
              <span>Curated Brand Breakdown</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#023047] font-['Outfit']">
              Best Australian and Eco-Conscious Sunglasses Brands for Outdoor Adventures
            </h2>
          </div>

          <div className="space-y-4">
            {eyewearBrands.map((brand) => (
              <div
                key={brand.rank}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-[#023047]/10 shadow-sm hover:border-[#219ebc]/40 transition-all space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-[#023047] text-[#ffb703] font-black text-sm flex items-center justify-center font-['Outfit']">
                      {brand.rank}
                    </span>
                    <h3 className="text-xl font-extrabold text-[#023047] font-['Outfit']">
                      {brand.name}
                    </h3>
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#FAF8F5] text-[#219ebc] border border-[#023047]/10">
                    {brand.origin}
                  </span>
                </div>

                <p className="text-sm text-[#023047]/80 leading-relaxed">
                  {brand.summary}
                </p>

                <div className="pt-2 flex items-center gap-2 text-xs font-bold text-[#023047]">
                  <span className="px-2.5 py-1 rounded-lg bg-[#ffb703]/20 text-[#023047]">
                    Best for:
                  </span>
                  <span className="text-[#023047]/80 font-semibold">{brand.bestFor}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Pairing with an Eco-Friendly Hiking Backpack */}
        <section className="bg-[#023047] text-white rounded-3xl p-8 sm:p-10 shadow-xl border border-[#219ebc]/30 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#219ebc] text-white flex items-center justify-center shrink-0">
              <Mountain className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#ffb703]">
                Complete Your Trail Kit
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-['Outfit']">
                Pairing Sustainable Sunglasses with an Eco-Friendly Hiking Backpack
              </h2>
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#8ecae6] leading-relaxed">
            If you&apos;re building a sustainable hiking kit, your backpack should align with your values. Look for backpacks that feature:
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            {backpackFeatures.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2.5 p-3 rounded-2xl bg-white/5 border border-white/10"
              >
                <CheckCircle2 className="w-4 h-4 text-[#ffb703] mt-0.5 shrink-0" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-white/15 space-y-3">
            <p className="text-xs sm:text-sm text-[#8ecae6]">
              Popular brands leading the way include all of which offer models incorporating recycled materials and sustainability initiatives:
            </p>
            <div className="flex flex-wrap gap-2">
              {backpackBrands.map((b) => (
                <span
                  key={b}
                  className="px-4 py-1.5 rounded-xl bg-white/10 border border-white/20 text-xs font-bold text-white"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: Comparison Table - How to Choose */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#023047] font-['Outfit']">
              How to Choose the Right UV Protection Sunglasses for Hiking
            </h2>
            <p className="text-sm sm:text-base text-[#023047]/80">
              When shopping for hiking sunglasses, prioritise these features:
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-[#023047]/10 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#023047] text-white text-xs uppercase tracking-wider">
                    <th className="py-4 px-6 font-bold">Feature</th>
                    <th className="py-4 px-6 font-bold">Why It Matters</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#023047]/10 text-sm">
                  {buyerGuideRows.map((row, idx) => (
                    <tr
                      key={row.feature}
                      className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF8F5]'}
                    >
                      <td className="py-4 px-6 font-bold text-[#023047]">{row.feature}</td>
                      <td className="py-4 px-6 text-[#023047]/80">{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#ffb703]/15 border border-[#ffb703]/40 flex items-start gap-3 text-sm text-[#023047]">
            <Compass className="w-5 h-5 text-[#fb8500] shrink-0 mt-0.5" />
            <p>
              <strong>Trail Tip:</strong> Remember that lens colour does not determine UV protection. Always verify that sunglasses specifically state <strong>UV400 protection</strong>.
            </p>
          </div>
        </section>

        {/* Section 6: Closing Callout */}
        <section className="bg-gradient-to-br from-[#F4EFEA] to-white rounded-3xl p-8 sm:p-10 border border-[#023047]/10 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#023047] font-['Outfit']">
            Sustainable Adventure Starts with Better Gear Choices
          </h2>
          <p className="text-sm sm:text-base text-[#023047]/80 leading-relaxed">
            The best outdoor equipment helps you enjoy nature while protecting it for future generations. By choosing eco-friendly hiking backpacks and environmentally friendly UV400 sunglasses, you can reduce waste, support responsible brands, and stay protected under Australia&apos;s intense sun.
          </p>
          <p className="text-sm sm:text-base text-[#023047]/80 leading-relaxed">
            Whether you&apos;re planning a weekend bushwalk or a multi-day trekking adventure, investing in sustainable outdoor gear is one of the simplest ways to align your love of travel, hiking, and environmental stewardship.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={() => {
                setSelectedCategory('eyewear');
                setCurrentTab('products');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3.5 rounded-xl bg-[#023047] hover:bg-[#219ebc] text-white text-xs font-bold transition-all shadow-md inline-flex items-center gap-2"
            >
              <span>Shop UV400 Eco Eyewear</span>
              <ArrowRight className="w-4 h-4 text-[#ffb703]" />
            </button>
            <button
              onClick={() => {
                setSelectedCategory('travel-essentials');
                setCurrentTab('products');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-[#FAF8F5] text-[#023047] border border-[#023047]/20 text-xs font-bold transition-all inline-flex items-center gap-2"
            >
              <span>Explore Travel &amp; Hiking Essentials</span>
            </button>
          </div>
        </section>

        {/* Related Solterra Products */}
        {recommendedProducts.length > 0 && (
          <section className="space-y-4 pt-4 border-t border-[#023047]/10">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#023047]">
              Featured Solterra Gear for This Guide
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {recommendedProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => setSelectedProduct(product)}
                  className="bg-white p-4 rounded-2xl border border-[#023047]/10 hover:border-[#219ebc] shadow-sm hover:shadow-md transition-all cursor-pointer group flex items-center gap-3"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-16 h-16 rounded-xl object-cover bg-[#F4EFEA] shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase text-[#219ebc]">
                      {product.brand}
                    </div>
                    <h4 className="text-xs font-bold text-[#023047] group-hover:text-[#219ebc] line-clamp-1">
                      {product.name}
                    </h4>
                    <div className="text-xs font-black text-[#023047] mt-1">
                      {formatPrice(product.price)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SEO Tags Footer */}
        <div className="pt-6 border-t border-[#023047]/10 flex flex-wrap items-center gap-2">
          <Tag className="w-3.5 h-3.5 text-[#023047]/50" />
          {seoKeywords.map((kw) => (
            <span
              key={kw}
              className="text-xs px-3 py-1 rounded-lg bg-white border border-[#023047]/10 text-[#023047]/70 font-medium"
            >
              #{kw}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};
