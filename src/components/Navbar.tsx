import React from 'react';
import { Search, ShoppingBag } from 'lucide-react';

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
  onNavigate: (target: string) => void;
  activeSection: 'hero' | 'collection' | 'notes' | 'story';
  isLightHero?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  bagCount,
  onOpenBag,
  onNavigate,
  activeSection,
  isLightHero = false,
}) => {
  const useDarkInk = activeSection === 'collection' || (activeSection === 'hero' && isLightHero);

  const barBg =
    activeSection === 'collection'
      ? 'bg-[#F6F1EA]/90 backdrop-blur-md border-b border-[#1C1611]/10'
      : activeSection === 'notes' || activeSection === 'story'
        ? 'bg-[#0B070A]/86 backdrop-blur-md border-b border-white/10'
        : 'bg-transparent';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${barBg} ${
        useDarkInk ? 'text-[#1D1510]' : 'text-white'
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 md:px-12">
        <button
          onClick={() => onNavigate('#hero')}
          className="font-serif-editorial text-2xl sm:text-[26px] font-medium tracking-[0.32em] uppercase cursor-pointer"
        >
          AURA
        </button>

        <nav className="hidden lg:flex items-center gap-7 text-[9.5px] font-medium tracking-[0.26em] uppercase">
          <button onClick={() => onNavigate('#hero')} className="opacity-75 hover:opacity-100 transition-opacity cursor-pointer">
            FRAGRANCES
          </button>
          <button onClick={() => onNavigate('#collection')} className="opacity-75 hover:opacity-100 transition-opacity cursor-pointer">
            THE COLLECTION
          </button>
          <button onClick={() => onNavigate('#story')} className="opacity-75 hover:opacity-100 transition-opacity cursor-pointer">
            OUR STORY
          </button>
          <button onClick={() => onNavigate('#scent-notes')} className="opacity-75 hover:opacity-100 transition-opacity cursor-pointer">
            SCENT NOTES
          </button>
          <button onClick={() => onNavigate('#discover')} className="opacity-75 hover:opacity-100 transition-opacity cursor-pointer">
            GIFT SETS
          </button>
        </nav>

        <div className="flex items-center gap-5">
          <button
            onClick={() => onNavigate('#collection')}
            aria-label="Browse fragrances"
            className="opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
          >
            <Search className="h-[17px] w-[17px] stroke-[1.6]" />
          </button>

          <button
            onClick={onOpenBag}
            aria-label={`Open demo bag with ${bagCount} items`}
            className="relative opacity-85 hover:opacity-100 transition-opacity cursor-pointer"
          >
            <ShoppingBag className="h-[17px] w-[17px] stroke-[1.6]" />
            {bagCount > 0 && (
              <span
                className={`absolute -right-2 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[9px] font-bold ${
                  useDarkInk ? 'bg-[#1D1510] text-[#FBF7F0]' : 'bg-white text-[#140B0E]'
                }`}
              >
                {bagCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
