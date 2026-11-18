import React, { useState, useEffect, useCallback } from 'react';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ArticleReaderModal } from './components/ArticleReaderModal';
import { CheckoutModal } from './components/CheckoutModal';
import { QuickSearchModal } from './components/QuickSearchModal';

import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { AboutPage } from './pages/AboutPage';
import { SustainabilityPage } from './pages/SustainabilityPage';
import { BlogPage } from './pages/BlogPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { ContactPage } from './pages/ContactPage';
import { HikingGearGuidePage } from './pages/HikingGearGuidePage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';

const DEFAULT_META = {
  title: 'Solterra | Sustainable Outdoor Lifestyle Marketplace & Travel Essentials',
  description:
    'Solterra is a curated eco-friendly outdoor lifestyle marketplace connecting conscious adventurers with ethical outdoor brands, sustainable travel essentials, eco eyewear, and low-impact gear.',
  keywords:
    'sustainable travel essentials, ethical outdoor brands, outdoor lifestyle accessories, travel accessories Australia, outdoor lifestyle brand, eco-friendly eyewear, sustainable lifestyle products, adventure travel gear, quality travel accessories, Eco adventure marketplace',
  ogTitle: 'Solterra | Sustainable Outdoor Lifestyle Marketplace',
  ogDescription:
    'Premium outdoor lifestyle products that combine style, functionality, and sustainability for modern explorers.'
};

const HIKING_GUIDE_META = {
  title: 'Eco-Friendly UV400 Sunglasses for Hiking | Sustainable Australian Brands',
  description:
    'Discover eco-friendly UV400 sunglasses, sustainable Australian eyewear brands, and hiking gear essentials that protect your eyes and the environment on every adventure.',
  keywords:
    'environmentally friendly sunglasses UV400, eco friendly sunglasses Australia, sustainable sunglasses brands, UV protection sunglasses, hiking sunglasses Australia, best sunglasses for hiking, sustainable travel gear, eco friendly hiking backpack, outdoor sunglasses UV400',
  ogTitle: 'Eco-Friendly UV400 Sunglasses for Hiking | Sustainable Australian Brands',
  ogDescription:
    'Discover eco-friendly UV400 sunglasses, sustainable Australian eyewear brands, and hiking gear essentials that protect your eyes and the environment on every adventure.'
};

const TAB_TO_HASH: Record<string, string> = {
  home: '#/',
  products: '#/products',
  about: '#/about',
  sustainability: '#/sustainability',
  blog: '#/blog',
  experiences: '#/experiences',
  contact: '#/contact',
  privacy: '#/privacy-policy',
  terms: '#/terms-and-conditions',
  'hiking-guide': '#/blog/eco-friendly-hiking-backpacks-uv400-sunglasses'
};

function getTabFromHash(): string {
  const hash = window.location.hash;
  if (hash === '#/blog/eco-friendly-hiking-backpacks-uv400-sunglasses') return 'hiking-guide';
  if (hash === '#/products') return 'products';
  if (hash === '#/about') return 'about';
  if (hash === '#/sustainability') return 'sustainability';
  if (hash === '#/blog') return 'blog';
  if (hash === '#/experiences') return 'experiences';
  if (hash === '#/contact') return 'contact';
  if (hash === '#/privacy-policy') return 'privacy';
  if (hash === '#/terms-and-conditions') return 'terms';
  return 'home';
}

function updateMetaTag(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

export function SolterraApp() {
  const [currentTab, setCurrentTabState] = useState<string>(() => getTabFromHash());
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const setCurrentTab = useCallback((tab: string) => {
    setCurrentTabState(tab);
    const targetHash = TAB_TO_HASH[tab] || '#/';
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentTabState(getTabFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, []);

  useEffect(() => {
    const meta = currentTab === 'hiking-guide' ? HIKING_GUIDE_META : DEFAULT_META;
    document.title = meta.title;
    updateMetaTag('meta[name="description"]', meta.description);
    updateMetaTag('meta[name="keywords"]', meta.keywords);
    updateMetaTag('meta[property="og:title"]', meta.ogTitle);
    updateMetaTag('meta[property="og:description"]', meta.ogDescription);
  }, [currentTab]);

  const renderCurrentPage = () => {
    switch (currentTab) {
      case 'home':
        return (
          <HomePage
            setCurrentTab={setCurrentTab}
            setSelectedCategory={setSelectedCategory}
          />
        );
      case 'products':
        return (
          <ProductsPage
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            setCurrentTab={setCurrentTab}
          />
        );
      case 'about':
        return (
          <AboutPage
            setCurrentTab={setCurrentTab}
            setSelectedCategory={setSelectedCategory}
          />
        );
      case 'sustainability':
        return (
          <SustainabilityPage
            setCurrentTab={setCurrentTab}
            setSelectedCategory={setSelectedCategory}
          />
        );
      case 'blog':
        return (
          <BlogPage
            setCurrentTab={setCurrentTab}
            setSelectedCategory={setSelectedCategory}
          />
        );
      case 'hiking-guide':
        return (
          <HikingGearGuidePage
            setCurrentTab={setCurrentTab}
            setSelectedCategory={setSelectedCategory}
          />
        );
      case 'experiences':
        return (
          <ExperiencesPage
            setCurrentTab={setCurrentTab}
            setSelectedCategory={setSelectedCategory}
          />
        );
      case 'contact':
        return (
          <ContactPage
            setCurrentTab={setCurrentTab}
            setSelectedCategory={setSelectedCategory}
          />
        );
      case 'privacy':
        return (
          <PrivacyPolicyPage
            setCurrentTab={setCurrentTab}
            setSelectedCategory={setSelectedCategory}
          />
        );
      case 'terms':
        return (
          <TermsPage
            setCurrentTab={setCurrentTab}
            setSelectedCategory={setSelectedCategory}
          />
        );
      default:
        return (
          <HomePage
            setCurrentTab={setCurrentTab}
            setSelectedCategory={setSelectedCategory}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#023047] font-sans antialiased selection:bg-[#8ecae6] selection:text-[#023047]">
      {/* Global Header */}
      <Header currentTab={currentTab} setCurrentTab={setCurrentTab} />

      {/* Main Page Content */}
      <main className="flex-1">
        {renderCurrentPage()}
      </main>

      {/* Global Footer rendered on every page */}
      <Footer setCurrentTab={setCurrentTab} />

      {/* Global Modals & Drawers */}
      <CartDrawer />
      <WishlistDrawer />
      <ProductDetailModal />
      <ArticleReaderModal />
      <CheckoutModal />
      <QuickSearchModal onNavigateTab={setCurrentTab} />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <SolterraApp />
    </CartProvider>
  );
}
