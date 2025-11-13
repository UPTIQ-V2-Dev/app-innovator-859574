import { Hero } from '@/components/landing/Hero';
import { Features } from '@/components/landing/Features';
import { Stats } from '@/components/landing/Stats';
import { CallToAction } from '@/components/landing/CallToAction';

export const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Features />
      <Stats />
      <CallToAction />
    </div>
  );
};