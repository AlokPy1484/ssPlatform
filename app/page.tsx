import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { MarqueeBand } from '@/components/sections/MarqueeBand';
import { MissionSection } from '@/components/sections/MissionSection';
import { PillarsSection } from '@/components/sections/PillarsSection';
import { CollectionSection } from '@/components/sections/CollectionSection';
import { ComfortSection } from '@/components/sections/ComfortSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { PhilosophySection } from '@/components/sections/PhilosophySection';
import { ComingSoonSection } from '@/components/sections/ComingSoonSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MarqueeBand />
        <MissionSection />
        <PillarsSection />
        <CollectionSection />
        <ComfortSection />
        <ExperienceSection />
        <PhilosophySection />
        <ComingSoonSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </>
  );
}
