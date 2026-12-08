import { HeroIntro } from '@/components/sections/HeroIntro';
import { Audiences } from '@/components/sections/Audiences';
import { Statement } from '@/components/sections/Statement';
import { Routes } from '@/components/sections/Routes';
import { Opportunities } from '@/components/sections/Opportunities';
import { SectorMarquee } from '@/components/sections/SectorMarquee';
import { About } from '@/components/sections/About';
import { CtaBand } from '@/components/sections/CtaBand';
import { Enquiry } from '@/components/sections/Enquiry';

export default function HomePage() {
  return (
    <>
      <HeroIntro />
      <Audiences />
      <Statement />
      <Routes />
      <Opportunities />
      <SectorMarquee />
      <About />
      <CtaBand />
      <Enquiry />
    </>
  );
}
