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
        className="transition-opacity duration-500 ease-out scroll-smooth"
        style={{ opacity: loading ? 0 : 1 }}
      >
        <Navbar />
        <div id="hero"><HeroSection /></div>
        <AboutSection />
        <ExperienceSection />
        <div id="menu"><MenuSection /></div>
        <div id="gallery"><GallerySection /></div>
        <TestimonialsSection />
        <div id="reservations"><ReservationsSection /></div>
        <Footer />
      </div>
    </>
  );
};

export default Index;
