import React from 'react';
import { Search, Compass, Utensils, HeartPulse, MapPin, X } from 'lucide-react';
import { MainSection } from '../types';

interface NavbarProps {
  activeSection: MainSection | 'all';
  onSelectSection: (section: MainSection | 'all') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onJumpToTalukas: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onSelectSection,
  searchQuery,
  onSearchChange,
  onJumpToTalukas
}) => {
  const navItems: { id: MainSection | 'all'; label: string; icon: React.ReactNode }[] = [
    { id: 'all', label: 'Explore All', icon: <Compass className="w-4 h-4" /> },
    { id: 'tourism', label: 'Tourism & Heritage', icon: <MapPin className="w-4 h-4" /> },
    { id: 'hospitality', label: 'Food, Hotels & Lodges', icon: <Utensils className="w-4 h-4" /> },
    { id: 'hospitals', label: 'Hospitals', icon: <HeartPulse className="w-4 h-4" /> }
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-stone-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-3 gap-3">
          {/* Brand */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => onSelectSection('all')}
              className="flex items-center gap-3 text-left group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1C1917] via-[#0F766E] to-[#B45309] flex items-center justify-center text-amber-100 shadow-sm group-hover:scale-105 transition-transform">
                <span className="font-display text-xl font-bold tracking-tight">B</span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-xl sm:text-2xl font-bold text-stone-900 tracking-tight leading-none">
                    Bidar Explore <span className="text-[#0F766E]">2.0</span>
                  </span>
                  <span className="hidden sm:inline-block text-[10px] uppercase tracking-widest font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                    District Guide
                  </span>
                </div>
                <p className="text-xs text-stone-500 mt-0.5">
                  All 8 Talukas • Tourism, Dining, Stays & Healthcare
                </p>
              </div>
            </button>

            <button
              onClick={onJumpToTalukas}
              className="md:hidden text-xs font-semibold px-3 py-1.5 rounded-lg bg-stone-900 text-white"
            >
              8 Talukas
            </button>
          </div>

          {/* Search & Navigation */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1 md:max-w-2xl md:justify-end">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search forts, temples, biryani, lodges, hospitals..."
                className="w-full pl-9 pr-8 py-2 text-sm bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E] transition-all placeholder:text-stone-400"
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <nav className="flex items-center gap-1 overflow-x-auto scrollbar-hide pb-0.5 sm:pb-0">
              {navItems.map((item) => {
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onSelectSection(item.id)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? 'bg-[#0F766E] text-white shadow-sm'
                        : 'text-stone-600 hover:bg-stone-200/70 hover:text-stone-900'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};
