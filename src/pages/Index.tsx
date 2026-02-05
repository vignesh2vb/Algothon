import { useState } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import GallerySection from '@/components/GallerySection';
import DomainsSection from '@/components/DomainsSection';
import UniqueSection from '@/components/UniqueSection';
import EventDetailsSection from '@/components/EventDetailsSection';
import EventsSection from '@/components/EventsSection';
import BenefitsSection from '@/components/BenefitsSection';
import FacultySection from '@/components/FacultySection';
import FAQSection from '@/components/FAQSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import RegistrationDialog from '@/components/RegistrationDialog';
import EventRegistrationDialog from '@/components/EventRegistrationDialog';
import RegistrationChoiceDialog from '@/components/RegistrationChoiceDialog';

const Index = () => {
  const [isChoiceOpen, setIsChoiceOpen] = useState(false);
  const [isAlgothonOpen, setIsAlgothonOpen] = useState(false);
  const [isAlgotronOpen, setIsAlgotronOpen] = useState(false);

  return (
    <div className="relative z-10 min-h-screen bg-transparent text-foreground overflow-x-hidden cursor-custom">
      <Navbar onRegisterClick={() => setIsChoiceOpen(true)} />
      <HeroSection onRegisterClick={() => setIsChoiceOpen(true)} />
      <AboutSection />
      <GallerySection />
      <DomainsSection />
      <UniqueSection />
      <EventDetailsSection />
      <EventsSection />
      <BenefitsSection />
      <FacultySection />
      <FAQSection />
      <ContactSection />
      <Footer />

      {/* Registration Flow */}
      <RegistrationChoiceDialog
        open={isChoiceOpen}
        onOpenChange={setIsChoiceOpen}
        onSelectAlgothon={() => setIsAlgothonOpen(true)}
        onSelectAlgotron={() => setIsAlgotronOpen(true)}
      />

      <RegistrationDialog
        open={isAlgothonOpen}
        onOpenChange={setIsAlgothonOpen}
      />

      <EventRegistrationDialog
        open={isAlgotronOpen}
        onOpenChange={setIsAlgotronOpen}
      />
    </div>
  );
};

export default Index;
