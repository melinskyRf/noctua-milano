import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import MenuSection from "@/components/MenuSection";
import ExperienceSection from "@/components/ExperienceSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ReservationsSection from "@/components/ReservationsSection";
import Footer from "@/components/Footer";

const Index = () => {
  const [loading, setLoading] = useState(true);

  const handleComplete = useCallback(() => setLoading(false), []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen onComplete={handleComplete} />}
      </AnimatePresence>

      <div
        className="transition-opacity duration-500 ease-out"
        style={{ opacity: loading ? 0 : 1 }}
      >
        <Navbar />
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <MenuSection />
        <GallerySection />
        <TestimonialsSection />
        <ReservationsSection />
        <Footer />
      </div>
    </>
  );
};

export default Index;
