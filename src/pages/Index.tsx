import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";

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
        {/* Additional sections can be added here */}
        <div className="h-screen bg-bg" />
      </div>
    </>
  );
};

export default Index;
