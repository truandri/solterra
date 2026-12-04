import React, { useState } from 'react';
import { Sun, Instagram, CheckCircle2 } from 'lucide-react';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentTab }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const navigateTo = (tab: string) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const footerLinks = [
    { label: 'About', tab: 'about' },
    { label: 'Products', tab: 'products' },
    { label: 'Sustainability', tab: 'sustainability' },
    { label: 'Blog', tab: 'blog' },
    { label: 'Contact', tab: 'contact' },
    { label: 'Privacy Policy', tab: 'privacy' },
    { label: 'Terms and Conditions', tab: 'terms' }
  ];

  return (
    <footer className="bg-[#023047] text-[#FAF8F5] border-t border-[#023047]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Email Marketing Signup */}
        <div className="pb-10 border-b border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h3 className="text-xl sm:text-2xl font-extrabold font-['Outfit'] text-white">
              Join the Solterra Explorer Community
            </h3>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
              Monthly outdoor inspiration, sustainability tips, and product releases.
            </p>
          </div>

          <div className="w-full lg:w-auto lg:min-w-[400px]">
            {subscribed ? (
              <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-xs sm:text-sm text-white">
                <CheckCircle2 className="w-4 h-4 text-[#8ecae6] shrink-0" />
                <span>You&apos;re subscribed to the Solterra Explorer Community.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  aria-label="Email Address"
                  className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/55 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#219ebc]"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#fb8500] hover:bg-[#fb8500]/90 text-white font-bold text-xs sm:text-sm transition-colors shrink-0"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Brand & Clean Navigation Links */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-white/10">
          {/* Brand */}
          <div className="space-y-2 max-w-sm">
            <button
              onClick={() => navigateTo('home')}
              className="flex items-center gap-2.5 text-left focus:outline-none"
            >
              <div className="w-8 h-8 rounded-lg bg-[#219ebc]/20 flex items-center justify-center">
                <Sun className="w-4 h-4 text-[#fb8500]" />
              </div>
              <span className="font-extrabold text-lg tracking-wider uppercase font-['Outfit'] text-white">
                SOLTERRA
              </span>
            </button>
            <p className="text-xs text-white/65 leading-relaxed">
              Sustainable outdoor lifestyle marketplace connecting conscious adventurers with ethical brands, UV400 eyewear, and travel essentials.
            </p>
          </div>

          {/* Required Navigation + Instagram */}
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            {footerLinks.map((link) => (
              <button
                key={link.tab}
                onClick={() => navigateTo(link.tab)}
                className="text-white/80 hover:text-white transition-colors font-medium"
              >
                {link.label}
              </button>
            ))}

            <a
              href="https://instagram.com/solterra.outdoor"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-white/80 hover:text-white transition-colors font-medium"
            >
              <Instagram className="w-4 h-4 text-[#8ecae6]" />
              <span>Instagram</span>
            </a>
          </nav>
        </div>

        {/* Bottom Row: Copyright & Acknowledgement */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/60">
            <p>Copyright 2026 Solterra. All rights reserved.</p>
            <p className="max-w-xl sm:text-right">
              We acknowledge the Traditional Custodians of country throughout Australia and their continuing connection to land, sea, and community.
            </p>
          </div>
          <p className="pt-4 border-t border-white/10 text-xs text-white/55 leading-relaxed">
            This website is a student-created prototype developed for an academic assessment at Flinders University. The business, products and services presented are fictional and are not available for purchase or commercial engagement. This website is intended for educational purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
};
