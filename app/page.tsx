import Header from '@/components/ui/Header';
import HeroSection from '@/components/hero/HeroSection';

import FeaturedWorks from '@/components/projects/FeaturedWorks';
import AboutSection from '@/components/about/AboutSection';
import InspoGallery from '@/components/inspo/InspoGallery';
import PersonalProjects from '@/components/projects/PersonalProjects';
import Footer from '@/components/footer/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-deep-black text-white selection:bg-deep-red selection:text-white">
      <Header />
      <HeroSection />

      <FeaturedWorks />
      <AboutSection />
      <InspoGallery />
      <PersonalProjects />
      <Footer />
    </main>
  );
}
