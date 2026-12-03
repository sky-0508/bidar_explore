import { useMemo, useState } from 'react';
import {
  Landmark,
  UtensilsCrossed,
  HeartPulse,
  RotateCcw,
  Filter,
  ChevronRight
} from 'lucide-react';
import {
  ALL_PLACES,
  TOURISM_PLACES,
  HOSPITALITY_PLACES,
  HOSPITALS_DATA,
  getTalukaName
} from './data';
import { BidarPlace, MainSection, PlaceCategory, TalukaId } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BidarHighlightsStrip } from './components/BidarHighlightsStrip';
import { TalukaExplorer } from './components/TalukaExplorer';
import { PlaceCard } from './components/PlaceCard';
import { PlaceModal } from './components/PlaceModal';
import { TravelGuideFooter } from './components/TravelGuideFooter';

const TOURISM_CATEGORIES: PlaceCategory[] = [
  'Historical',
  'Religious',
  'Park & Nature',
  'Culture & Craft'
];

const HOSPITALITY_CATEGORIES: PlaceCategory[] = [
  'Restaurant',
  'Hotel & Resort',
  'Lodge',
  'Cafe & Dhaba'
];

const HOSPITAL_CATEGORIES: PlaceCategory[] = [
  'Government Hospital',
  'Private Multi-Specialty',
  'Specialty & Nursing Home',
  'CHC & PHC'
];

export function App() {
  const [selectedTaluka, setSelectedTaluka] = useState<TalukaId | 'all'>('all');
  const [activeSection, setActiveSection] = useState<MainSection | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<PlaceCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePlace, setActivePlace] = useState<BidarPlace | null>(null);

  const handleSelectSection = (section: MainSection | 'all') => {
    setActiveSection(section);
    setSelectedCategory('all');
  };

  const handleSelectPillarCategory = (category: PlaceCategory) => {
    setActiveSection('tourism');
    setSelectedCategory(category);
    const el = document.getElementById('directory-results');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleJumpToTalukas = () => {
    const el = document.getElementById('taluka-explorer');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const resetFilters = () => {
    setSelectedTaluka('all');
    setActiveSection('all');
    setSelectedCategory('all');
    setSearchQuery('');
  };

  const filteredPlaces = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_PLACES.filter((place) => {
      if (selectedTaluka !== 'all' && place.taluka !== selectedTaluka) return false;
      if (activeSection !== 'all' && place.section !== activeSection) return false;
      if (selectedCategory !== 'all' && place.category !== selectedCategory) return false;
      if (!q) return true;
      const haystack = [
        place.name,
        place.location,
        place.landmark ?? '',
        place.description,
        place.history ?? '',
        place.category,
        place.cuisineOrType ?? '',
        place.specialty ?? '',
        getTalukaName(place.taluka),
        ...(place.attractions ?? [])
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedTaluka, activeSection, selectedCategory, searchQuery]);

  const availableCategories = useMemo(() => {
    if (activeSection === 'tourism') return TOURISM_CATEGORIES;
    if (activeSection === 'hospitality') return HOSPITALITY_CATEGORIES;
    if (activeSection === 'hospitals') return HOSPITAL_CATEGORIES;
    return [...TOURISM_CATEGORIES, ...HOSPITALITY_CATEGORIES, ...HOSPITAL_CATEGORIES];
  }, [activeSection]);

  const tourismFiltered = filteredPlaces.filter((p) => p.section === 'tourism');
  const hospitalityFiltered = filteredPlaces.filter((p) => p.section === 'hospitality');
  const hospitalsFiltered = filteredPlaces.filter((p) => p.section === 'hospitals');

  const hasActiveFilter =
    selectedTaluka !== 'all' ||
    activeSection !== 'all' ||
    selectedCategory !== 'all' ||
    searchQuery.trim() !== '';

  const talukaHeading =
    selectedTaluka === 'all' ? 'Whole Bidar District' : `${getTalukaName(selectedTaluka)} Taluka`;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] deccan-pattern">
      <Navbar
        activeSection={activeSection}
        onSelectSection={(sec) => {
          handleSelectSection(sec);
          document.getElementById('directory-results')?.scrollIntoView({ behavior: 'smooth' });
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onJumpToTalukas={handleJumpToTalukas}
      />

      <HeroSection
        totalTourism={TOURISM_PLACES.length}
        totalHospitality={HOSPITALITY_PLACES.length}
        totalHospitals={HOSPITALS_DATA.length}
        onQuickExplore={(sec) => {
          handleSelectSection(sec);
          document.getElementById('directory-results')?.scrollIntoView({ behavior: 'smooth' });
        }}
        onJumpToTalukas={handleJumpToTalukas}
      />

      <BidarHighlightsStrip onSelectCategory={handleSelectPillarCategory} />

      <TalukaExplorer
        selectedTaluka={selectedTaluka}
        onSelectTaluka={(t) => {
          setSelectedTaluka(t);
        }}
      />

      {/* Main Filter Bar & Directory */}
      <main id="directory-results" className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 shadow-xs mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 flex-wrap">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-500 mr-1">
                <Filter className="w-3.5 h-3.5 text-[#0F766E]" />
                <span>Filter:</span>
              </div>
              {(['all', 'tourism', 'hospitality', 'hospitals'] as const).map((sec) => {
                const labels = {
                  all: `All (${filteredPlaces.length})`,
                  tourism: 'Tourism & Attractions',
                  hospitality: 'Restaurants, Hotels & Lodges',
                  hospitals: 'Hospitals & Health'
                };
                const isActive = activeSection === sec;
                return (
                  <button
                    key={sec}
                    onClick={() => handleSelectSection(sec)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-stone-900 text-white shadow-xs'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {labels[sec]}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-stone-500">
                Showing <strong className="text-stone-900">{filteredPlaces.length}</strong> verified
                listings in <strong className="text-[#0F766E]">{talukaHeading}</strong>
              </span>
              {hasActiveFilter && (
                <button
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 hover:text-amber-950 px-2.5 py-1.5 rounded-lg bg-amber-50 border border-amber-200 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* Sub-Category Chips */}
          <div className="mt-3 pt-3 border-t border-stone-100 flex items-center gap-1.5 overflow-x-auto scrollbar-hide">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#0F766E] text-white'
                  : 'bg-stone-50 text-stone-600 border border-stone-200 hover:bg-stone-100'
              }`}
            >
              All Categories
            </button>
            {availableCategories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0F766E] text-white'
                      : 'bg-stone-50 text-stone-600 border border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {filteredPlaces.length === 0 ? (
          <div className="bg-white rounded-3xl border border-stone-200 p-12 text-center">
            <p className="font-display text-2xl font-bold text-stone-800">
              No matching places found
            </p>
            <p className="text-sm text-stone-500 mt-2">
              Try clearing your search query or switching to Whole Bidar District.
            </p>
            <button
              onClick={resetFilters}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F766E] text-white text-sm font-semibold cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Show All District Listings</span>
            </button>
          </div>
        ) : (
          <div className="space-y-14">
            {/* Section 1: Tourism & Heritage */}
            {tourismFiltered.length > 0 && (
              <section>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-800">
                      <Landmark className="w-4 h-4" />
                      <span>Religious, Historical, Parks & Crafts</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
                      Tourist Attractions in {talukaHeading} ({tourismFiltered.length})
                    </h2>
                  </div>
                  {activeSection === 'all' && (
                    <button
                      onClick={() => handleSelectSection('tourism')}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:underline cursor-pointer"
                    >
                      <span>Filter Tourism Only</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {tourismFiltered.map((place) => (
                    <PlaceCard key={place.id} place={place} onSelect={setActivePlace} />
                  ))}
                </div>
              </section>
            )}

            {/* Section 2: Restaurants, Hotels & Lodges */}
            {hospitalityFiltered.length > 0 && (
              <section>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#0F766E]">
                      <UtensilsCrossed className="w-4 h-4" />
                      <span>Local Business & Hospitality Directory</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
                      Top Restaurants, Hotels & Lodges in {talukaHeading} ({hospitalityFiltered.length})
                    </h2>
                    <p className="text-xs sm:text-sm text-stone-600 mt-1">
                      Featuring Bidar HQ’s Top 25+ dining & stay spots and all online-verified
                      restaurants, hotels, dhabas, khanavalis & lodges across each taluka.
                    </p>
                  </div>
                  {activeSection === 'all' && (
                    <button
                      onClick={() => handleSelectSection('hospitality')}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:underline cursor-pointer shrink-0"
                    >
                      <span>Filter Hospitality Only</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {hospitalityFiltered.map((place) => (
                    <PlaceCard key={place.id} place={place} onSelect={setActivePlace} />
                  ))}
                </div>
              </section>
            )}

            {/* Section 3: Hospitals & Medical Centres */}
            {hospitalsFiltered.length > 0 && (
              <section>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-rose-700">
                      <HeartPulse className="w-4 h-4" />
                      <span>Healthcare & Emergency Network</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
                      Hospitals & Medical Centres in {talukaHeading} ({hospitalsFiltered.length})
                    </h2>
                    <p className="text-xs sm:text-sm text-stone-600 mt-1">
                      Includes BRIMS Teaching Hospital, private multi-specialty hospitals, taluk
                      general hospitals, and Ayushman Bharat PM-JAY empanelled CHCs.
                    </p>
                  </div>
                  {activeSection === 'all' && (
                    <button
                      onClick={() => handleSelectSection('hospitals')}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 hover:underline cursor-pointer shrink-0"
                    >
                      <span>Filter Hospitals Only</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {hospitalsFiltered.map((place) => (
                    <PlaceCard key={place.id} place={place} onSelect={setActivePlace} />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>

      <TravelGuideFooter
        onSelectTaluka={(t) => {
          setSelectedTaluka(t);
        }}
      />

      <PlaceModal place={activePlace} onClose={() => setActivePlace(null)} />
    </div>
  );
}

export default App;
