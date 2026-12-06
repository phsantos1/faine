import { useCallback, useEffect, useState } from 'react';
import { BookingDialog } from './components/BookingDialog';
import { CareJourney } from './components/CareJourney';
import { CareTrustStrip } from './components/CareTrustStrip';
import { CategoryHighlights } from './components/CategoryHighlights';
import { CinematicHero } from './components/CinematicHero';
import { ConditionsBanner } from './components/ConditionsBanner';
import { FAQ } from './components/FAQ';
import { FaineExperience } from './components/FaineExperience';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Location } from './components/Location';
import { Manifesto } from './components/Manifesto';
import { Professionals } from './components/Professionals';
import { TreatmentExplorer } from './components/TreatmentExplorer';
import { WellnessExperience } from './components/WellnessExperience';
import type { ServiceCategoryId } from './content/services';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<
    string | undefined
  >(undefined);
  const [activeCategoryId, setActiveCategoryId] =
    useState<ServiceCategoryId>('rosto');
  const [customHeroVideoUrl, setCustomHeroVideoUrl] = useState<string | null>(
    null
  );

  useEffect(() => {
    return () => {
      if (customHeroVideoUrl) {
        URL.revokeObjectURL(customHeroVideoUrl);
      }
    };
  }, [customHeroVideoUrl]);

  const handleOpenBooking = useCallback((serviceName?: string) => {
    setPreselectedService(serviceName);
    setBookingOpen(true);
  }, []);

  const handleCloseBooking = useCallback(() => {
    setBookingOpen(false);
  }, []);

  const handleUploadHeroVideo = useCallback((newUrl: string | null) => {
    setCustomHeroVideoUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return newUrl;
    });
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#FAF8F5] text-[#292522]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#292522] focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-[0.14em] focus:text-[#FAF8F5]"
      >
        Ir para o conteúdo principal
      </a>

      <Header onOpenBooking={handleOpenBooking} />

      <main id="conteudo-principal" className="w-full overflow-x-clip">
        <CinematicHero
          onOpenBooking={handleOpenBooking}
          heroVideoSrc={customHeroVideoUrl}
        />
        <CareTrustStrip />
        <CategoryHighlights onSelectCategory={setActiveCategoryId} />
        <Manifesto />
        <CareJourney />
        <ConditionsBanner onOpenBooking={handleOpenBooking} />
        <TreatmentExplorer
          activeCategoryId={activeCategoryId}
          onSelectCategory={setActiveCategoryId}
          onOpenBooking={handleOpenBooking}
        />
        <WellnessExperience onOpenBooking={handleOpenBooking} />
        <Professionals />
        <FaineExperience />
        <FAQ />
        <Location onOpenBooking={handleOpenBooking} />
        <FinalCTA onOpenBooking={handleOpenBooking} />
      </main>

      <Footer
        hasCustomHeroVideo={Boolean(customHeroVideoUrl)}
        onUploadHeroVideo={handleUploadHeroVideo}
        onOpenBooking={handleOpenBooking}
      />

      <BookingDialog
        isOpen={bookingOpen}
        initialProcedure={preselectedService}
        onClose={handleCloseBooking}
      />
    </div>
  );
}
