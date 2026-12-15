import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { ArrowLeft, ArrowRight, Plus, Check, Play, Pause } from 'lucide-react';
import { BOTTLE_SIZES, PERFUMES } from '../data/perfumes';

gsap.registerPlugin(Draggable);

interface HeroAuraProps {
  activeIndex: number;
  onSelectIndex: (idx: number) => void;
  onAddToBag: (idx: number, sizeLabel: string, price: number) => void;
  onDiscoverScent: () => void;
}

const AMBIENT_MOTES = [
  { id: 'm1', x: -255, y: -185, s: 5, o: 0.75, d: 3.1 },
  { id: 'm2', x: -165, y: -235, s: 3, o: 0.55, d: 3.8 },
  { id: 'm3', x: 215, y: -205, s: 6, o: 0.7, d: 3.4 },
  { id: 'm4', x: 265, y: -95, s: 4, o: 0.5, d: 4.1 },
  { id: 'm5', x: -275, y: 75, s: 4, o: 0.65, d: 3.6 },
  { id: 'm6', x: -195, y: 195, s: 5, o: 0.5, d: 4.3 },
  { id: 'm7', x: 195, y: 185, s: 5, o: 0.68, d: 3.5 },
  { id: 'm8', x: 270, y: 120, s: 3, o: 0.52, d: 3.9 },
  { id: 'm9', x: -115, y: -155, s: 3, o: 0.62, d: 2.9 },
  { id: 'm10', x: 118, y: -175, s: 4, o: 0.72, d: 3.3 },
  { id: 'm11', x: -125, y: 165, s: 3, o: 0.55, d: 3.7 },
  { id: 'm12', x: 128, y: 145, s: 4, o: 0.6, d: 3.2 },
];

const OCEAN_DROPLETS = [
  { id: 'd1', x: -225, y: -110, s: 18, d: 3.2 },
  { id: 'd2', x: -180, y: 55, s: 24, d: 3.8 },
  { id: 'd3', x: -245, y: 135, s: 14, d: 3.0 },
  { id: 'd4', x: -145, y: -185, s: 12, d: 3.5 },
  { id: 'd5', x: 165, y: -170, s: 15, d: 3.4 },
  { id: 'd6', x: 225, y: -75, s: 22, d: 4.0 },
  { id: 'd7', x: 195, y: 80, s: 20, d: 3.6 },
  { id: 'd8', x: 245, y: 145, s: 13, d: 3.1 },
  { id: 'd9', x: -155, y: 175, s: 11, d: 3.9 },
  { id: 'd10', x: 150, y: 185, s: 10, d: 3.3 },
  { id: 'd11', x: -275, y: -25, s: 12, d: 4.2 },
  { id: 'd12', x: 270, y: 10, s: 14, d: 3.7 },
];

export const HeroAura: React.FC<HeroAuraProps> = ({
  activeIndex,
  onSelectIndex,
  onAddToBag,
  onDiscoverScent,
}) => {
  const perfume = PERFUMES[activeIndex];
  const [outgoingIndex, setOutgoingIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [sizeId, setSizeId] = useState<'30ml' | '50ml' | '100ml'>('50ml');
  const [justAdded, setJustAdded] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragProxyRef = useRef<HTMLDivElement>(null);
  const flareRef = useRef<HTMLDivElement>(null);
  const incomingBgRef = useRef<HTMLDivElement>(null);
  const activeBottleRef = useRef<HTMLDivElement>(null);
  const outgoingBottleRef = useRef<HTMLDivElement>(null);
  const activeBotanicalsRef = useRef<HTMLDivElement>(null);
  const outgoingBotanicalsRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const transitionTlRef = useRef<gsap.core.Timeline | null>(null);

  const prevIndexRef = useRef(activeIndex);

  // Preload next fragrance background & bottle
  useEffect(() => {
    const next = PERFUMES[(activeIndex + 1) % PERFUMES.length];
    const bgImg = new Image();
    bgImg.src = next.sceneImage;
    const botImg = new Image();
    botImg.src = next.bottleImage;
  }, [activeIndex]);

  // Gentle cinematic Reel autoplay (cycles worlds cleanly every 4.6s; pauses on user drag/click)
  useEffect(() => {
    if (!autoPlay) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      triggerSwitch(activeIndex + 1, false);
    }, 4600);
    return () => window.clearInterval(timer);
  }, [autoPlay, activeIndex]);

  const triggerSwitch = (targetIdx: number, isUserInteraction = true) => {
    const normalized = (targetIdx + PERFUMES.length) % PERFUMES.length;
    if (normalized === activeIndex) return;
    if (isUserInteraction) setAutoPlay(false);

    let dir: 1 | -1 = normalized > activeIndex ? 1 : -1;
    if (activeIndex === PERFUMES.length - 1 && normalized === 0) dir = 1;
    if (activeIndex === 0 && normalized === PERFUMES.length - 1) dir = -1;

    // Interrupt-safe: kill any active transition timeline immediately
    transitionTlRef.current?.kill();

    setDirection(dir);
    setOutgoingIndex(activeIndex);
    onSelectIndex(normalized);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') triggerSwitch(activeIndex + 1);
      if (e.key === 'ArrowLeft') triggerSwitch(activeIndex - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex]);

  // GSAP Draggable swipe across full hero without trapping vertical scroll
  useEffect(() => {
    if (!sectionRef.current || !dragProxyRef.current) return;
    let startX = 0;

    const draggable = Draggable.create(dragProxyRef.current, {
      type: 'x',
      trigger: sectionRef.current,
      allowNativeTouchScrolling: true,
      dragClickables: false,
      onPress() {
        startX = this.x;
      },
      onDrag() {
        const dx = this.x - startX;
        if (activeBottleRef.current) {
          gsap.set(activeBottleRef.current, { x: dx * 0.42, rotation: dx * 0.025 });
        }
        if (activeBotanicalsRef.current) {
          gsap.set(activeBotanicalsRef.current, { x: dx * 0.68 });
        }
      },
      onRelease() {
        const dx = this.x - startX;
        gsap.set(dragProxyRef.current, { x: 0 });
        if (Math.abs(dx) > 55) {
          triggerSwitch(dx < 0 ? activeIndex + 1 : activeIndex - 1);
        } else {
          if (activeBottleRef.current) {
            gsap.to(activeBottleRef.current, { x: 0, rotation: 0, duration: 0.45, ease: 'power3.out' });
          }
          if (activeBotanicalsRef.current) {
            gsap.to(activeBotanicalsRef.current, { x: 0, duration: 0.45, ease: 'power3.out' });
          }
        }
      },
    });

    return () => draggable.forEach((d) => d.kill());
  }, [activeIndex]);

  // Master Interrupt-Safe GSAP Transition Timeline
  useLayoutEffect(() => {
    if (prevIndexRef.current === activeIndex) return;
    prevIndexRef.current = activeIndex;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setOutgoingIndex(null);
      return;
    }

    const dir = direction;
    const ctx = gsap.context(() => {
      transitionTlRef.current?.kill();

      const tl = gsap.timeline({
        onComplete: () => {
          setOutgoingIndex(null);
        },
      });
      transitionTlRef.current = tl;

      // Background crossfade + camera zoom settle
      if (incomingBgRef.current) {
        tl.fromTo(
          incomingBgRef.current,
          { opacity: 0, scale: 1.07 },
          { opacity: 1, scale: 1, duration: 0.78, ease: 'power2.out' },
          0.08
        );
      }

      if (flareRef.current) {
        tl.fromTo(
          flareRef.current,
          { opacity: 0, scale: 0.6, x: -dir * 180 },
          { opacity: 1, scale: 1.45, x: 0, duration: 0.28, ease: 'power2.out' },
          0.06
        ).to(
          flareRef.current,
          { opacity: 0, scale: 1.75, x: dir * 200, duration: 0.42, ease: 'power2.inOut' },
          0.34
        );
      }

      // Phase 1: Outgoing bottle sweeps completely clear BEFORE incoming arrives (zero double-exposure)
      if (outgoingBottleRef.current) {
        tl.to(
          outgoingBottleRef.current,
          {
            x: -dir * 320,
            scale: 0.78,
            rotation: -dir * 10,
            opacity: 0,
            duration: 0.34,
            ease: 'power2.in',
          },
          0
        );
      }

      if (outgoingBotanicalsRef.current) {
        outgoingBotanicalsRef.current.querySelectorAll('.botanical-item').forEach((el) => {
          const sx = Number((el as HTMLElement).dataset.sx || 0);
          const sy = Number((el as HTMLElement).dataset.sy || 0);
          tl.to(el, { x: sx - dir * 180, y: sy, scale: 0.55, opacity: 0, duration: 0.32, ease: 'power2.in' }, 0);
        });
      }

      // Phase 2: Incoming crystal bottle sweeps cleanly into center spotlight
      if (activeBottleRef.current) {
        gsap.set(activeBottleRef.current, { x: 0, rotation: 0 });
        tl.fromTo(
          activeBottleRef.current,
          { x: dir * 230, scale: 0.76, rotation: dir * 8, opacity: 0 },
          { x: 0, scale: 1, rotation: 0, opacity: 1, duration: 0.78, ease: 'power3.out' },
          0.26
        );
      }

      // New title & notes stagger in
      if (copyRef.current) {
        tl.fromTo(
          copyRef.current.querySelectorAll('.aura-stagger'),
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.055, ease: 'power3.out' },
          0.24
        );
      }

      // Floating particles enter with staggered depth from behind the bottle
      if (activeBotanicalsRef.current) {
        gsap.set(activeBotanicalsRef.current, { x: 0 });
        activeBotanicalsRef.current.querySelectorAll('.botanical-item').forEach((el, idx) => {
          const sx = Number((el as HTMLElement).dataset.sx || 0);
          const sy = Number((el as HTMLElement).dataset.sy || 0);
          tl.fromTo(
            el,
            { x: sx * 0.45 + dir * 140, y: sy * 0.45, scale: 0.45, opacity: 0 },
            { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.85, ease: 'power3.out' },
            0.28 + idx * 0.05
          );
        });
      }
    }, sectionRef);

    return () => {
      transitionTlRef.current?.kill();
      ctx.revert();
    };
  }, [activeIndex, direction]);

  // Restrained ambient levitation, slow scene breath & pointer parallax
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.to('.aura-bg-breath', {
        scale: 1.045,
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to('.bottle-float', {
        y: -11,
        rotation: 0.9,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.utils.toArray<HTMLElement>('.botanical-float').forEach((node) => {
        const amp = Number(node.dataset.floaty || 14);
        const dur = Number(node.dataset.floatdur || 3.6);
        gsap.to(node, {
          y: -amp,
          rotation: '+=5',
          duration: dur,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
      gsap.utils.toArray<HTMLElement>('.aura-mote').forEach((node, idx) => {
        const dur = Number(node.dataset.dur || 3.4);
        gsap.to(node, {
          y: -16 - (idx % 4) * 5,
          x: idx % 2 === 0 ? 8 : -8,
          opacity: '+=0.25',
          duration: dur,
          delay: idx * 0.14,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
      gsap.utils.toArray<HTMLElement>('.ocean-droplet').forEach((node, idx) => {
        const dur = Number(node.dataset.dur || 3.6);
        gsap.fromTo(
          node,
          { y: 18 + (idx % 3) * 8, scale: 0.88 },
          {
            y: -26 - (idx % 4) * 7,
            x: idx % 2 === 0 ? 10 : -10,
            scale: 1.08,
            duration: dur,
            delay: idx * 0.16,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }
        );
      });
    }, sectionRef);

    const onMouse = (e: MouseEvent) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      gsap.to('.bottle-parallax', {
        x: nx * 14,
        y: ny * 10,
        duration: 0.8,
        ease: 'power2.out',
      });
      gsap.utils.toArray<HTMLElement>('.botanical-parallax').forEach((el) => {
        const d = Number(el.dataset.depth || 1.2);
        gsap.to(el, { x: nx * 32 * d, y: ny * 22 * d, duration: 0.9, ease: 'power2.out' });
      });
    };

    const el = sectionRef.current;
    el?.addEventListener('mousemove', onMouse);
    return () => {
      el?.removeEventListener('mousemove', onMouse);
      ctx.revert();
    };
  }, [activeIndex]);

  const sizeObj = BOTTLE_SIZES.find((s) => s.id === sizeId) ?? BOTTLE_SIZES[1];
  const price = perfume.basePrice50ml + sizeObj.delta;
  const outgoingPerfume = outgoingIndex !== null ? PERFUMES[outgoingIndex] : null;

  const handleAdd = () => {
    onAddToBag(activeIndex, sizeObj.label, price);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const isLight = perfume.theme.isLight;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className={`relative min-h-screen w-full overflow-hidden flex flex-col justify-between pt-24 pb-8 transition-colors duration-500 ${
        isLight ? 'text-[#1D1510]' : 'text-white'
      }`}
    >
      {/* Outgoing Scene Backdrop */}
      {outgoingPerfume && (
        <div className="absolute inset-0 z-0">
          <img
            src={outgoingPerfume.sceneImage}
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
      )}

      {/* Active Campaign Scene Backdrop (16:9 Scene) */}
      <div ref={incomingBgRef} className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={perfume.sceneImage}
          alt=""
          className="aura-bg-breath h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background: isLight
              ? 'linear-gradient(90deg, rgba(248,241,230,0.48) 0%, rgba(255,250,242,0.0) 48%, rgba(248,241,230,0.48) 100%)'
              : 'linear-gradient(90deg, rgba(6,3,5,0.72) 0%, rgba(6,3,5,0.12) 32%, rgba(6,3,5,0.04) 64%, rgba(6,3,5,0.76) 100%)',
          }}
        />
        {!isLight && (
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-28"
            style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0) 100%)' }}
          />
        )}
      </div>

      {/* Subtle Ambient Spotlight behind Center Bottle */}
      <div
        className="pointer-events-none absolute left-1/2 top-[48%] z-[1] h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px]"
        style={{ background: perfume.theme.radialGlow }}
      />

      {/* Luminous Anamorphic Light-Flare Sweep matching 00:01 & 00:04 Video Transitions */}
      <div
        ref={flareRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[48%] z-30 h-[760px] w-[1120px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 blur-[36px]"
        style={{
          mixBlendMode: isLight ? 'soft-light' : 'screen',
          background: `radial-gradient(ellipse 68% 42% at 50% 50%, #FFFFFF 0%, ${perfume.theme.flareColor} 34%, transparent 72%)`,
        }}
      />

      {/* 3-Column Hero Composition */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-8 px-6 md:px-12 lg:grid-cols-[0.98fr_1.22fr_0.82fr]">
        {/* LEFT: Editorial Fragrance Typography */}
        <div ref={copyRef} className="order-2 lg:order-1 flex flex-col items-start">
          <div className="aura-stagger flex items-center gap-3 mb-4">
            <span className={`h-[1px] w-7 ${isLight ? 'bg-[#1D1510]/45' : 'bg-white/45'}`} />
            <span
              className={`font-mono-tech text-[9.5px] font-bold tracking-[0.26em] uppercase ${
                isLight ? 'text-[#1D1510]/70' : 'text-white/80'
              }`}
            >
              {perfume.family}
            </span>
          </div>

          <h1 className="aura-stagger font-serif-editorial text-5xl sm:text-6xl xl:text-[72px] font-normal leading-[0.94] tracking-[-0.015em] mb-2">
            {perfume.name}
          </h1>

          <p
            className={`aura-stagger font-serif-editorial italic text-xl sm:text-[22px] mb-5 ${
              isLight ? 'text-[#1D1510]/80' : 'text-white/85'
            }`}
          >
            {perfume.tagline}
          </p>

          <p
            className={`aura-stagger max-w-[335px] text-[13px] leading-[1.66] mb-6 ${
              isLight ? 'text-[#1D1510]/75' : 'text-white/78'
            }`}
          >
            {perfume.description}
          </p>

          <div className="aura-stagger flex flex-wrap items-center gap-x-3 gap-y-1 mb-7">
            {perfume.notesTags.map((tag, i) => (
              <React.Fragment key={tag}>
                <span
                  className={`text-[9.5px] font-semibold tracking-[0.22em] uppercase ${
                    isLight ? 'text-[#1D1510]/75' : 'text-white/80'
                  }`}
                >
                  {tag}
                </span>
                {i < perfume.notesTags.length - 1 && (
                  <span className={isLight ? 'text-[#1D1510]/35' : 'text-white/35'}>·</span>
                )}
              </React.Fragment>
            ))}
          </div>

          <button
            onClick={onDiscoverScent}
            className="aura-stagger group flex items-center gap-3 rounded-[2px] px-6 py-3.5 text-[10px] font-bold tracking-[0.22em] uppercase transition-transform duration-300 hover:scale-[1.03] cursor-pointer"
            style={{
              backgroundColor: perfume.theme.accent,
              color: perfume.theme.accentText,
            }}
          >
            <span>DISCOVER THE SCENT</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* CENTER: Uploaded Straight-On Bottle + Floating Reference Particles */}
        <div
          ref={stageRef}
          className="order-1 lg:order-2 relative flex h-[410px] sm:h-[500px] lg:h-[560px] w-full items-center justify-center cursor-grab active:cursor-grabbing select-none"
        >
          <div ref={dragProxyRef} className="pointer-events-none absolute inset-0" />

          {outgoingPerfume && (
            <>
              <div
                ref={outgoingBotanicalsRef}
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                {outgoingPerfume.botanicals.map((b) => (
                  <div
                    key={`out-${outgoingPerfume.id}-${b.id}`}
                    className="botanical-item absolute"
                    data-sx={b.scatterX}
                    data-sy={b.scatterY}
                    style={{
                      left: '50%',
                      top: '50%',
                      marginLeft: `${b.x - b.size / 2}px`,
                      marginTop: `${b.y - b.size / 2}px`,
                      width: `${b.size}px`,
                      opacity: b.opacity ?? 1,
                    }}
                  >
                    <img
                      src={b.src}
                      alt=""
                      draggable={false}
                      style={{ transform: `rotate(${b.rotate}deg)` }}
                      className="h-auto w-full object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.4)]"
                    />
                  </div>
                ))}
              </div>
              <div
                ref={outgoingBottleRef}
                className="pointer-events-none absolute z-10 flex items-center justify-center"
              >
                <img
                  src={outgoingPerfume.bottleImage}
                  alt={outgoingPerfume.name}
                  draggable={false}
                  className="h-[340px] sm:h-[430px] lg:h-[min(57vh,515px)] w-auto object-contain drop-shadow-[0_32px_50px_rgba(0,0,0,0.52)]"
                />
              </div>
            </>
          )}

          <div
            ref={activeBotanicalsRef}
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            {perfume.botanicals.map((b) => (
              <div
                key={`act-${perfume.id}-${b.id}`}
                className="botanical-item absolute"
                data-sx={b.scatterX}
                data-sy={b.scatterY}
                style={{
                  left: '50%',
                  top: '50%',
                  marginLeft: `${b.x - b.size / 2}px`,
                  marginTop: `${b.y - b.size / 2}px`,
                  width: `${b.size}px`,
                  zIndex: 20,
                  opacity: b.opacity ?? 1,
                }}
              >
                <div className="botanical-parallax" data-depth={b.depth}>
                  <div
                    className="botanical-float"
                    data-floaty={b.floatY}
                    data-floatdur={b.floatDuration}
                    style={{ transform: `rotate(${b.rotate}deg)` }}
                  >
                    <img
                      src={b.src}
                      alt=""
                      draggable={false}
                      className="h-auto w-full object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.42)]"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Suspended Refractive Water Droplets & Shimmer for Ocean Blue */}
          {perfume.id === 'ocean-blue' && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              {OCEAN_DROPLETS.map((d) => (
                <span
                  key={d.id}
                  data-dur={d.d}
                  className="ocean-droplet absolute rounded-full"
                  style={{
                    left: '50%',
                    top: '50%',
                    marginLeft: `${d.x}px`,
                    marginTop: `${d.y}px`,
                    width: `${d.s}px`,
                    height: `${d.s}px`,
                    background:
                      'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.92) 0%, rgba(165,222,255,0.42) 38%, rgba(25,95,180,0.12) 72%, rgba(255,255,255,0.35) 100%)',
                    boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.8), 0 4px 14px rgba(56,158,255,0.28)',
                  }}
                />
              ))}
            </div>
          )}

          {/* Subtle Drifting Shimmer Motes */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            {AMBIENT_MOTES.map((m) => (
              <span
                key={m.id}
                data-dur={m.d}
                className="aura-mote absolute rounded-full blur-[0.5px]"
                style={{
                  left: '50%',
                  top: '50%',
                  marginLeft: `${m.x}px`,
                  marginTop: `${m.y}px`,
                  width: `${m.s}px`,
                  height: `${m.s}px`,
                  opacity: m.o,
                  backgroundColor: perfume.theme.moteColor,
                  boxShadow: `0 0 ${m.s * 3}px ${perfume.theme.moteColor}`,
                }}
              />
            ))}
          </div>

          <div
            ref={activeBottleRef}
            className="pointer-events-none relative z-10 flex items-center justify-center"
          >
            <div className="bottle-parallax">
              <div className="bottle-float">
                <img
                  src={perfume.bottleImage}
                  alt={perfume.name}
                  draggable={false}
                  className={`h-[340px] sm:h-[430px] lg:h-[min(57vh,515px)] w-auto object-contain ${
                    isLight
                      ? 'drop-shadow-[0_28px_42px_rgba(30,22,14,0.34)]'
                      : 'drop-shadow-[0_36px_60px_rgba(0,0,0,0.62)]'
                  }`}
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Sleek Editorial Hairline Scent Profile matching Reel */}
        <div className="order-3 relative z-30 flex justify-center lg:justify-end">
          <div className="w-full max-w-[248px]">
            <div
              className={`flex items-center justify-between border-b pb-2.5 mb-3 ${
                isLight ? 'border-[#1D1510]/18' : 'border-white/18'
              }`}
            >
              <span
                className={`font-mono-tech text-[9px] font-bold tracking-[0.24em] uppercase ${
                  isLight ? 'text-[#1D1510]/65' : 'text-white/70'
                }`}
              >
                SCENT PROFILE
              </span>
              <span
                className={`font-mono-tech text-[9px] ${
                  isLight ? 'text-[#1D1510]/50' : 'text-white/50'
                }`}
              >
                EAU DE PARFUM
              </span>
            </div>

            <div className="text-[11.5px]">
              <div className={`border-b py-2.5 ${isLight ? 'border-[#1D1510]/12' : 'border-white/12'}`}>
                <span
                  className={`block font-mono-tech text-[8px] tracking-[0.24em] uppercase mb-0.5 ${
                    isLight ? 'text-[#1D1510]/50' : 'text-white/48'
                  }`}
                >
                  TOP NOTES
                </span>
                <span className="font-medium leading-snug">{perfume.pyramid.top}</span>
              </div>
              <div className={`border-b py-2.5 ${isLight ? 'border-[#1D1510]/12' : 'border-white/12'}`}>
                <span
                  className={`block font-mono-tech text-[8px] tracking-[0.24em] uppercase mb-0.5 ${
                    isLight ? 'text-[#1D1510]/50' : 'text-white/48'
                  }`}
                >
                  HEART NOTES
                </span>
                <span className="font-medium leading-snug">{perfume.pyramid.heart}</span>
              </div>
              <div className={`border-b py-2.5 ${isLight ? 'border-[#1D1510]/12' : 'border-white/12'}`}>
                <span
                  className={`block font-mono-tech text-[8px] tracking-[0.24em] uppercase mb-0.5 ${
                    isLight ? 'text-[#1D1510]/50' : 'text-white/48'
                  }`}
                >
                  BASE NOTES
                </span>
                <span className="font-medium leading-snug">{perfume.pyramid.base}</span>
              </div>
            </div>

            <div
              className={`grid grid-cols-2 gap-4 border-b py-3 mb-3.5 ${
                isLight ? 'border-[#1D1510]/12' : 'border-white/12'
              }`}
            >
              <div>
                <span
                  className={`block font-mono-tech text-[8px] tracking-[0.22em] uppercase mb-1.5 ${
                    isLight ? 'text-[#1D1510]/55' : 'text-white/50'
                  }`}
                >
                  SILLAGE
                </span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <span
                      key={i}
                      className="h-[2.5px] flex-1 rounded-full"
                      style={{
                        backgroundColor:
                          i <= perfume.pyramid.sillage
                            ? perfume.theme.accent
                            : isLight
                              ? 'rgba(29,21,16,0.16)'
                              : 'rgba(255,255,255,0.2)',
                      }}
                    />
                  ))}
                </div>
              </div>
              <div>
                <span
                  className={`block font-mono-tech text-[8px] tracking-[0.22em] uppercase mb-1.5 ${
                    isLight ? 'text-[#1D1510]/55' : 'text-white/50'
                  }`}
                >
                  LONGEVITY
                </span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <span
                      key={i}
                      className="h-[2.5px] flex-1 rounded-full"
                      style={{
                        backgroundColor:
                          i <= perfume.pyramid.longevity
                            ? perfume.theme.accent
                            : isLight
                              ? 'rgba(29,21,16,0.16)'
                              : 'rgba(255,255,255,0.2)',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 mb-3">
              {BOTTLE_SIZES.map((s) => {
                const active = s.id === sizeId;
                return (
                  <button
                    key={s.id}
                    onClick={() => setSizeId(s.id)}
                    className={`py-1 text-[10px] tracking-[0.14em] uppercase transition-all cursor-pointer border-b ${
                      active
                        ? isLight
                          ? 'font-bold border-[#1D1510] text-[#1D1510]'
                          : 'font-bold border-white text-white'
                        : isLight
                          ? 'border-transparent text-[#1D1510]/50 hover:text-[#1D1510]'
                          : 'border-transparent text-white/50 hover:text-white'
                    }`}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>

            <button
              onClick={handleAdd}
              className={`flex w-full items-center justify-between py-2.5 text-[9.5px] font-bold tracking-[0.22em] uppercase transition-opacity cursor-pointer opacity-85 hover:opacity-100 border-t ${
                isLight ? 'border-[#1D1510]/18' : 'border-white/18'
              }`}
            >
              <span className="flex items-center gap-1.5">
                {justAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                <span>{justAdded ? 'ADDED TO BAG' : 'ADD TO BAG'}</span>
              </span>
              <span className="font-mono-tech">${price}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 md:px-12 pt-2">
        <div className="flex items-center gap-3 text-[9.5px] font-bold tracking-[0.24em] uppercase opacity-80">
          <button
            onClick={() => triggerSwitch(activeIndex - 1)}
            aria-label="Previous fragrance"
            className={`flex h-7 w-7 items-center justify-center rounded-full border cursor-pointer transition-colors ${
              isLight ? 'border-[#1D1510]/25 hover:bg-[#1D1510]/10' : 'border-white/25 hover:bg-white/10'
            }`}
          >
            <ArrowLeft className="h-3 w-3" />
          </button>
          <span>DRAG TO EXPLORE</span>
          <button
            onClick={() => triggerSwitch(activeIndex + 1)}
            aria-label="Next fragrance"
            className={`flex h-7 w-7 items-center justify-center rounded-full border cursor-pointer transition-colors ${
              isLight ? 'border-[#1D1510]/25 hover:bg-[#1D1510]/10' : 'border-white/25 hover:bg-white/10'
            }`}
          >
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setAutoPlay((v) => !v)}
            aria-label={autoPlay ? 'Pause showcase reel' : 'Play showcase reel'}
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[8.5px] font-bold tracking-[0.22em] uppercase transition-colors cursor-pointer ${
              isLight ? 'border-[#1D1510]/25 hover:bg-[#1D1510]/10' : 'border-white/25 hover:bg-white/10'
            }`}
          >
            {autoPlay ? <Pause className="h-2.5 w-2.5" /> : <Play className="h-2.5 w-2.5" />}
            <span>{autoPlay ? 'REEL ON' : 'REEL PAUSED'}</span>
          </button>
          <span className="font-mono-tech text-[10.5px] font-bold tracking-[0.2em] opacity-80">
            {perfume.index} / 05
          </span>
          <div className="flex items-center gap-1.5">
            {PERFUMES.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => triggerSwitch(idx)}
                aria-label={`Select ${p.name}`}
                className={`h-[3px] rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex ? 'w-7' : 'w-2 opacity-35 hover:opacity-80'
                }`}
                style={{
                  backgroundColor:
                    idx === activeIndex
                      ? perfume.theme.accent
                      : isLight
                        ? '#1D1510'
                        : '#FFFFFF',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
