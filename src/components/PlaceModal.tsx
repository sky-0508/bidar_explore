import React, { useEffect } from 'react';
import {
  X,
  MapPin,
  Clock,
  Calendar,
  History,
  Sparkles,
  ExternalLink,
  Utensils,
  Stethoscope
} from 'lucide-react';
import { BidarPlace } from '../types';
import { getTalukaName } from '../data';

interface PlaceModalProps {
  place: BidarPlace | null;
  onClose: () => void;
}

export const PlaceModal: React.FC<PlaceModalProps> = ({ place, onClose }) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (place) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [place, onClose]);

  if (!place) return null;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapQuery)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-stone-950/75 backdrop-blur-xs animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF7F2] w-full max-w-3xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl border border-stone-200 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hero Image */}
        <div className="relative h-56 sm:h-72 shrink-0 bg-stone-900">
          <img
            src={place.image}
            alt={place.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-5 right-5 text-white">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#0F766E] text-white">
                {place.category}
              </span>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-xs text-white">
                {getTalukaName(place.taluka)} Taluka
              </span>
              {place.era && (
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-400/90 text-stone-950">
                  {place.era}
                </span>
              )}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
              {place.name}
            </h2>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-5">
          {/* Location & Timings Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl bg-white border border-stone-200 flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                  Location
                </div>
                <div className="text-xs sm:text-sm font-medium text-stone-800 mt-0.5">
                  {place.location}
                </div>
                {place.landmark && (
                  <div className="text-xs text-stone-500 mt-0.5">Landmark: {place.landmark}</div>
                )}
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-stone-200 flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                  Timings & Best Visit
                </div>
                <div className="text-xs sm:text-sm font-medium text-stone-800 mt-0.5">
                  {place.timings || 'Check locally'}
                </div>
                {place.bestTime && (
                  <div className="text-xs text-stone-500 mt-0.5 inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>Best: {place.bestTime}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-1.5">
              Overview & Description
            </h3>
            <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
              {place.description}
            </p>
          </div>

          {/* History (if applicable) */}
          {place.history && (
            <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/80 border border-amber-200/80">
              <div className="flex items-center gap-2 text-amber-950 font-bold text-sm mb-1.5">
                <History className="w-4 h-4 text-amber-700" />
                <span>Historical Significance</span>
              </div>
              <p className="text-sm text-stone-800 leading-relaxed">{place.history}</p>
            </div>
          )}

          {/* Cuisine / Medical Specialty */}
          {place.cuisineOrType && (
            <div className="p-4 rounded-2xl bg-white border border-stone-200 flex items-center gap-3">
              <Utensils className="w-5 h-5 text-[#0F766E] shrink-0" />
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                  Cuisine / Accommodation Type
                </div>
                <div className="text-sm font-semibold text-stone-800">{place.cuisineOrType}</div>
              </div>
            </div>
          )}

          {place.specialty && (
            <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200 flex items-center gap-3">
              <Stethoscope className="w-5 h-5 text-rose-700 shrink-0" />
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-rose-700">
                  Medical Services & Specialties
                </div>
                <div className="text-sm font-semibold text-stone-800">{place.specialty}</div>
              </div>
            </div>
          )}

          {/* Attractions */}
          {place.attractions && place.attractions.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-stone-500 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#0F766E]" />
                <span>Key Highlights & What Attracts Visitors</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {place.attractions.map((item) => (
                  <span
                    key={item}
                    className="text-xs font-medium px-3 py-1.5 rounded-full bg-white border border-stone-200 text-stone-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-5 sm:px-7 py-4 bg-white border-t border-stone-200 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-stone-600 hover:bg-stone-100 cursor-pointer"
          >
            Close
          </button>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D9488] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
          >
            <MapPin className="w-4 h-4" />
            <span>Open Location in Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
