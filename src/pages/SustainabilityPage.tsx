import React, { useState } from 'react';
import {
  Leaf,
  Recycle,
  ShieldCheck,
  Droplet,
  Wind,
  Trees,
  ArrowRight,
  Scale
} from 'lucide-react';
import { EcoImpactCalculator } from '../components/EcoImpactCalculator';
import { PageCTA } from '../components/PageCTA';

interface SustainabilityPageProps {
  setCurrentTab: (tab: string) => void;
  setSelectedCategory: (cat: string) => void;
}

export const SustainabilityPage: React.FC<SustainabilityPageProps> = ({
  setCurrentTab,
  setSelectedCategory
}) => {
  const [activeMaterial, setActiveMaterial] = useState<string>('bio-acetate');

  const materials = [
    {
      id: 'bio-acetate',
      name: 'Plant Bio-Acetate (M49)',
      category: 'Eyewear & Frames',
      impactVsTraditional: '100% Biodegradable • Zero Phthalates',
      description:
        'Derived from renewable cotton seeds and certified FSC wood pulp cellulose. Unlike petroleum plastics, bio-acetate breaks down safely without shedding microplastic toxicity.',
      usedIn: 'Aura Sunglasses & SolarPath Trail Eyewear'
    },
    {
      id: 'ghost-nets',
      name: 'Ghost-Net Recycled Polyamide',
      category: 'Optics & Hardware',
      impactVsTraditional: '78% Carbon Reduction vs Virgin Nylon',
      description:
        'Commercial fishing nets recovered alongside coastal rangers are sanitized and pelletized into durable, lightweight eyewear frames.',
      usedIn: 'Kallista Navigators & Pack Visors'
    },
    {
      id: 'sailcloth',
      name: 'Upcycled Racing Dacron',
      category: 'Expedition Bags & Luggage',
      impactVsTraditional: 'Diverts 100% Textile Landfill Mass',
      description:
        'Retired high-tenacity yacht sails naturally resistant to UV glare and saltwater, repurposed into weatherproof expedition duffels.',
      usedIn: 'Nomad 35L Modular Duffels'
    },
    {
      id: 'non-nano-zinc',
      name: 'Non-Nano Zinc Oxide',
      category: 'Sun & Skin Protection',
      impactVsTraditional: 'Reef-Safe • Zero Bleaching Harm',
      description:
        'Mineral UV particles larger than 100 nanometers that deliver water-resistant broad-spectrum defense without harming coral reefs.',
      usedIn: 'Pure Sol Mineral SPF 50+ Sun Shield'
    },
    {
      id: 'industrial-hemp',
      name: 'Regenerative Industrial Hemp',
      category: 'Apparel & Accessories',
      impactVsTraditional: '4x Tensile Strength • Zero Pesticides',
      description:
        'Requires half the water of conventional cotton while replenishing degraded soils and resisting UV wear.',
      usedIn: 'WildHemp Field Shorts & Solar Trail Caps'
    }
  ];

  const loopSteps = [
    {
      step: '01',
      title: 'Roam & Explore',
      description: 'Put your gear through rain, salt spray, and alpine granite—engineered for years of use.'
    },
    {
      step: '02',
      title: 'Free In-House Repair',
      description: 'Our Solterra Repair Lab mends seams, zippers, and eyewear hinges with original parts.'
    },
    {
      step: '03',
      title: 'Loop Trade-In Credit',
      description: 'Return pre-loved Solterra gear at end-of-use for up to $40 in store credit.'
    },
    {
      step: '04',
      title: 'Circular Regeneration',
      description: 'Hardware is separated and textiles are cleaned, re-homed, or regenerated into raw feedstock.'
    }
  ];

  const ledgerMetrics = [
    {
      icon: Droplet,
      value: '28,450',
      label: 'Plastic Bottles Diverted',
      note: 'Marine coastal sweeps & ghost net recovery'
    },
    {
      icon: Wind,
      value: '142.4',
      label: 'Metric Tons CO₂e Offset',
      note: 'Verified solar & mangrove restoration'
    },
    {
      icon: Trees,
      value: '12,800',
      label: 'Native Trees Seeded',
      note: 'Bushfire-impacted NSW & VIC corridors'
    },
    {
      icon: ShieldCheck,
      value: '$85,000+',
      label: 'Donated via 1% Wild',
      note: 'Direct coral & habitat rescue grants'
    }
  ];

  const currentMaterial = materials.find((m) => m.id === activeMaterial) || materials[0];

  return (
    <div className="space-y-20 pb-20">
      {/* Clean Hero Header with Multiple CTAs */}
      <section className="bg-[#F4EFEA] pt-14 pb-16 border-b border-[#023047]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#219ebc]">
            <Leaf className="w-4 h-4" />
            <span>Radical Transparency</span>
          </span>

          <h1 className="text-4xl sm:text-6xl font-black text-[#023047] font-['Outfit'] tracking-tight leading-tight">
            Accountability Beyond <br />
            <span className="text-[#219ebc]">Marketing Claims.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#023047]/75 leading-relaxed max-w-2xl mx-auto">
            Explore our open material standards, annual impact ledger, and the closed-loop infrastructure behind every Solterra product.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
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
                setCurrentTab('blog');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-[#FAF8F5] text-[#023047] border border-[#023047]/20 font-bold text-xs sm:text-sm transition-colors"
            >
              Read Sustainability Guides
            </button>
            <button
              onClick={() => {
                setCurrentTab('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-5 py-3.5 rounded-xl text-[#023047] hover:text-[#219ebc] font-bold text-xs sm:text-sm transition-colors"
            >
              Start a Loop Return
            </button>
          </div>
        </div>
      </section>

      {/* Annual Impact Ledger - Uniform Icons */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#023047] text-white rounded-3xl p-8 sm:p-12 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#8ecae6]">
                Fiscal 2025/2026 Audit
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] mt-1">
                Annual Community Impact Ledger
              </h2>
            </div>
            <span className="text-xs bg-white/10 text-[#8ecae6] px-3.5 py-1.5 rounded-xl font-semibold self-start sm:self-auto">
              Verified by GreenMetrics Australia
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ledgerMetrics.map((metric) => {
              const Icon = metric.icon;
              return (
                <div
                  key={metric.label}
                  className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-2.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#219ebc]/20 text-[#8ecae6] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-3xl font-black text-white font-['Outfit']">
                    {metric.value}
                  </div>
                  <div className="text-xs font-bold text-[#8ecae6] uppercase tracking-wider">
                    {metric.label}
                  </div>
                  <p className="text-xs text-white/60 leading-relaxed">{metric.note}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Materials Index */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#219ebc]">
            Materiality Index
          </span>
          <h2 className="text-3xl font-extrabold text-[#023047] font-['Outfit']">
            Low-Impact Material Standards
          </h2>
          <p className="text-sm text-[#023047]/70">
            Select a material to review its source provenance and environmental advantage.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-2.5">
            {materials.map((m) => {
              const active = activeMaterial === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => setActiveMaterial(m.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-colors flex items-center justify-between ${
                    active
                      ? 'bg-[#023047] text-white border-[#023047]'
                      : 'bg-white text-[#023047] border-[#023047]/10 hover:border-[#219ebc]'
                  }`}
                >
                  <div>
                    <h3 className="font-bold text-sm font-['Outfit']">{m.name}</h3>
                    <span className={`text-xs ${active ? 'text-[#8ecae6]' : 'text-[#023047]/60'}`}>
                      {m.category}
                    </span>
                  </div>
                  <ArrowRight className={`w-4 h-4 ${active ? 'text-[#fb8500]' : 'text-[#023047]/30'}`} />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl p-8 border border-[#023047]/10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#023047]/10 pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#219ebc]">
                  {currentMaterial.category}
                </span>
                <h3 className="text-2xl font-black text-[#023047] font-['Outfit'] mt-0.5">
                  {currentMaterial.name}
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#F4EFEA] text-[#023047] text-xs font-bold">
                {currentMaterial.impactVsTraditional}
              </span>
            </div>

            <p className="text-sm text-[#023047]/80 leading-relaxed">
              {currentMaterial.description}
            </p>

            <div className="p-4 bg-[#FAF8F5] rounded-2xl border border-[#023047]/10 space-y-1">
              <div className="text-xs font-bold text-[#023047] uppercase tracking-wider">
                Featured In
              </div>
              <div className="text-sm font-semibold text-[#219ebc]">
                {currentMaterial.usedIn}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#023047]/10">
                <span className="font-bold text-[#023047] block mb-1">Testing Protocol</span>
                <span className="text-[#023047]/70">Leachate-free in saltwater and freshwater trials</span>
              </div>
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#023047]/10">
                <span className="font-bold text-[#023047] block mb-1">End-of-Life Path</span>
                <span className="text-[#023047]/70">100% Solterra Loop circular recovery</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solterra Loop Circularity */}
      <section className="bg-[#F4EFEA] py-16 sm:py-20 border-y border-[#023047]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#219ebc]">
              <Recycle className="w-4 h-4" />
              <span>Closed-Loop Lifecycle</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#023047] font-['Outfit']">
              The Solterra Loop
            </h2>
            <p className="text-sm text-[#023047]/70 leading-relaxed">
              We take lifetime responsibility for every product sold—keeping durable outdoor gear out of landfill.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {loopSteps.map((s) => (
              <div
                key={s.step}
                className="bg-white p-6 rounded-2xl border border-[#023047]/10 space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-[#023047] text-white flex items-center justify-center font-black text-sm font-['Outfit']">
                  {s.step}
                </div>
                <h3 className="font-bold text-base text-[#023047] font-['Outfit']">{s.title}</h3>
                <p className="text-xs text-[#023047]/70 leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-[#023047] text-white flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="font-bold text-lg font-['Outfit']">Have pre-loved gear ready for repair or trade-in?</h3>
              <p className="text-xs text-white/75">Request a prepaid return label from our team and claim up to $40 store credit.</p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                onClick={() => {
                  setCurrentTab('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-5 py-3 rounded-xl bg-[#fb8500] hover:bg-[#fb8500]/90 text-white font-bold text-xs transition-colors"
              >
                Start a Loop Return
              </button>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setCurrentTab('products');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-colors"
              >
                Shop Circular Gear
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Calculator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <EcoImpactCalculator />
      </section>

      {/* Eco Score Rubric */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#023047]/10 space-y-6">
          <div className="max-w-2xl space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#219ebc] uppercase tracking-widest">
              <Scale className="w-4 h-4" />
              <span>Scoring Rubric</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#023047] font-['Outfit']">
              How the 1–100 Solterra Eco Score Works
            </h2>
            <p className="text-xs sm:text-sm text-[#023047]/70">
              Products must score 90 or above to qualify for our marketplace.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                title: '1. Material Integrity',
                pts: '40 Points',
                desc: 'Renewable origin, recycled post-consumer mass, PFAS-free finishes, and zero microplastic shed.'
              },
              {
                title: '2. Circularity & Longevity',
                pts: '35 Points',
                desc: 'Modular construction, field repairability, replacement parts, and Loop take-back eligibility.'
              },
              {
                title: '3. Ethical Supply Chain',
                pts: '25 Points',
                desc: 'Fair Trade or B-Corp audited workshops, living wages, and transparent supplier tiers.'
              }
            ].map((item) => (
              <div
                key={item.title}
                className="p-5 bg-[#FAF8F5] rounded-2xl border border-[#023047]/10 space-y-2"
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-sm text-[#023047]">{item.title}</span>
                  <span className="text-xs font-bold text-[#219ebc]">{item.pts}</span>
                </div>
                <p className="text-xs text-[#023047]/70 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Multi-CTA Footer Band */}
      <PageCTA
        eyebrow="Put Values Into Action"
        title="Explore Audited Sustainable Gear & Field Stories"
        description="Shop plastic-free outdoor essentials, read our gear longevity articles, or reach out to our team."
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
