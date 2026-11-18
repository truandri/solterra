import React, { useState } from 'react';
import {
  Compass,
  MapPin,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Check,
  X
} from 'lucide-react';
import { EXPERIENCES } from '../data/experiences';
import { useCart } from '../context/CartContext';
import { Experience } from '../types';
import { PageCTA } from '../components/PageCTA';

interface ExperiencesPageProps {
  setCurrentTab: (tab: string) => void;
  setSelectedCategory: (cat: string) => void;
}

export const ExperiencesPage: React.FC<ExperiencesPageProps> = ({
  setCurrentTab,
  setSelectedCategory
}) => {
  const { formatPrice } = useCart();
  const [selectedExp, setSelectedExp] = useState<Experience | null>(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    partySize: '2 Explorers',
    date: '2026-11-20'
  });

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingConfirmed(true);
    setTimeout(() => {
      setBookingConfirmed(false);
      setSelectedExp(null);
    }, 3000);
  };

  return (
    <div className="space-y-16 pb-20">
      {/* Clean Header */}
      <section className="bg-[#F4EFEA] pt-14 pb-16 border-b border-[#023047]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#219ebc]">
            <Compass className="w-4 h-4" />
            <span>Curated Low-Impact Expeditions</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-[#023047] font-['Outfit']">
            Australian Eco-Adventures
          </h1>
          <p className="text-sm sm:text-base text-[#023047]/75 leading-relaxed max-w-2xl mx-auto">
            Guided small-group expeditions led by marine ecologists and alpine guides. 100% single-use plastic free and carbon-offset.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => {
                setSelectedCategory('outdoor-gear');
                setCurrentTab('products');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3 rounded-xl bg-[#023047] hover:bg-[#219ebc] text-white font-bold text-xs sm:text-sm transition-colors inline-flex items-center gap-2"
            >
              <span>Shop Expedition Gear</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setCurrentTab('sustainability');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3 rounded-xl bg-white hover:bg-[#FAF8F5] text-[#023047] border border-[#023047]/20 font-bold text-xs sm:text-sm transition-colors"
            >
              Our Leave-No-Trace Charter
            </button>
          </div>
        </div>
      </section>

      {/* Experiences List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {EXPERIENCES.map((exp) => (
          <div
            key={exp.id}
            className="bg-white rounded-3xl border border-[#023047]/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto overflow-hidden bg-[#F4EFEA] relative">
              <img
                src={exp.image}
                alt={exp.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-lg text-xs font-bold bg-[#023047] text-white inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#8ecae6]" />
                <span>{exp.location.split(',')[0]}</span>
              </span>
            </div>

            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#023047]/65">
                  <span className="font-bold text-[#219ebc]">{exp.duration}</span>
                  <span>•</span>
                  <span>{exp.difficulty}</span>
                  <span>•</span>
                  <span>{exp.groupSize}</span>
                </div>

                <h2 className="text-xl sm:text-2xl font-extrabold text-[#023047] font-['Outfit']">
                  {exp.title}
                </h2>

                <p className="text-sm text-[#023047]/75 leading-relaxed">
                  {exp.description}
                </p>

                <div className="space-y-2 pt-2">
                  <h3 className="text-xs font-bold text-[#023047] uppercase tracking-wider">
                    Highlights
                  </h3>
                  <ul className="space-y-1.5 text-xs text-[#023047]/80">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#219ebc] mt-0.5 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-[#023047]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-[#023047]/60">Starting from</span>
                  <div className="text-2xl font-black text-[#023047] font-['Outfit']">
                    {formatPrice(exp.price)}{' '}
                    <span className="text-xs font-normal text-[#023047]/60">/ explorer</span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedExp(exp)}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#023047] hover:bg-[#219ebc] text-white text-xs font-bold transition-colors flex items-center justify-center gap-2"
                >
                  <span>Reserve Expedition</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Multi-CTA Footer Band */}
      <PageCTA
        eyebrow="Gear Up Before You Go"
        title="Prepare for Your Next Australian Trail"
        description="Read our hiking and UV400 eyewear guide, shop audited travel packs, or ask our coordinators about group trips."
        currentPage="experiences"
        setCurrentTab={setCurrentTab}
        setSelectedCategory={setSelectedCategory}
        actions={[
          { label: 'Shop Travel Gear', tab: 'products', category: 'travel-essentials', variant: 'primary' },
          { label: 'Hiking & UV400 Guide', tab: 'hiking-guide', variant: 'secondary' },
          { label: 'Contact Coordinators', tab: 'contact', variant: 'outline' }
        ]}
      />

      {/* Booking Modal */}
      {selectedExp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setSelectedExp(null)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
          />

          <div className="relative bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#023047]/10 z-10 space-y-6">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#219ebc]">
                  Reserve Eco-Experience
                </span>
                <h3 className="text-xl font-black text-[#023047] font-['Outfit'] mt-0.5">
                  {selectedExp.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedExp(null)}
                className="p-1.5 text-[#023047]/60 hover:text-[#023047]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {bookingConfirmed ? (
              <div className="p-6 bg-[#F4EFEA] rounded-2xl text-center space-y-2 border border-[#023047]/10">
                <Check className="w-8 h-8 text-[#219ebc] mx-auto" />
                <h4 className="font-bold text-[#023047] text-base">Expedition Reserved</h4>
                <p className="text-xs text-[#023047]/75">
                  Our coordinator has sent trip notes and your packing checklist to your email.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBook} className="space-y-4">
                <div>
                  <label className="text-[11px] font-bold text-[#023047]/70 uppercase">Explorer Name</label>
                  <input
                    type="text"
                    required
                    value={bookingForm.name}
                    onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full mt-1 px-3 py-2.5 rounded-xl border border-[#023047]/20 text-xs focus:outline-none focus:ring-1 focus:ring-[#219ebc]"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-[#023047]/70 uppercase">Email Address</label>
                  <input
                    type="email"
                    required
                    value={bookingForm.email}
                    onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full mt-1 px-3 py-2.5 rounded-xl border border-[#023047]/20 text-xs focus:outline-none focus:ring-1 focus:ring-[#219ebc]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-bold text-[#023047]/70 uppercase">Party Size</label>
                    <select
                      value={bookingForm.partySize}
                      onChange={(e) => setBookingForm({ ...bookingForm, partySize: e.target.value })}
                      className="w-full mt-1 px-3 py-2.5 rounded-xl border border-[#023047]/20 text-xs focus:outline-none focus:ring-1 focus:ring-[#219ebc]"
                    >
                      <option>1 Explorer</option>
                      <option>2 Explorers</option>
                      <option>4 Explorers</option>
                      <option>Small Group (6-8)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#023047]/70 uppercase">Preferred Date</label>
                    <input
                      type="date"
                      required
                      value={bookingForm.date}
                      onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                      className="w-full mt-1 px-3 py-2.5 rounded-xl border border-[#023047]/20 text-xs focus:outline-none focus:ring-1 focus:ring-[#219ebc]"
                    />
                  </div>
                </div>

                <div className="p-3 bg-[#FAF8F5] rounded-xl text-[11px] text-[#023047]/70 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#219ebc] shrink-0" />
                  <span>Free cancellation up to 14 days prior. Carbon-offset guaranteed.</span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#023047] hover:bg-[#219ebc] text-white text-xs font-bold transition-colors"
                >
                  Confirm Reservation ({formatPrice(selectedExp.price)})
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
