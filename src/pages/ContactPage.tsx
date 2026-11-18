import React, { useState } from 'react';
import {
  Mail,
  MapPin,
  Phone,
  Send,
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';
import { PageCTA } from '../components/PageCTA';

interface ContactPageProps {
  setCurrentTab: (tab: string) => void;
  setSelectedCategory: (cat: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  setCurrentTab,
  setSelectedCategory
}) => {
  const [activeFormTab, setActiveFormTab] = useState<'support' | 'partner'>('support');
  const [supportSubmitted, setSupportSubmitted] = useState(false);
  const [partnerSubmitted, setPartnerSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [supportForm, setSupportForm] = useState({
    name: '',
    email: '',
    topic: 'Order & Shipping Status',
    message: ''
  });

  const [partnerForm, setPartnerForm] = useState({
    brandName: '',
    website: '',
    contactName: '',
    email: '',
    materialsUsed: '',
    pitch: ''
  });

  const faqs = [
    {
      q: 'How does Solterra verify that products are genuinely sustainable?',
      a: 'We audit every brand across our 5-pillar rubric before onboarding. Products must score 90/100 or higher across renewable materiality, absence of PFAS chemistry, fair labor certifications, and plastic-free packaging.'
    },
    {
      q: 'How does carbon-neutral shipping work across Australia?',
      a: 'Metro ground deliveries use electric courier fleets where available, and 100% of remaining freight emissions are offset via verified Australian native reforestation projects.'
    },
    {
      q: 'How do Solterra Loop repairs and trade-ins work?',
      a: 'If Solterra gear breaks or wears out, send it back to our Byron Bay workshop for complimentary repair or trade it in for up to a $40 credit toward your next expedition piece.'
    },
    {
      q: 'Do all Solterra sunglasses include UV400 protection?',
      a: 'Yes. Every pair of eyewear in our marketplace features certified Category 3 UV400 lenses blocking 99–100% of UVA and UVB rays under harsh Australian sun conditions.'
    },
    {
      q: 'What is your return policy?',
      a: 'We offer a 30-day return window with free carbon-neutral return shipping on unused items in original compostable packaging.'
    }
  ];

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSupportSubmitted(true);
  };

  const handlePartnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPartnerSubmitted(true);
  };

  return (
    <div className="space-y-16 pb-20">
      {/* Clean Hero Header */}
      <section className="bg-[#F4EFEA] pt-14 pb-16 border-b border-[#023047]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#219ebc]">
            <Mail className="w-4 h-4" />
            <span>Contact &amp; Brand Partnerships</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-[#023047] font-['Outfit']">
            We’re Here for the Journey
          </h1>
          <p className="text-sm sm:text-base text-[#023047]/75 leading-relaxed max-w-2xl mx-auto">
            Questions about an order, Solterra Loop repair requests, or ethical brand partnership inquiries—reach our Australian team below.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => {
                setSelectedCategory('all');
                setCurrentTab('products');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3 rounded-xl bg-[#023047] hover:bg-[#219ebc] text-white font-bold text-xs sm:text-sm transition-colors inline-flex items-center gap-2"
            >
              <span>Browse Products</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setCurrentTab('sustainability');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3 rounded-xl bg-white hover:bg-[#FAF8F5] text-[#023047] border border-[#023047]/20 font-bold text-xs sm:text-sm transition-colors"
            >
              Read Sustainability Charter
            </button>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Interactive Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-[#023047]/10 space-y-6">
            <div className="flex bg-[#FAF8F5] p-1.5 rounded-2xl border border-[#023047]/10">
              <button
                onClick={() => setActiveFormTab('support')}
                className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  activeFormTab === 'support'
                    ? 'bg-[#023047] text-white'
                    : 'text-[#023047]/70 hover:text-[#023047]'
                }`}
              >
                Customer Care &amp; Loop Repairs
              </button>
              <button
                onClick={() => setActiveFormTab('partner')}
                className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  activeFormTab === 'partner'
                    ? 'bg-[#023047] text-white'
                    : 'text-[#023047]/70 hover:text-[#023047]'
                }`}
              >
                Brand Partner Application
              </button>
            </div>

            {activeFormTab === 'support' && (
              <div>
                {supportSubmitted ? (
                  <div className="p-8 bg-[#F4EFEA] rounded-2xl text-center space-y-3 border border-[#023047]/10">
                    <CheckCircle2 className="w-8 h-8 text-[#219ebc] mx-auto" />
                    <h3 className="font-bold text-lg text-[#023047] font-['Outfit']">
                      Inquiry Received
                    </h3>
                    <p className="text-xs text-[#023047]/75 max-w-sm mx-auto">
                      Thank you, {supportForm.name || 'explorer'}. Our Byron Bay team responds within 12 business hours.
                    </p>
                    <button
                      onClick={() => setSupportSubmitted(false)}
                      className="text-xs font-bold text-[#219ebc] hover:underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSupportSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-[#023047]/70 uppercase">Name</label>
                        <input
                          type="text"
                          required
                          value={supportForm.name}
                          onChange={(e) => setSupportForm({ ...supportForm, name: e.target.value })}
                          placeholder="Your name"
                          className="w-full mt-1 px-3 py-2.5 rounded-xl border border-[#023047]/20 text-xs focus:ring-1 focus:ring-[#219ebc] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-[#023047]/70 uppercase">Email</label>
                        <input
                          type="email"
                          required
                          value={supportForm.email}
                          onChange={(e) => setSupportForm({ ...supportForm, email: e.target.value })}
                          placeholder="you@example.com"
                          className="w-full mt-1 px-3 py-2.5 rounded-xl border border-[#023047]/20 text-xs focus:ring-1 focus:ring-[#219ebc] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-[#023047]/70 uppercase">Topic</label>
                      <select
                        value={supportForm.topic}
                        onChange={(e) => setSupportForm({ ...supportForm, topic: e.target.value })}
                        className="w-full mt-1 px-3 py-2.5 rounded-xl border border-[#023047]/20 text-xs focus:ring-1 focus:ring-[#219ebc] focus:outline-none"
                      >
                        <option>Order &amp; Shipping Status</option>
                        <option>Solterra Loop Repair Intake</option>
                        <option>Eyewear Sizing &amp; UV400 Question</option>
                        <option>Press &amp; Media Inquiries</option>
                        <option>General Feedback</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-[#023047]/70 uppercase">Message</label>
                      <textarea
                        rows={4}
                        required
                        value={supportForm.message}
                        onChange={(e) => setSupportForm({ ...supportForm, message: e.target.value })}
                        placeholder="How can we help?"
                        className="w-full mt-1 px-3 py-2.5 rounded-xl border border-[#023047]/20 text-xs focus:ring-1 focus:ring-[#219ebc] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-[#023047] hover:bg-[#219ebc] text-white text-xs font-bold transition-colors flex items-center justify-center gap-2"
                    >
                      <span>Send Message</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                )}
              </div>
            )}

            {activeFormTab === 'partner' && (
              <div>
                {partnerSubmitted ? (
                  <div className="p-8 bg-[#F4EFEA] rounded-2xl text-center space-y-3 border border-[#023047]/10">
                    <CheckCircle2 className="w-8 h-8 text-[#219ebc] mx-auto" />
                    <h3 className="font-bold text-lg text-[#023047] font-['Outfit']">
                      Brand Application Received
                    </h3>
                    <p className="text-xs text-[#023047]/75 max-w-sm mx-auto">
                      Our curation board reviews submissions weekly against our 5-pillar sustainability charter.
                    </p>
                    <button
                      onClick={() => setPartnerSubmitted(false)}
                      className="text-xs font-bold text-[#219ebc] hover:underline"
                    >
                      Submit another brand
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handlePartnerSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-[#023047]/70 uppercase">Brand Name</label>
                        <input
                          type="text"
                          required
                          value={partnerForm.brandName}
                          onChange={(e) => setPartnerForm({ ...partnerForm, brandName: e.target.value })}
                          placeholder="e.g. Pacific BioThread"
                          className="w-full mt-1 px-3 py-2.5 rounded-xl border border-[#023047]/20 text-xs focus:ring-1 focus:ring-[#219ebc] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-[#023047]/70 uppercase">Website</label>
                        <input
                          type="url"
                          required
                          value={partnerForm.website}
                          onChange={(e) => setPartnerForm({ ...partnerForm, website: e.target.value })}
                          placeholder="https://..."
                          className="w-full mt-1 px-3 py-2.5 rounded-xl border border-[#023047]/20 text-xs focus:ring-1 focus:ring-[#219ebc] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-[#023047]/70 uppercase">Contact Name</label>
                        <input
                          type="text"
                          required
                          value={partnerForm.contactName}
                          onChange={(e) => setPartnerForm({ ...partnerForm, contactName: e.target.value })}
                          placeholder="Founder / Lead"
                          className="w-full mt-1 px-3 py-2.5 rounded-xl border border-[#023047]/20 text-xs focus:ring-1 focus:ring-[#219ebc] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-[#023047]/70 uppercase">Work Email</label>
                        <input
                          type="email"
                          required
                          value={partnerForm.email}
                          onChange={(e) => setPartnerForm({ ...partnerForm, email: e.target.value })}
                          placeholder="contact@brand.com"
                          className="w-full mt-1 px-3 py-2.5 rounded-xl border border-[#023047]/20 text-xs focus:ring-1 focus:ring-[#219ebc] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-[#023047]/70 uppercase">Primary Materials</label>
                      <input
                        type="text"
                        required
                        value={partnerForm.materialsUsed}
                        onChange={(e) => setPartnerForm({ ...partnerForm, materialsUsed: e.target.value })}
                        placeholder="e.g. Bio-Acetate, Recycled Nylon, Organic Hemp"
                        className="w-full mt-1 px-3 py-2.5 rounded-xl border border-[#023047]/20 text-xs focus:ring-1 focus:ring-[#219ebc] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-[#023047]/70 uppercase">Sustainability Mission</label>
                      <textarea
                        rows={3}
                        required
                        value={partnerForm.pitch}
                        onChange={(e) => setPartnerForm({ ...partnerForm, pitch: e.target.value })}
                        placeholder="Tell us about your materials and ethical production..."
                        className="w-full mt-1 px-3 py-2.5 rounded-xl border border-[#023047]/20 text-xs focus:ring-1 focus:ring-[#219ebc] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-[#fb8500] hover:bg-[#fb8500]/90 text-white text-xs font-bold transition-colors"
                    >
                      Submit Brand for Review
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>

          {/* Right Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#023047] text-white rounded-3xl p-8 space-y-6">
              <h2 className="text-xl font-bold font-['Outfit']">Solterra Head Basecamp</h2>

              <div className="space-y-4 text-xs text-white/80">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#8ecae6] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">Byron Bay Flagship &amp; Repair Lab</strong>
                    <span>14 Fletcher Street, Byron Bay NSW 2481, Australia</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#8ecae6] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">Email</strong>
                    <span>hello@solterra.eco</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#8ecae6] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">Phone</strong>
                    <span>+61 (02) 8004 9281 (Mon–Fri 9am–5pm AEST)</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 text-xs text-white/75 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#8ecae6]" />
                <span>Australian Owned • Plastic-Free Fulfillment</span>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-[#023047]/10 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#219ebc]">
                Stockists &amp; Loop Drop-Off Hubs
              </h3>
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                {[
                  { city: 'Melbourne', hub: 'Fitzroy Trail Collective' },
                  { city: 'Sydney', hub: 'Manly Beach Outpost' },
                  { city: 'Hobart', hub: 'Salamanca Port Gear' },
                  { city: 'Perth', hub: 'Fremantle Coastal Hub' }
                ].map((loc) => (
                  <div key={loc.city} className="p-3 bg-[#FAF8F5] rounded-xl">
                    <strong className="text-[#023047] block">{loc.city}</strong>
                    <span className="text-[#023047]/65 text-[11px]">{loc.hub}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-[#023047]/10 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-[#219ebc] uppercase tracking-widest">
              Support
            </span>
            <h2 className="text-3xl font-extrabold text-[#023047] font-['Outfit']">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="border border-[#023047]/10 rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full text-left p-5 bg-[#FAF8F5] hover:bg-[#F4EFEA] flex items-center justify-between font-bold text-sm text-[#023047] transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#219ebc] transition-transform shrink-0 ml-2 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="p-5 bg-white text-xs sm:text-sm text-[#023047]/75 leading-relaxed border-t border-[#023047]/10">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Multi-CTA Footer Band */}
      <PageCTA
        eyebrow="Keep Exploring"
        title="Discover More Solterra Resources"
        description="Shop sustainable products, review our impact metrics, or read our latest field guides."
        currentPage="contact"
        setCurrentTab={setCurrentTab}
        setSelectedCategory={setSelectedCategory}
        actions={[
          { label: 'Shop Products', tab: 'products', category: 'all', variant: 'primary' },
          { label: 'Our Sustainability', tab: 'sustainability', variant: 'secondary' },
          { label: 'Read the Blog', tab: 'blog', variant: 'outline' }
        ]}
      />
    </div>
  );
};
