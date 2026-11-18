import React from 'react';
import { ArrowRight } from 'lucide-react';

interface CTAAction {
  label: string;
  tab: string;
  category?: string;
  variant?: 'primary' | 'secondary' | 'outline';
}

interface PageCTAProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  currentPage: string;
  setCurrentTab: (tab: string) => void;
  setSelectedCategory?: (cat: string) => void;
  actions?: CTAAction[];
}

export const PageCTA: React.FC<PageCTAProps> = ({
  eyebrow = 'Continue Your Journey',
  title = 'Explore Responsible Outdoor Living',
  description = 'Discover audited sustainable gear, explore our transparency standards, or connect with our Australian team.',
  currentPage,
  setCurrentTab,
  setSelectedCategory,
  actions
}) => {
  const navigate = (tab: string, category?: string) => {
    if (category && setSelectedCategory) {
      setSelectedCategory(category);
    }
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const defaultActions: CTAAction[] = [
    { label: 'Shop Sustainable Gear', tab: 'products', category: 'all', variant: 'primary' },
    { label: 'Sustainability Charter', tab: 'sustainability', variant: 'secondary' },
    { label: 'Read the Blog', tab: 'blog', variant: 'outline' },
    { label: 'Contact Us', tab: 'contact', variant: 'outline' }
  ];

  const visibleActions = (actions || defaultActions)
    .filter((action) => action.tab !== currentPage)
    .slice(0, 3);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-[#023047] text-white rounded-3xl p-8 sm:p-12 border border-[#023047]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#8ecae6] block">
              {eyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] text-white leading-tight">
              {title}
            </h2>
            <p className="text-sm text-white/75 leading-relaxed">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {visibleActions.map((action, idx) => {
              const isPrimary = idx === 0 || action.variant === 'primary';
              return (
                <button
                  key={`${action.tab}-${action.label}`}
                  onClick={() => navigate(action.tab, action.category)}
                  className={
                    isPrimary
                      ? 'px-6 py-3.5 rounded-xl bg-[#fb8500] hover:bg-[#fb8500]/90 text-white font-bold text-xs sm:text-sm transition-colors inline-flex items-center gap-2'
                      : 'px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-xs sm:text-sm transition-colors inline-flex items-center gap-2'
                  }
                >
                  <span>{action.label}</span>
                  {isPrimary && <ArrowRight className="w-4 h-4" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
