import React, { useState } from 'react';
import {
  Leaf,
  Recycle,
  ShieldCheck,
  Droplet,
  Wind,
  Trees,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { PageCTA } from '../components/PageCTA';

import reefAerialImg from '../assets/images/exp_ningaloo_reef_1794960747097.jpg';
import bioMaterialsImg from '../assets/images/prod_aura_eyewear_1794960749056.jpg';
import repairWorkshopImg from '../assets/images/blog_gear_care_1794960749398.jpg';
import coastalWildImg from '../assets/images/hero_coastal_adventure_1794960745571.jpg';

interface SustainabilityPageProps {
  setCurrentTab: (tab: string) => void;
  setSelectedCategory: (cat: string) => void;
}

export const SustainabilityPage: React.FC<SustainabilityPageProps> = ({
  setCurrentTab,
  setSelectedCategory
}) => {
  const [tripsPerYear, setTripsPerYear] = useState<number>(6);

  const bottlesDiverted = tripsPerYear * 36 + 24;
  const co2SavedKg = Math.round(tripsPerYear * 18.5 + 45);
  const treesPlanted = Math.max(2, Math.round(co2SavedKg / 25));

  const ledgerMetrics = [
    { icon: Droplet, value: '28,450+', label: 'Bottles Diverted' },
    { icon: Wind, value: '142.4 t', label: 'CO₂e Offset' },
    { icon: Trees, value: '12,800', label: 'Native Trees Planted' },
    { icon: ShieldCheck, value: '$85k+', label: '1% Wild Grants' }
  ];

  const initiatives = [
    {
      eyebrow: '01 • Materials',
      title: 'Plant & Ocean-Recovered Gear',
      summary:
        'We ban virgin petroleum plastics in favour of biodegradable bio-acetate, recovered marine fishing nets, upcycled yacht sails, and non-nano mineral zinc.',
      bullets: ['Zero toxic PFAS coatings', '100% microplastic-conscious frames'],
      image: bioMaterialsImg,
      alt: 'Bio-acetate eyewear on coastal sandstone overlooking ocean surf',
      ctaLabel: 'Shop Eco Eyewear',
      onCta: () => {
        setSelectedCategory('eyewear');
        setCurrentTab('products');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      eyebrow: '02 • Circularity',
      title: 'The Solterra Loop Repairs',
      summary:
        'Every item is built to be repaired. Send worn gear to our Byron Bay workshop for free mending or trade it in for up to $40 toward your next kit.',
      bullets: ['Free hardware & seam repairs', 'Closed-loop material recycling'],
      image: repairWorkshopImg,
      alt: 'Craftsman waxing and repairing a canvas outdoor backpack in workshop',
      ctaLabel: 'Start a Loop Return',
      onCta: () => {
        setCurrentTab('contact');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      eyebrow: '03 • Stewardship',
      title: 'Plastic-Free & 1% For The Wild',
      summary:
        'Every parcel ships plastic-free with carbon-offset delivery, while 1% of all revenue directly funds Australian bushfire reforestation and coral rescue.',
      bullets: ['Compostable & FSC packaging', 'Verified Australian habitat grants'],
      image: coastalWildImg,
      alt: 'Explorer overlooking golden sandy cove and sunlit coastal headland',
      ctaLabel: 'Read Field Stories',
      onCta: () => {
        setCurrentTab('blog');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  ];

  const scoreBreakdown = [
    { label: 'Low-Impact Materials', points: 40, width: 'w-[40%]', detail: 'Bio-based, recycled, PFAS-free' },
    { label: 'Repair & Circularity', points: 35, width: 'w-[35%]', detail: 'Modular parts & Loop trade-in' },
    { label: 'Ethical Supply Chain', points: 25, width: 'w-[25%]', detail: 'Living wages & B-Corp / Fair Trade' }
  ];

  return (
    <div className="space-y-16 pb-20">
      {/* Visual Split Hero */}
      <section className="bg-[#F4EFEA] pt-12 pb-14 border-b border-[#023047]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#219ebc]">
                <Leaf className="w-4 h-4" />
                <span>Our Sustainability Standard</span>
              </span>

              <h1 className="text-4xl sm:text-5xl font-black text-[#023047] font-['Outfit'] leading-tight">
                Real Impact. <br />
                <span className="text-[#219ebc]">Plainly Measured.</span>
              </h1>

              <p className="text-sm sm:text-base text-[#023047]/75 leading-relaxed max-w-xl">
                Every product on Solterra must pass a strict 100-point audit covering materials, repairability, ethical workshops, and plastic-free delivery.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setCurrentTab('products');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-6 py-3.5 rounded-xl bg-[#023047] hover:bg-[#219ebc] text-white font-bold text-xs sm:text-sm transition-colors inline-flex items-center gap-2"
                >
                  <span>Shop Audited Gear</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setCurrentTab('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-6 py-3.5 rounded-xl bg-white hover:bg-[#FAF8F5] text-[#023047] border border-[#023047]/20 font-bold text-xs sm:text-sm transition-colors"
                >
                  Book a Loop Repair
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] rounded-3xl overflow-hidden border border-[#023047]/10 bg-[#023047] relative">
                <img
                  src={reefAerialImg}
                  alt="Aerial view of turquoise coral reef lagoon and sunlit coastal dunes"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#023047]/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 text-white flex items-center justify-between text-xs font-semibold">
                  <span>Protecting Reefs, Trails &amp; Coastlines</span>
                  <span className="text-[#8ecae6]">90+ Score Required</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Impact Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#023047] text-white rounded-3xl p-6 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {ledgerMetrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <div key={metric.label} className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#219ebc]/20 text-[#8ecae6] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black font-['Outfit'] text-white">
                    {metric.value}
                  </div>
                  <div className="text-xs text-white/70 font-medium">{metric.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3 Visual Initiative Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-2xl space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-widest text-[#219ebc]">
            Three Core Pillars
          </span>
          <h2 className="text-3xl font-extrabold text-[#023047] font-['Outfit']">
            How Solterra Reduces Environmental Footprint
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {initiatives.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl border border-[#023047]/10 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-[#F4EFEA]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#219ebc] block">
                    {item.eyebrow}
                  </span>
                  <h3 className="text-xl font-extrabold text-[#023047] font-['Outfit']">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#023047]/75 leading-relaxed">
                    {item.summary}
                  </p>
                  <ul className="space-y-1.5 pt-1">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-xs text-[#023047]/80 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#219ebc] shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-[#023047]/10">
                <button
                  onClick={item.onCta}
                  className="text-xs font-bold text-[#023047] hover:text-[#219ebc] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>{item.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Visual Eco-Score Breakdown + Simple Trip Estimator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Visual 100-Point Score Breakdown */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-8 border border-[#023047]/10 space-y-6">
          <div className="space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#219ebc]">
              Independent Rubric
            </span>
            <h3 className="text-2xl font-extrabold text-[#023047] font-['Outfit']">
              100-Point Solterra Eco Score
            </h3>
            <p className="text-xs text-[#023047]/70">
              Every product must achieve 90/100 or higher to be listed.
            </p>
          </div>

          {/* Visual Stacked Bar */}
          <div className="h-3.5 rounded-full overflow-hidden flex bg-[#F4EFEA]">
            <div className="w-[40%] bg-[#023047]" title="Low-Impact Materials: 40 pts" />
            <div className="w-[35%] bg-[#219ebc]" title="Repair & Circularity: 35 pts" />
            <div className="w-[25%] bg-[#fb8500]" title="Ethical Supply Chain: 25 pts" />
          </div>

          <div className="space-y-3">
            {scoreBreakdown.map((item, idx) => (
              <div
                key={item.label}
                className="flex items-center justify-between p-3.5 rounded-xl bg-[#FAF8F5] border border-[#023047]/10"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-3 h-3 rounded-full shrink-0 ${
                      idx === 0 ? 'bg-[#023047]' : idx === 1 ? 'bg-[#219ebc]' : 'bg-[#fb8500]'
                    }`}
                  />
                  <div>
                    <div className="text-xs font-bold text-[#023047]">{item.label}</div>
                    <div className="text-[11px] text-[#023047]/65">{item.detail}</div>
                  </div>
                </div>
                <span className="text-xs font-black text-[#023047] font-['Outfit']">
                  {item.points} pts
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Simple Interactive Estimator */}
        <div className="lg:col-span-6 bg-[#F4EFEA] rounded-3xl p-8 border border-[#023047]/10 flex flex-col justify-between space-y-6">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#219ebc]">
              <Recycle className="w-3.5 h-3.5" />
              <span>Your Annual Impact</span>
            </span>
            <h3 className="text-2xl font-extrabold text-[#023047] font-['Outfit']">
              See What One Year of Conscious Gear Saves
            </h3>
          </div>

          <div className="space-y-2 bg-white p-5 rounded-2xl border border-[#023047]/10">
            <div className="flex justify-between items-center text-xs font-bold text-[#023047]">
              <span>Outdoor Adventures Per Year</span>
              <span className="px-2.5 py-1 rounded-lg bg-[#023047] text-white">
                {tripsPerYear} trips
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="24"
              value={tripsPerYear}
              onChange={(e) => setTripsPerYear(Number(e.target.value))}
              aria-label="Outdoor Adventures Per Year"
              className="w-full accent-[#219ebc] cursor-pointer h-2 bg-[#023047]/10 rounded-lg"
            />
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="bg-white p-4 rounded-2xl border border-[#023047]/10">
              <div className="text-2xl font-black text-[#023047] font-['Outfit']">
                {bottlesDiverted}
              </div>
              <div className="text-[11px] text-[#023047]/65 mt-0.5">Bottles Saved</div>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-[#023047]/10">
              <div className="text-2xl font-black text-[#023047] font-['Outfit']">
                {co2SavedKg} kg
              </div>
              <div className="text-[11px] text-[#023047]/65 mt-0.5">CO₂ Avoided</div>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-[#023047]/10">
              <div className="text-2xl font-black text-[#219ebc] font-['Outfit']">
                +{treesPlanted}
              </div>
              <div className="text-[11px] text-[#023047]/65 mt-0.5">Native Trees</div>
            </div>
          </div>
        </div>
      </section>

      {/* Unified Multi-CTA Band */}
      <PageCTA
        eyebrow="Put Values Into Action"
        title="Ready to Gear Up Sustainably?"
        description="Browse audited eco-friendly eyewear and outdoor essentials, read our field guides, or talk to our team."
        currentPage="sustainability"
        setCurrentTab={setCurrentTab}
        setSelectedCategory={setSelectedCategory}
        actions={[
          { label: 'Shop Sustainable Gear', tab: 'products', category: 'all', variant: 'primary' },
          { label: 'Read the Blog', tab: 'blog', variant: 'secondary' },
          { label: 'Contact Us', tab: 'contact', variant: 'outline' }
        ]}
      />
    </div>
  );
};
