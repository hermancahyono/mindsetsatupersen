import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { LeadMagnetStrip } from './components/LeadMagnetStrip';
import { TopicsSection } from './components/TopicsSection';
import { CalculatorSection } from './components/CalculatorSection';
import { ProductsSection } from './components/ProductsSection';
import { TestimonialSection } from './components/TestimonialSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { VideoModal } from './components/VideoModal';
import { CHANNEL_STATS } from './data/siteConfig';
import { Video } from './types';

export default function App() {
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-[#FF2B2B] selection:text-white relative">
      <Navbar />

      <main className="flex-1">
        <Hero stats={CHANNEL_STATS} />
        <AboutSection />
        <LeadMagnetStrip />
        <TopicsSection onSelectVideo={(video) => setActiveVideo(video)} />
        <CalculatorSection />
        <ProductsSection />
        <TestimonialSection />
        <FaqSection />
      </main>

      <Footer />

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
}
