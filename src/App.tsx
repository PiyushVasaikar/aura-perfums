import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PERFUMES, PerfumeSpec } from './data/perfumes';
import { Navbar } from './components/Navbar';
import { HeroAura } from './components/HeroAura';
import { AtelierSections } from './components/AtelierSections';
import { BagDrawer, AuraCartItem } from './components/BagDrawer';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [bagOpen, setBagOpen] = useState(false);
  const [cart, setCart] = useState<AuraCartItem[]>([]);
  const [activeSection, setActiveSection] = useState<'hero' | 'collection' | 'notes' | 'story'>('hero');
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const col = document.getElementById('collection');
      const notes = document.getElementById('scent-notes');
      const story = document.getElementById('story');
      if (story && story.getBoundingClientRect().top <= 70) setActiveSection('story');
      else if (notes && notes.getBoundingClientRect().top <= 70) setActiveSection('notes');
      else if (col && col.getBoundingClientRect().top <= 70) setActiveSection('collection');
      else setActiveSection('hero');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (target: string) => {
    if (lenisRef.current) lenisRef.current.scrollTo(target, { duration: 1.1 });
    else document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
  };

  const addPerfume = (perfume: PerfumeSpec, sizeLabel: string, unitPrice: number) => {
    const key = `${perfume.id}-${sizeLabel}`;
    setCart((prev) => {
      const existing = prev.find((c) => c.cartId === key);
      if (existing) {
        return prev.map((c) => (c.cartId === key ? { ...c, quantity: c.quantity + 1 } : c));
      }
      return [...prev, { cartId: key, perfume, sizeLabel, unitPrice, quantity: 1 }];
    });
  };

  const bagCount = cart.reduce((a, b) => a + b.quantity, 0);

  return (
    <div className="relative min-h-screen w-full">
      <Navbar
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        onNavigate={scrollTo}
        activeSection={activeSection}
        isLightHero={PERFUMES[activeIndex].theme.isLight}
      />

      <main>
        <HeroAura
          activeIndex={activeIndex}
          onSelectIndex={setActiveIndex}
          onAddToBag={(idx, label, price) => addPerfume(PERFUMES[idx], label, price)}
          onDiscoverScent={() => scrollTo('#collection')}
        />

        <AtelierSections
          activeIndex={activeIndex}
          onSelectPerfume={setActiveIndex}
          onSelectInHero={(idx) => {
            setActiveIndex(idx);
            scrollTo('#hero');
          }}
          onAddPerfume={addPerfume}
          onScrollTop={() => scrollTo('#hero')}
        />
      </main>

      <BagDrawer
        isOpen={bagOpen}
        onClose={() => setBagOpen(false)}
        items={cart}
        onUpdateQty={(id, delta) =>
          setCart((p) =>
            p
              .map((c) => (c.cartId === id ? { ...c, quantity: c.quantity + delta } : c))
              .filter((c) => c.quantity > 0)
          )
        }
        onRemove={(id) => setCart((p) => p.filter((c) => c.cartId !== id))}
        onClear={() => setCart([])}
      />
    </div>
  );
}

export default App;
