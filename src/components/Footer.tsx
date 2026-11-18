import React from 'react';
import { Sun, Instagram } from 'lucide-react';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentTab }) => {
  const navigateTo = (tab: string) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = [
    { label: 'About', tab: 'about' },
    { label: 'Products', tab: 'products' },
    { label: 'Sustainability', tab: 'sustainability' },
    { label: 'Blog', tab: 'blog' },
    { label: 'Contact', tab: 'contact' },
    { label: 'Privacy Policy', tab: 'privacy' }
  ];

  return (
    <footer className="bg-[#023047] text-[#FAF8F5] border-t border-[#023047]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* Top Row: Brand & Clean Navigation Links */}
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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>Copyright 2026 Solterra. All rights reserved.</p>
          <p className="max-w-xl sm:text-right">
            We acknowledge the Traditional Custodians of country throughout Australia and their continuing connection to land, sea, and community.
          </p>
        </div>
      </div>
    </footer>
  );
};
