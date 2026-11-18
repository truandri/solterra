import React from 'react';
import { FileText } from 'lucide-react';
import { PageCTA } from '../components/PageCTA';

interface TermsPageProps {
  setCurrentTab: (tab: string) => void;
  setSelectedCategory: (cat: string) => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({
  setCurrentTab,
  setSelectedCategory
}) => {
  const sections = [
    {
      title: '1. Marketplace Overview',
      body: 'Solterra Outdoor Marketplace provides curated sustainable outdoor gear, eco-friendly eyewear, travel essentials, and guided Australian eco-adventures. By accessing or purchasing through our site, you agree to these Terms and Conditions.'
    },
    {
      title: '2. Orders, Pricing & Availability',
      body: 'All prices are displayed in your selected currency (AUD default) and include applicable Australian GST where stated. Product availability is subject to ethical small-batch production runs with our partner makers.'
    },
    {
      title: '3. Carbon-Neutral Shipping & Returns',
      body: 'Orders ship in 100% plastic-free, compostable, or FSC-certified packaging via carbon-offset couriers. Unused items in original condition may be returned within 30 days of delivery.'
    },
    {
      title: '4. Solterra Loop Repairs & Trade-Ins',
      body: 'Eligible Solterra products qualify for complimentary repair assessment or Solterra Loop trade-in store credit subject to item inspection by our Byron Bay restoration workshop.'
    },
    {
      title: '5. Intellectual Property & Governing Law',
      body: 'All Solterra content, guides, photography, and original trademarks remain the property of Solterra. These terms are governed by the laws of New South Wales, Australia.'
    }
  ];

  return (
    <div className="space-y-16 pb-20">
      <section className="bg-[#F4EFEA] pt-14 pb-16 border-b border-[#023047]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#219ebc]">
            <FileText className="w-4 h-4" />
            <span>Legal &amp; Trust</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-[#023047] font-['Outfit']">
            Terms and Conditions
          </h1>
          <p className="text-sm sm:text-base text-[#023047]/75 leading-relaxed">
            Effective 2026 • Please review the terms governing orders, Solterra Loop returns, and use of the Solterra marketplace.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {sections.map((sec) => (
          <div
            key={sec.title}
            className="bg-white rounded-2xl p-6 sm:p-8 border border-[#023047]/10 space-y-2"
          >
            <h2 className="text-lg sm:text-xl font-bold text-[#023047] font-['Outfit']">
              {sec.title}
            </h2>
            <p className="text-sm text-[#023047]/75 leading-relaxed">
              {sec.body}
            </p>
          </div>
        ))}
      </section>

      <PageCTA
        eyebrow="Next Steps"
        title="Need Help With an Order or Return?"
        description="Explore our curated sustainable products, review our environmental charter, or contact our customer care team."
        currentPage="terms"
        setCurrentTab={setCurrentTab}
        setSelectedCategory={setSelectedCategory}
      />
    </div>
  );
};
