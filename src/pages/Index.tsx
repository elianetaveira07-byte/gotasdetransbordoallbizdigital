import { useEffect } from 'react';
import Navbar from '@/components/guia/Navbar';
import PerfilProfissionalSection from '@/components/guia/PerfilProfissionalSection';
import FamilySection from '@/components/guia/FamilySection';
import CarouselSection from '@/components/guia/CarouselSection';
import InstitutionsSection from '@/components/guia/InstitutionsSection';
import CrerEmCasa from '@/components/guia/CrerEmCasa';
import VantagensSection from '@/components/guia/VantagensSection';
import GratuitosSection from '@/components/guia/GratuitosSection';
import MarketingSection from '@/components/guia/MarketingSection';
import ConclusaoSection from '@/components/guia/ConclusaoSection';
import Footer from '@/components/guia/Footer';
import ScrollToTop from '@/components/guia/ScrollToTop';
import WelcomeScreen from '@/components/guia/WelcomeScreen';
import { setPageMeta } from '@/lib/pageMeta';

const Index = () => {
  useEffect(() => {
    setPageMeta(
      'Diego Allas — Marketing, operação e IA',
      'Conheça a história, a trajetória e os projetos de Diego Allas em marketing, food service, operação e inteligência artificial em Goiânia.',
    );
  }, []);

  return (
    <div className="scroll-smooth">
      <Navbar />
      <PerfilProfissionalSection />
      <FamilySection />
      <CarouselSection />
      <InstitutionsSection />
      <CrerEmCasa />
      <VantagensSection />
      <GratuitosSection />
      <MarketingSection />
      <ConclusaoSection />
      <Footer />
      <ScrollToTop />
      <WelcomeScreen />
    </div>
  );
};

export default Index;
