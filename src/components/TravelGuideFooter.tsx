import React from 'react';
import { Plane, Train, Car, Sun, ShieldAlert, MapPin } from 'lucide-react';
import { TALUKAS } from '../data';
import { TalukaId } from '../types';

interface TravelGuideFooterProps {
  onSelectTaluka: (taluka: TalukaId) => void;
}

export const TravelGuideFooter: React.FC<TravelGuideFooterProps> = ({ onSelectTaluka }) => {
  return (
    <footer className="bg-[#181512] text-stone-300 mt-16 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Practical Travel Info */}
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
            Visitor Essentials
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
            Planning Your Trip Across Bidar District
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
              <Sun className="w-5 h-5 text-amber-400 mb-2.5" />
              <h3 className="font-semibold text-white text-sm">Best Time to Visit</h3>
              <p className="text-xs text-stone-300 mt-1.5 leading-relaxed">
                <strong>October to February</strong> offers cool plateau weather ideal for forts and
                parks. July–September is best for Bawagi Kere and Mullamari Waterfalls.
              </p>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
              <Plane className="w-5 h-5 text-teal-400 mb-2.5" />
              <h3 className="font-semibold text-white text-sm">By Air</h3>
              <p className="text-xs text-stone-300 mt-1.5 leading-relaxed">
                <strong>Rajiv Gandhi International Airport (Hyderabad)</strong> is ~140 km from
                Bidar city. <strong>Kalaburagi Airport (GBI)</strong> is ~75 km from Basavakalyan.
              </p>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
              <Train className="w-5 h-5 text-amber-400 mb-2.5" />
              <h3 className="font-semibold text-white text-sm">By Rail & Road</h3>
              <p className="text-xs text-stone-300 mt-1.5 leading-relaxed">
                <strong>Bidar, Bhalki & Kamalnagar Railway Stations</strong> connect to Bengaluru,
                Hyderabad & Solapur. Highways <strong>NH-65, NH-50 & NH-161A</strong> serve all talukas.
              </p>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
              <ShieldAlert className="w-5 h-5 text-rose-400 mb-2.5" />
              <h3 className="font-semibold text-white text-sm">Healthcare & Emergency</h3>
              <p className="text-xs text-stone-300 mt-1.5 leading-relaxed">
                24/7 tertiary care at <strong>BRIMS Teaching Hospital (Bidar)</strong> and Taluk
                General Hospitals / CHCs in every taluka. Dial <strong>108</strong> for ambulance.
              </p>
            </div>
          </div>
        </div>

        {/* Taluka Quick Directory */}
        <div className="pt-8 border-t border-stone-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="font-display text-2xl font-bold text-white">
              Bidar Explore <span className="text-teal-400">2.0</span>
            </div>
            <p className="text-xs text-stone-400 mt-1 max-w-md">
              Comprehensive local tourism, heritage history, hospitality, and healthcare guide for
              all 8 talukas of Bidar District, Karnataka.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {TALUKAS.map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  onSelectTaluka(t.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-white/8 hover:bg-[#0F766E] text-stone-200 transition-colors cursor-pointer"
              >
                <MapPin className="w-3 h-3 text-amber-400" />
                <span>{t.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-stone-500">
          <div className="flex items-center gap-1.5">
            <Car className="w-3.5 h-3.5" />
            <span>Compiled from Bidar District Administration (bidar.nic.in), Karnataka Tourism & verified local directories.</span>
          </div>
          <span>Historical & Cultural Heritage of Kalyana-Karnataka</span>
        </div>
      </div>
    </footer>
  );
};
