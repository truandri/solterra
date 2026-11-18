import React, { useState } from 'react';
import {
  ShoppingBag,
  Heart,
  Search,
  Menu,
  X,
  Sun,
  Globe,
  ChevronDown
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Currency } from '../types';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentTab, setCurrentTab }) => {
  const {
    cartCount,
    wishlist,
    currency,
    setCurrency,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsSearchOpen
  } = useCart();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'products', label: 'Products' },
    { id: 'sustainability', label: 'Sustainability' },
    { id: 'blog', label: 'Blog' },
    { id: 'experiences', label: 'Experiences' },
    { id: 'contact', label: 'Contact' }
  ];

  const currencies: Currency[] = ['AUD', 'USD', 'EUR', 'GBP'];

  const handleNavClick = (id: string) => {
    setCurrentTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#023047]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-[#023047] flex items-center justify-center text-white group-hover:bg-[#219ebc] transition-colors">
              <Sun className="w-5 h-5 text-[#fb8500]" />
            </div>
            <span className="font-extrabold text-xl tracking-wider text-[#023047] uppercase font-['Outfit']">
              SOLTERRA
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive =
                currentTab === link.id ||
                (link.id === 'blog' && currentTab === 'hiking-guide');
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-3.5 py-2 text-sm transition-colors relative ${
                    isActive
                      ? 'text-[#023047] font-bold'
                      : 'text-[#023047]/70 font-medium hover:text-[#023047]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-[#fb8500] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-1.5 sm:space-x-2">
            {/* Subtle Currency Switcher */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
                className="flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-semibold text-[#023047]/70 hover:text-[#023047] hover:bg-[#023047]/5 transition-colors"
                title="Select Currency"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{currency}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {currencyDropdownOpen && (
                <div className="absolute right-0 mt-2 py-1 w-24 bg-white border border-[#023047]/10 rounded-xl shadow-lg z-50">
                  {currencies.map((curr) => (
                    <button
                      key={curr}
                      onClick={() => {
                        setCurrency(curr);
                        setCurrencyDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs hover:bg-[#FAF8F5] transition-colors ${
                        currency === curr ? 'text-[#219ebc] font-bold' : 'text-[#023047]'
                      }`}
                    >
                      {curr}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Search Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2.5 rounded-xl text-[#023047]/80 hover:bg-[#023047]/5 hover:text-[#023047] transition-colors"
              title="Search"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Wishlist Button */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              className="p-2.5 rounded-xl text-[#023047]/80 hover:bg-[#023047]/5 hover:text-[#023047] transition-colors relative"
              title="Wishlist"
            >
              <Heart className="w-4 h-4" />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-3.5 h-3.5 rounded-full bg-[#fb8500] text-white text-[9px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#023047] text-white hover:bg-[#219ebc] transition-colors"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-xs font-bold hidden sm:inline">
                Cart {cartCount > 0 ? `(${cartCount})` : ''}
              </span>
              {cartCount > 0 && (
                <span className="sm:hidden text-xs font-bold">{cartCount}</span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-[#023047] hover:bg-[#023047]/5 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF8F5] border-t border-[#023047]/10 px-4 pt-3 pb-6 space-y-1.5 shadow-lg">
          {navLinks.map((link) => {
            const isActive =
              currentTab === link.id ||
              (link.id === 'blog' && currentTab === 'hiking-guide');
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center justify-between ${
                  isActive
                    ? 'bg-[#023047] text-white'
                    : 'text-[#023047] hover:bg-[#023047]/5'
                }`}
              >
                <span>{link.label}</span>
              </button>
            );
          })}
          <div className="pt-3 mt-2 border-t border-[#023047]/10 flex items-center justify-between px-2">
            <span className="text-xs text-[#023047]/60">Currency</span>
            <div className="flex gap-1.5">
              {currencies.map((curr) => (
                <button
                  key={curr}
                  onClick={() => setCurrency(curr)}
                  className={`px-2 py-1 rounded text-xs font-bold ${
                    currency === curr ? 'bg-[#023047] text-white' : 'text-[#023047]/70'
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
