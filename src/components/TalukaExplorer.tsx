import React from 'react';
import { MapPin, Compass, Info, CheckCircle2 } from 'lucide-react';
import { TALUKAS, getTalukaCounts } from '../data';
import { TalukaId } from '../types';

interface TalukaExplorerProps {
  selectedTaluka: TalukaId | 'all';
  onSelectTaluka: (taluka: TalukaId | 'all') => void;
}

export const TalukaExplorer: React.FC<TalukaExplorerProps> = ({
  selectedTaluka,
  onSelectTaluka
}) => {
  const activeTalukaInfo =
    selectedTaluka === 'all' ? null : TALUKAS.find((t) => t.id === selectedTaluka);

  return (
    <section id="taluka-explorer" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-amber-800">
            Administrative & Cultural Map
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 mt-0.5">
            Explore All 8 Talukas of Bidar District
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-stone-600">
          Bidar & Basavakalyan Revenue Sub-Divisions • Official District Setup
        </p>
      </div>

      {/* Taluka Pill Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-2.5">
        <button
          onClick={() => onSelectTaluka('all')}
          className={`flex flex-col justify-between p-3 rounded-xl border text-left transition-all cursor-pointer ${
            selectedTaluka === 'all'
              ? 'bg-stone-900 text-white border-stone-900 shadow-md'
              : 'bg-white text-stone-800 border-stone-200 hover:border-stone-400'
          }`}
        >
          <div className="flex items-center justify-between">
            <Compass className="w-4 h-4 text-amber-400" />
            <span className="text-[10px] font-bold uppercase tracking-wider opacity-75">All</span>
          </div>
          <div className="mt-2">
            <div className="font-semibold text-sm leading-tight">Whole District</div>
            <div className="text-[11px] opacity-75 mt-0.5">8 Talukas</div>
          </div>
        </button>

        {TALUKAS.map((taluka) => {
          const counts = getTalukaCounts(taluka.id);
          const isActive = selectedTaluka === taluka.id;
          return (
            <button
              key={taluka.id}
              onClick={() => onSelectTaluka(taluka.id)}
              className={`flex flex-col justify-between p-3 rounded-xl border text-left transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#0F766E] text-white border-[#0F766E] shadow-md'
                  : 'bg-white text-stone-800 border-stone-200 hover:border-[#0F766E]/50 hover:bg-teal-50/30'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <MapPin className={`w-3.5 h-3.5 ${isActive ? 'text-amber-300' : 'text-[#0F766E]'}`} />
                <span
                  className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-md ${
                    isActive ? 'bg-white/20 text-white' : 'bg-stone-100 text-stone-600'
                  }`}
                >
                  {counts.total}
                </span>
              </div>
              <div className="mt-2">
                <div className="font-semibold text-sm leading-tight">{taluka.name}</div>
                <div className={`text-[11px] mt-0.5 ${isActive ? 'text-teal-100' : 'text-stone-500'}`}>
                  {counts.tourism} sites • {counts.hospitality} food/stay
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Taluka Spotlight Banner */}
      {activeTalukaInfo && (
        <div className="mt-5 rounded-2xl overflow-hidden bg-white border border-stone-200 shadow-sm grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-4 relative min-h-[200px]">
            <img
              src={activeTalukaInfo.heroImage}
              alt={activeTalukaInfo.name}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end text-white">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-amber-300">
                {activeTalukaInfo.subDivision}
              </span>
              <h3 className="font-display text-3xl font-bold">{activeTalukaInfo.name} Taluka</h3>
              <p className="text-xs text-stone-200 mt-1">{activeTalukaInfo.distanceFromBidar}</p>
            </div>
          </div>

          <div className="lg:col-span-8 p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#0F766E]">{activeTalukaInfo.tagline}</p>
              <p className="text-sm text-stone-700 mt-2 leading-relaxed">
                {activeTalukaInfo.overview}
              </p>
              <div className="mt-3 p-3 rounded-xl bg-amber-50/70 border border-amber-200/70 text-xs text-stone-700 flex items-start gap-2">
                <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-amber-950">Historical Context: </span>
                  {activeTalukaInfo.historyNote}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-stone-100">
              <div className="flex flex-wrap gap-1.5">
                {activeTalukaInfo.highlights.slice(0, 4).map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full bg-stone-100 text-stone-700"
                  >
                    <CheckCircle2 className="w-3 h-3 text-[#0F766E]" />
                    {h}
                  </span>
                ))}
              </div>
              <span className="text-xs font-semibold text-stone-600 shrink-0">
                {activeTalukaInfo.expectedHospitalityNote}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
