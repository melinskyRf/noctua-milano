import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import restaurantBg from "@/assets/restaurant-bg.jpg";

const ROLES = ["Modern", "Italian", "Luxury", "Signature"];
const VIDEO_URL = "https://videos.pexels.com/video-files/4253193/4253193-uhd_2560_1440_25fps.mp4";

const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        ".name-reveal",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2 },
        0.1
      );
      tl.fromTo(
        ".blur-in",
        { opacity: 0, filter: "blur(10px)", y: 20 },
        { opacity: 1, filter: "blur(0px)", y: 0, duration: 1, stagger: 0.1 },
        0.3
      );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="min-h-screen flex flex-col items-center justify-center text-center relative overflow-hidden"
    >
      {/* Restaurant image background */}
      <img
        src={restaurantBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Video overlay */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-1/2 left-1/2 min-w-full min-h-full -translate-x-1/2 -translate-y-1/2 object-cover opacity-40 mix-blend-luminosity"
        src={VIDEO_URL}
      />
      <div className="absolute inset-0 bg-bg/40" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bg to-transparent" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-bg/50 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-4">
        <span className="blur-in text-xs text-muted uppercase tracking-[0.3em] mb-8">
          EST. 2019 — FINE DINING
        </span>

        <h1 className="name-reveal text-6xl md:text-8xl lg:text-9xl font-display italic leading-[0.9] tracking-tight text-text mb-6">
          Noctua
        </h1>

        <p className="blur-in text-lg md:text-xl text-text/90 mb-4">
          A{" "}
          <span key={roleIndex} className="font-display italic text-text animate-fade-in-up inline-block">
            {ROLES[roleIndex]}
          </span>{" "}
          dining experience.
        </p>

        <p className="blur-in text-sm md:text-base text-muted leading-relaxed max-w-md mb-12">
          Where culinary artistry meets unforgettable moments. Every plate is
          crafted with passion, precision, and the finest seasonal ingredients.
        </p>

        <div className="blur-in flex gap-4">
          <div className="relative group">
            <span className="absolute inset-0 -m-[2px] rounded-full gradient-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative block px-7 py-3.5 bg-text text-bg text-sm rounded-full cursor-pointer transition-transform duration-200 hover:scale-105">
              View Menu
            </span>
          </div>
          <div className="relative group">
            <span className="absolute inset-0 -m-[2px] rounded-full gradient-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative block px-7 py-3.5 bg-bg text-text text-sm rounded-full border-2 border-stroke cursor-pointer transition-transform duration-200 hover:scale-105">
              Reserve Table
            </span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 blur-in">
        <span className="text-xs text-muted uppercase tracking-[0.2em]">
          Scroll
        </span>
        <div className="relative w-px h-10 bg-stroke overflow-hidden">
          <div className="absolute w-full h-2 gradient-accent rounded-full animate-scroll-down" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
