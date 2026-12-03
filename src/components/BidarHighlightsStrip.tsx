import React from 'react';
import { Sparkles, Castle, TreePine, Palette, Flame } from 'lucide-react';
import { PlaceCategory } from '../types';

interface BidarHighlightsStripProps {
  onSelectCategory: (category: PlaceCategory) => void;
}

export const BidarHighlightsStrip: React.FC<BidarHighlightsStripProps> = ({ onSelectCategory }) => {
  const pillars: {
    title: string;
    subtitle: string;
    image: string;
    category: PlaceCategory;
    icon: React.ReactNode;
    accent: string;
  }[] = [
    {
      title: 'Bahmani & Chalukyan Forts',
      subtitle: 'Bidar Fort, Rangeen Mahal, Mahmud Gawan Madrasa, Basavakalyan Fort & Ashtoor Tombs.',
      image: '/images/places/mahmud-gawan-madrasa.jpg',
      category: 'Historical',
      icon: <Castle className="w-4 h-4" />,
      accent: 'from-amber-900/90 via-stone-900/60'
    },
    {
      title: 'Interfaith Sacred Shrines',
      subtitle: 'Gurudwara Nanak Jhira Sahib, Narasimha Jhira Cave, Anubhava Mantapa & Maniknagar.',
      image: '/images/places/nanak-jhira-sahib.jpg',
      category: 'Religious',
      icon: <Flame className="w-4 h-4" />,
      accent: 'from-teal-950/90 via-stone-900/60'
    },
    {
      title: 'Blackbuck Safaris, Lakes & Parks',
      subtitle: 'Vilaspur Blackbuck Reserve, Deva Deva Vana Botanical Park, Karanja Dam & Waterfalls.',
      image: '/images/places/blackbuck.jpg',
      category: 'Park & Nature',
      icon: <TreePine className="w-4 h-4" />,
      accent: 'from-emerald-950/90 via-stone-900/60'
    },
    {
      title: 'GI-Tagged Bidriware & Crafts',
      subtitle: '14th-century silver-inlay metal craft forged using Bidar Fort’s unique blackening soil.',
      image: '/images/places/bidriware.jpg',
      category: 'Culture & Craft',
      icon: <Palette className="w-4 h-4" />,
      accent: 'from-stone-950/90 via-stone-900/65'
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#0F766E]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>What Attracts Tourism</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
            Four Pillars of Bidar’s Magnetic Appeal
          </h2>
        </div>
        <p className="text-sm text-stone-600 max-w-md">
          Click any pillar to filter attractions across the entire district.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {pillars.map((pillar) => (
          <button
            key={pillar.title}
            onClick={() => onSelectCategory(pillar.category)}
            className="group relative h-56 rounded-2xl overflow-hidden text-left shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-stone-200/70"
          >
            <img
              src={pillar.image}
              alt={pillar.title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className={`absolute inset-0 bg-gradient-to-t ${pillar.accent} to-transparent`} />
            <div className="relative h-full p-5 flex flex-col justify-end text-white">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-300 mb-1.5">
                {pillar.icon}
                <span>{pillar.category}</span>
              </div>
              <h3 className="font-display text-xl font-bold leading-snug">{pillar.title}</h3>
              <p className="text-xs text-stone-200 mt-1.5 line-clamp-2">{pillar.subtitle}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
