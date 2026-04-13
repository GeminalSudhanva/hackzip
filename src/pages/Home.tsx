import { useEffect } from 'react';
import { HeroSection } from '../components/ui/hero-odyssey';
import { HighlightStrip, About, Domains, PrizeSection, Timeline, WhyJoin, CollegePreview, FinalCTA } from '../components/Sections';
import { PLATFORM_URL } from '../config';

export default function Home({ onOpenAuth }: { onOpenAuth?: () => void }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <HeroSection onRegisterClick={() => window.location.href = PLATFORM_URL} />
      <HighlightStrip />
      <About />
      <Domains />
      <PrizeSection />
      <Timeline />
      <WhyJoin />
      <CollegePreview />
      <FinalCTA />
    </main>
  );
}
