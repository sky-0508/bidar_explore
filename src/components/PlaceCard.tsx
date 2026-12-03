import React from 'react';
import { MapPin, Clock, History, ArrowUpRight, Sparkles } from 'lucide-react';
import { BidarPlace } from '../types';
import { getTalukaName } from '../data';

interface PlaceCardProps {
  place: BidarPlace;
  onSelect: (place: BidarPlace) => void;
}

const CATEGORY_STYLES: Record<string, string> = {
  Historical: 'bg-amber-100 text-amber-900 border-amber-200',
  Religious: 'bg-teal-100 text-teal-900 border-teal-200',
  'Park & Nature': 'bg-emerald-100 text-emerald-900 border-emerald-200',
  'Culture & Craft': 'bg-purple-100 text-purple-900 border-purple-200',
  Restaurant: 'bg-orange-100 text-orange-900 border-orange-200',
  'Hotel & Resort': 'bg-indigo-100 text-indigo-900 border-indigo-200',
  Lodge: 'bg-sky-100 text-sky-900 border-sky-200',
  'Cafe & Dhaba': 'bg-yellow-100 text-yellow-900 border-yellow-200',
  'Government Hospital': 'bg-rose-100 text-rose-900 border-rose-200',
  'Private Multi-Specialty': 'bg-red-100 text-red-900 border-red-200',
  'Specialty & Nursing Home': 'bg-pink-100 text-pink-900 border-pink-200',
  'CHC & PHC': 'bg-rose-50 text-rose-800 border-rose-200'
};

export const PlaceCard: React.FC<PlaceCardProps> = ({ place, onSelect }) => {
  const badgeStyle = CATEGORY_STYLES[place.category] ?? 'bg-stone-100 text-stone-800 border-stone-200';

  return (
    <article
      onClick={() => onSelect(place)}
      className="group bg-white rounded-2xl border border-stone-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex flex-col cursor-pointer"
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-stone-200">
        <img
          src={place.image}
          alt={place.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20" />

        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border shadow-xs ${badgeStyle}`}>
            {place.category}
          </span>
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-stone-900/75 text-white backdrop-blur-xs">
            {getTalukaName(place.taluka)}
          </span>
        </div>

        {place.featured && (
          <div className="absolute bottom-3 left-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-400/95 text-stone-950 text-[10px] font-bold uppercase tracking-wider">
            <Sparkles className="w-3 h-3" />
            <span>Must Visit</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-bold text-stone-900 leading-snug group-hover:text-[#0F766E] transition-colors">
            {place.name}
          </h3>

          <div className="flex items-start gap-1.5 text-xs text-stone-500 mt-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" />
            <span className="line-clamp-1">{place.location}</span>
          </div>

          <p className="text-xs sm:text-sm text-stone-600 mt-2.5 line-clamp-3 leading-relaxed">
            {place.description}
          </p>
        </div>

        <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[11px] text-stone-500 min-w-0">
            {place.history ? (
              <span className="inline-flex items-center gap-1 text-amber-800 font-medium truncate">
                <History className="w-3.5 h-3.5 shrink-0" />
                <span>Includes History</span>
              </span>
            ) : place.timings ? (
              <span className="inline-flex items-center gap-1 truncate">
                <Clock className="w-3.5 h-3.5 shrink-0 text-stone-400" />
                <span className="truncate">{place.timings}</span>
              </span>
            ) : null}
          </div>

          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] group-hover:translate-x-0.5 transition-transform shrink-0">
            <span>Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
};
