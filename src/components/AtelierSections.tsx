import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, Plus, Check, Sparkles } from 'lucide-react';
import { PERFUMES, PerfumeSpec } from '../data/perfumes';

gsap.registerPlugin(ScrollTrigger);

interface AtelierSectionsProps {
  activeIndex: number;
  onSelectPerfume: (idx: number) => void;
  onSelectInHero: (idx: number) => void;
  onAddPerfume: (perfume: PerfumeSpec, sizeLabel: string, price: number) => void;
  onScrollTop: () => void;
}

export const AtelierSections: React.FC<AtelierSectionsProps> = ({
  activeIndex,
  onSelectPerfume,
  onSelectInHero,
  onAddPerfume,
  onScrollTop,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [addedId, setAddedId] = useState<string | null>(null);
  const activePerfume = PERFUMES[activeIndex];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.aura-col-card', {
        y: 38,
        duration: 0.78,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '#collection', start: 'top 82%', once: true },
      });

      gsap.from('.aura-note-tier', {
        y: 34,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: '#scent-notes', start: 'top 78%', once: true },
      });

      gsap.from('.aura-story-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '#story', start: 'top 78%', once: true },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleQuickAdd = (p: PerfumeSpec) => {
    onAddPerfume(p, '50 ml Eau de Parfum (Demo)', p.basePrice50ml);
    setAddedId(p.id);
    setTimeout(() => setAddedId(null), 1200);
  };

  return (
    <div ref={rootRef}>
      {/* Section 3: Six-Fragrance Collection */}
      <section id="collection" className="bg-[#F6F1EA] text-[#1C1611] py-24 md:py-32 px-6 md:px-12">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="block font-mono-tech text-[10px] font-bold tracking-[0.26em] uppercase text-[#1C1611]/45 mb-2.5">
                THE EXTRAIT ARCHIVE
              </span>
              <h2 className="font-serif-editorial text-5xl sm:text-6xl font-medium leading-[0.98]">
                Five Olfactory Worlds
              </h2>
            </div>
            <p className="max-w-[400px] text-[13.5px] leading-[1.65] text-[#1C1611]/65">
              Macerated for six weeks in Grasse and bottled in heavy crystal
              flacons. Select any creation to explore its world.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-14">
            {PERFUMES.map((p, idx) => {
              const isAdded = addedId === p.id;
              const isActive = idx === activeIndex;
              const isLight = p.theme.isLight;
              return (
                <article
                  key={p.id}
                  className={`aura-col-card group relative rounded-[24px] p-5 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1.5 shadow-[0_18px_46px_rgba(20,14,10,0.16)] ${
                    isLight ? 'text-[#1D1510]' : 'text-white'
                  } ${
                    isActive ? 'ring-2 ring-[#1C1611] ring-offset-4 ring-offset-[#F6F1EA]' : ''
                  }`}
                  style={{ background: p.theme.cardBg }}
                >
                  <img
                    src={p.sceneImage}
                    alt=""
                    className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                      isLight ? 'opacity-45 group-hover:opacity-60' : 'opacity-25 group-hover:opacity-40'
                    }`}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono-tech text-[10px] opacity-80">{p.index}</span>
                      <span className="text-[9px] font-bold tracking-[0.18em] uppercase opacity-75">
                        {p.family.split('·')[1]?.trim()}
                      </span>
                    </div>

                    <button
                      onClick={() => onSelectInHero(idx)}
                      className="my-4 flex h-[210px] w-full items-center justify-center cursor-pointer"
                    >
                      <img
                        src={p.bottleImage}
                        alt={p.name}
                        draggable={false}
                        className="h-[195px] w-auto object-contain transition-transform duration-500 group-hover:scale-108 drop-shadow-[0_22px_30px_rgba(0,0,0,0.42)]"
                      />
                    </button>

                    <h3 className="font-serif-editorial text-2xl font-semibold mb-0.5">
                      {p.name}
                    </h3>
                    <p className="font-serif-editorial italic text-sm opacity-80 mb-4">
                      {p.tagline}
                    </p>
                  </div>

                  <div
                    className={`relative z-10 flex items-center justify-between pt-3 border-t ${
                      isLight ? 'border-[#1D1510]/15' : 'border-white/15'
                    }`}
                  >
                    <span className="font-serif-editorial text-xl font-bold">
                      ${p.basePrice50ml}
                    </span>
                    <button
                      onClick={() => handleQuickAdd(p)}
                      className="flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[9.5px] font-bold tracking-[0.16em] uppercase cursor-pointer transition-transform hover:scale-105"
                      style={{ backgroundColor: p.theme.accent, color: p.theme.accentText }}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3 w-3" />
                          <span>50 ml</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Demo Discovery Coffret Banner */}
          <div className="rounded-[26px] bg-[#160F13] text-white p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.22em] uppercase text-[#E9C488] mb-2">
                <Sparkles className="h-3 w-3" />
                <span>DISCOVERY SET · 5 × 10 ML (DEMO SHOWCASE)</span>
              </span>
              <h3 className="font-serif-editorial text-3xl sm:text-4xl font-medium mb-1">
                The Complete AURA Wardrobing Coffret
              </h3>
              <p className="text-[13px] text-white/65 max-w-[540px]">
                Experience all five Eau de Parfum creations at home, including a
                $40 atelier credit toward your first 100 ml full flacon.
              </p>
            </div>
            <button
              onClick={() => onAddPerfume(PERFUMES[0], 'Discovery Coffret (5 × 10 ml Demo)', 95)}
              className="shrink-0 rounded-full bg-[#E9C488] px-7 py-3.5 text-[10.5px] font-bold tracking-[0.2em] uppercase text-[#1F0409] hover:scale-105 transition-transform cursor-pointer"
            >
              ADD COFFRET — $95
            </button>
          </div>
        </div>
      </section>

      {/* Section 4: Animated Scent Notes Breakdown */}
      <section id="scent-notes" className="bg-[#120C10] text-white py-24 md:py-32 px-6 md:px-12 border-b border-white/10">
        <div className="mx-auto max-w-[1220px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="block font-mono-tech text-[10px] tracking-[0.26em] uppercase text-[#E9C488] mb-2">
                OLFACTORY ARCHITECTURE
              </span>
              <h2 className="font-serif-editorial text-4xl sm:text-6xl font-medium">
                Notes of <span className="italic">{activePerfume.name}</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {PERFUMES.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => onSelectPerfume(idx)}
                  className={`rounded-full px-3.5 py-1.5 text-[10px] font-bold tracking-[0.16em] uppercase transition-all cursor-pointer border ${
                    idx === activeIndex
                      ? 'bg-[#E9C488] text-[#1F0409] border-transparent'
                      : 'border-white/18 text-white/70 hover:text-white'
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { tier: '01 · TOP NOTES', timing: 'First 15 Minutes', detail: activePerfume.pyramid.top },
              { tier: '02 · HEART NOTES', timing: '2 – 6 Hours', detail: activePerfume.pyramid.heart },
              { tier: '03 · BASE NOTES', timing: '8 – 14 Hours', detail: activePerfume.pyramid.base },
            ].map((item) => (
              <div
                key={item.tier}
                className="aura-note-tier rounded-2xl border border-white/12 bg-white/[0.03] p-6 sm:p-7"
              >
                <span className="block font-mono-tech text-[10px] tracking-[0.22em] text-[#E9C488] mb-1">
                  {item.tier}
                </span>
                <span className="block text-[11px] text-white/45 mb-4">{item.timing}</span>
                <h3 className="font-serif-editorial text-3xl font-medium text-white">
                  {item.detail}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Brand Story with Cinematic Scene Reveal */}
      <section id="story" className="relative bg-[#0B070A] text-white py-28 md:py-36 px-6 md:px-12 overflow-hidden">
        <img
          src={activePerfume.sceneImage}
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-28"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B070A] via-[#0B070A]/65 to-[#0B070A]" />

        <div className="relative z-10 mx-auto max-w-[960px] text-center">
          <span className="aura-story-reveal block font-mono-tech text-[10px] tracking-[0.28em] uppercase text-[#E9C488] mb-6">
            MAISON AURA · GRASSE
          </span>
          <blockquote className="aura-story-reveal font-serif-editorial italic text-4xl sm:text-5xl md:text-[56px] leading-[1.15] text-white/95 mb-7">
            &ldquo;Perfume is the unseen architecture of memory — it lingers long
            after the room falls quiet.&rdquo;
          </blockquote>
          <p className="aura-story-reveal mx-auto max-w-[560px] text-[13.5px] leading-[1.75] text-white/65 mb-10">
            Crafted with 24% pure perfume oils, sustainably harvested Damascus
            rose, Madagascar bourbon vanilla, and aged Haitian vetiver.
          </p>
        </div>
      </section>

      {/* Section 6: Final Discovery CTA & Minimal Luxury Footer */}
      <section id="discover" className="bg-[#0B070A] text-white pb-20 pt-4 px-6 text-center">
        <button
          onClick={onScrollTop}
          className="inline-flex items-center gap-2.5 rounded-full bg-[#E9C488] text-[#1F0409] px-8 py-4 text-[10.5px] font-bold tracking-[0.22em] uppercase hover:scale-105 transition-transform cursor-pointer"
        >
          <span>DISCOVER THE FIVE WORLDS</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </section>

      <footer className="bg-[#080507] text-white/45 border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col sm:flex-row items-center justify-between gap-4 px-6 py-7 md:px-12 text-[11px]">
          <span className="font-serif-editorial tracking-[0.28em] uppercase text-white text-lg">
            AURA
          </span>
          <span>Demo Showcase · Paris · Grasse · © 2026 AURA PARFUMS</span>
        </div>
      </footer>
    </div>
  );
};
