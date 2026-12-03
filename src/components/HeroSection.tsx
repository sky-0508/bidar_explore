import React from 'react';
import { Landmark, Sparkles, UtensilsCrossed, Building2, ArrowDown } from 'lucide-react';
import { MainSection } from '../types';

interface HeroSectionProps {
  totalTourism: number;
  totalHospitality: number;
  totalHospitals: number;
  onQuickExplore: (section: MainSection | 'all') => void;
  onJumpToTalukas: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  totalTourism,
  totalHospitality,
  totalHospitals,
  onQuickExplore,
  onJumpToTalukas
}) => {
  return (
    <section className="relative overflow-hidden bg-[#181512] text-white">
      {/* Background image with rich Deccan gradient overlay */}
      <div className="absolute inset-0">
        <img
          src="/images/places/bidar-fort.jpg"
          alt="Bidar Fort complex on the Deccan plateau"
          className="w-full h-full object-cover opacity-45 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#14110F]/95 via-[#181512]/80 to-[#0F766E]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#181512] via-transparent to-black/30" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-200 text-xs font-semibold tracking-wide uppercase mb-5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Kalyana-Karnataka • Official District Explorer</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-stone-50">
            Discover Bidar District: <br className="hidden sm:block" />
            <span className="text-amber-300 italic font-semibold">
              Forts, Sacred Shrines & Local Hospitality
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-stone-300 leading-relaxed max-w-2xl">
            From 15th-century Bahmani citadels, Gurudwara Nanak Jhira Sahib, and Chalukyan stone
            marvels to GI-tagged Bidriware, top restaurants, hotels, lodges, and hospitals across
            all <strong className="text-white">8 Talukas</strong> of Bidar District.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => onQuickExplore('tourism')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold text-sm shadow-lg shadow-amber-900/30 transition-all cursor-pointer"
            >
              <Landmark className="w-4 h-4" />
              <span>Explore Tourist & Historical Sites</span>
            </button>
            <button
              onClick={() => onQuickExplore('hospitality')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0F766E] hover:bg-[#0D9488] text-white font-semibold text-sm shadow-lg transition-all cursor-pointer"
            >
              <UtensilsCrossed className="w-4 h-4" />
              <span>Top Restaurants, Hotels & Lodges</span>
            </button>
            <button
              onClick={onJumpToTalukas}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-sm backdrop-blur-xs transition-all cursor-pointer"
            >
              <span>Browse All 8 Talukas</span>
              <ArrowDown className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="rounded-2xl bg-white/8 backdrop-blur-md border border-white/15 p-4 sm:p-5">
            <div className="text-xs uppercase tracking-wider text-amber-300 font-semibold">
              Full Coverage
            </div>
            <div className="font-display text-3xl sm:text-4xl font-bold text-white mt-1">
              8 Talukas
            </div>
            <p className="text-xs text-stone-300 mt-1">
              Bidar, Basavakalyan, Bhalki, Humnabad, Aurad, Chitguppa, Hulsoor & Kamalnagar
            </p>
          </div>

          <button
            onClick={() => onQuickExplore('tourism')}
            className="text-left rounded-2xl bg-white/8 hover:bg-white/14 backdrop-blur-md border border-white/15 p-4 sm:p-5 transition-colors cursor-pointer"
          >
            <div className="text-xs uppercase tracking-wider text-teal-300 font-semibold">
              Tourism & Heritage
            </div>
            <div className="font-display text-3xl sm:text-4xl font-bold text-white mt-1">
              {totalTourism}+ Sites
            </div>
            <p className="text-xs text-stone-300 mt-1">
              Forts, temples, dargahs, gurudwara, parks, dams, lakes & Bidriware
            </p>
          </button>

          <button
            onClick={() => onQuickExplore('hospitality')}
            className="text-left rounded-2xl bg-white/8 hover:bg-white/14 backdrop-blur-md border border-white/15 p-4 sm:p-5 transition-colors cursor-pointer"
          >
            <div className="text-xs uppercase tracking-wider text-amber-300 font-semibold">
              Food & Stays
            </div>
            <div className="font-display text-3xl sm:text-4xl font-bold text-white mt-1">
              {totalHospitality}+ Spots
            </div>
            <p className="text-xs text-stone-300 mt-1">
              Top 25+ in Bidar HQ plus verified restaurants, hotels & lodges in every taluka
            </p>
          </button>

          <button
            onClick={() => onQuickExplore('hospitals')}
            className="text-left rounded-2xl bg-white/8 hover:bg-white/14 backdrop-blur-md border border-white/15 p-4 sm:p-5 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-rose-300 font-semibold">
              <Building2 className="w-3.5 h-3.5" />
              <span>Medical Network</span>
            </div>
            <div className="font-display text-3xl sm:text-4xl font-bold text-white mt-1">
              {totalHospitals}+ Centres
            </div>
            <p className="text-xs text-stone-300 mt-1">
              BRIMS teaching hospital, multi-specialty private hospitals & taluk CHCs
            </p>
          </button>
        </div>
      </div>
    </section>
  );
};
