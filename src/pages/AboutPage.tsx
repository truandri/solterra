import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { PageCTA } from '../components/PageCTA';

import aboutExpeditionImg from '../assets/images/about_ocean_kayak_1794960746281.jpg';
import avatarJulian from '../assets/images/blog_hiking_uv400_1794960747927.jpg';
import avatarMaya from '../assets/images/prod_storm_anorak_1794960751441.jpg';
import avatarFinnigan from '../assets/images/blog_gear_care_1794960749398.jpg';

interface AboutPageProps {
  setCurrentTab: (tab: string) => void;
  setSelectedCategory: (cat: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ setCurrentTab, setSelectedCategory }) => {
  const team = [
    {
      name: 'Dr. Julian Thorne',
      role: 'Co-Founder & Marine Impact Lead',
      bio: 'Former Great Barrier Reef coral researcher focused on eliminating microplastic shed from outdoor gear.',
      image: avatarJulian
    },
    {
      name: 'Maya Henderson',
      role: 'Co-Founder & Head of Curation',
      bio: 'Tasmanian alpine guide and circular materials engineer who has field-tested equipment across 40+ countries.',
      image: avatarMaya
    },
    {
      name: 'Finnigan O’Reilly',
      role: 'Director of the Solterra Loop Lab',
      bio: 'Master gear restoration craftsman keeping bags, hardware, and eyewear in backcountry service for decades.',
      image: avatarFinnigan
    }
  ];

  const charterPillars = [
    {
      num: '01',
      title: 'Zero Single-Use Plastics',
      desc: '100% plastic-free packaging from factory to doorstep using compostable or FSC recycled mailers.'
    },
    {
      num: '02',
      title: 'Verified Bio-Materiality',
      desc: 'Plant bio-acetate, non-mulesed merino, organic hemp, or certified recovered ocean polymers.'
    },
    {
      num: '03',
      title: 'Living Wage Guarantee',
      desc: 'Transparent artisan contracts, living wages, and audited safe working conditions across supplier tiers.'
    },
    {
      num: '04',
      title: 'Repairability & Warranty',
      desc: 'Modular construction with replacement parts and circular trade-in through the Solterra Loop.'
    },
    {
      num: '05',
      title: 'Carbon-Offset Delivery',
      desc: 'Freight emissions measured and offset through Australian biodiversity and mangrove restoration.'
    }
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Clean Hero Header */}
      <section className="bg-[#F4EFEA] pt-14 pb-16 border-b border-[#023047]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#219ebc]">
            About Solterra
          </span>

          <h1 className="text-4xl sm:text-6xl font-black text-[#023047] font-['Outfit'] tracking-tight leading-tight">
            Built for Adventure. <br />
            <span className="text-[#219ebc]">Rooted in Responsibility.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#023047]/75 leading-relaxed max-w-2xl mx-auto">
            Born on the coastal headlands of Byron Bay, Solterra solves a modern outdoor paradox: connecting explorers with high-performance gear free from unnecessary petroleum plastics and forever chemicals.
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
              <span>Explore Products</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setCurrentTab('sustainability');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-[#FAF8F5] text-[#023047] border border-[#023047]/20 font-bold text-xs sm:text-sm transition-colors"
            >
              View Impact Ledger
            </button>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#023047]/10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#219ebc]">
              Our North Star
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#023047] font-['Outfit']">
              Premium Outdoor Gear Without the Ecological Cost
            </h2>
            <p className="text-sm sm:text-base text-[#023047]/75 leading-relaxed">
              Functional engineering, timeless style, and environmental stewardship belong together.
            </p>

            <div className="space-y-4 pt-2">
              {[
                {
                  title: 'Zero Petroleum Eyewear Mandate',
                  desc: 'Plant-based bio-acetate and rescued marine plastics instead of disposable petroleum frames.'
                },
                {
                  title: 'Upcycled Sailcloth & Marine Textiles',
                  desc: 'Transforming retired yacht sails into weatherproof duffels and travel packs.'
                },
                {
                  title: '1% For The Wild Commitment',
                  desc: 'Direct annual funding for Australian native forest regeneration and coral rescue.'
                }
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#219ebc] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-sm text-[#023047]">{item.title}</h3>
                    <p className="text-xs text-[#023047]/70 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#023047] relative">
              <img
                src={aboutExpeditionImg}
                alt="Solterra expedition testing in ocean kayaks"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#023047]/65 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 text-white text-xs font-semibold">
                Field testing off Wilsons Promontory, Victoria
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Pillar Maker Charter */}
      <section className="bg-[#023047] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#8ecae6]">
              Quality Assurance
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit']">
              The 5-Pillar Maker Charter
            </h2>
            <p className="text-sm text-white/75">
              Every brand on Solterra passes our five-part sustainability and durability protocol.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {charterPillars.map((pillar) => (
              <div
                key={pillar.num}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3"
              >
                <div className="text-xl font-black text-[#8ecae6] font-['Outfit']">{pillar.num}</div>
                <h3 className="font-bold text-base text-white">{pillar.title}</h3>
                <p className="text-xs text-white/70 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#219ebc]">
            Our Team
          </span>
          <h2 className="text-3xl font-extrabold text-[#023047] font-['Outfit']">
            Curators &amp; Environmental Stewards
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {team.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-2xl border border-[#023047]/10 p-6 text-center space-y-4"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-20 h-20 rounded-full object-cover object-top mx-auto border border-[#023047]/15"
              />
              <div>
                <h3 className="font-bold text-lg text-[#023047] font-['Outfit']">{member.name}</h3>
                <p className="text-xs font-semibold text-[#219ebc] uppercase tracking-wider mt-0.5">
                  {member.role}
                </p>
              </div>
              <p className="text-xs text-[#023047]/70 leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Unified Multi-CTA Band */}
      <PageCTA
        eyebrow="Continue Exploring"
        title="Ready to Upgrade Your Outdoor Kit?"
        description="Browse our audited catalog, read our sustainability report, or apply to become an ethical brand partner."
        currentPage="about"
        setCurrentTab={setCurrentTab}
        setSelectedCategory={setSelectedCategory}
        actions={[
          { label: 'Shop Products', tab: 'products', category: 'all', variant: 'primary' },
          { label: 'Read Sustainability', tab: 'sustainability', variant: 'secondary' },
          { label: 'Partner With Us', tab: 'contact', variant: 'outline' }
        ]}
      />
    </div>
  );
};
