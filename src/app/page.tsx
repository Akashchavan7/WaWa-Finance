import { Hero } from '@/components/sections/Hero';
import { Statement } from '@/components/sections/Statement';
import { Routes } from '@/components/sections/Routes';
import { Features } from '@/components/sections/Features';
import { Sectors } from '@/components/sections/Sectors';
import { GatewayBanner } from '@/components/sections/GatewayBanner';
import { Enquiry } from '@/components/sections/Enquiry';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Statement />
      <Routes />
      <Features />
      <Sectors />
      <GatewayBanner />
      <Enquiry />
    </>
  );
}
