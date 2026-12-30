import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Studio from '@/components/sections/Studio';
import Projects from '@/components/sections/Projects';
import BelowFold from '@/components/sections/BelowFold';
import Footer from '@/components/layout/Footer';
import AsciiBackground from '@/components/ui/AsciiBackground';
import ScrollLine from '@/components/ui/ScrollLine';

export default function Home() {
  return (
    <main>
      {/* Single ASCII instance spans Hero + About seamlessly, fades before ticker */}
      {/* z-[2] keeps this text above the crimson glow rising out of Studio */}
      <div className="relative z-[2]">
        <AsciiBackground opacity={0.24} maskBottom="420px" />

        {/* Dramatic lighting — spans Hero + About as one continuous effect */}
        {/* Vignette: gentler falloff so About doesn't get too dark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background: 'radial-gradient(ellipse 100% 80% at 50% 25%, transparent 0%, transparent 40%, rgba(0,0,0,0.35) 100%)',
            maskImage: 'linear-gradient(to bottom, black calc(100% - 420px), transparent)',
            WebkitMaskImage: 'linear-gradient(to bottom, black calc(100% - 420px), transparent)',
          }}
        />

        <Hero />
        <About />
      </div>
      <div className="relative">
        <ScrollLine />
        <Studio />
        <Projects />
        <BelowFold />
      </div>
      <Footer />
    </main>
  );
}
