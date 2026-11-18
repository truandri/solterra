import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { PageCTA } from '../components/PageCTA';

interface PrivacyPolicyPageProps {
  setCurrentTab: (tab: string) => void;
  setSelectedCategory: (cat: string) => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({
  setCurrentTab,
  setSelectedCategory
}) => {
  const sections = [
    {
      title: '1. Information We Collect',
      body: 'When you browse Solterra, place an order, or submit a customer care or brand partnership inquiry, we collect only the information necessary to fulfill your request—such as your name, email address, shipping destination, and order preferences.'
    },
    {
      title: '2. How We Use Your Information',
      body: 'Your details are used strictly to process orders, coordinate carbon-neutral deliveries, administer Solterra Loop repairs and trade-ins, and respond to direct inquiries. We never sell, rent, or broker customer data to third-party advertisers.'
    },
    {
      title: '3. Cookies & Analytics',
      body: 'Solterra uses minimal essential storage for your shopping cart, wishlist, and currency preference, alongside privacy-conscious site analytics to improve trail guides and product discovery. You may adjust cookie preferences in your browser settings at any time.'
    },
    {
      title: '4. Data Security & Retention',
      body: 'All checkout and communication flows adhere to Australian Privacy Principles (APPs). Order records are retained only as long as required for lifetime warranty verification, Loop repair eligibility, and statutory obligations.'
    },
    {
      title: '5. Your Rights & Contact',
      body: 'You may request access to, correction of, or deletion of your personal information at any time by contacting our Byron Bay team at hello@solterra.eco or via our Contact page.'
    }
  ];

  return (
    <div className="space-y-16 pb-20">
      <section className="bg-[#F4EFEA] pt-14 pb-16 border-b border-[#023047]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#219ebc]">
            <ShieldCheck className="w-4 h-4" />
            <span>Legal &amp; Trust</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-[#023047] font-['Outfit']">
            Privacy Policy
          </h1>
          <p className="text-sm sm:text-base text-[#023047]/75 leading-relaxed">
            Effective 2026 • Solterra Outdoor Marketplace respects your privacy and handles personal information in accordance with the Australian Privacy Act 1988.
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
        title="Questions About Your Privacy or Gear?"
        description="Explore our audited sustainable collection, review our transparency ledger, or message our team directly."
        currentPage="privacy"
        setCurrentTab={setCurrentTab}
        setSelectedCategory={setSelectedCategory}
      />
    </div>
  );
};
