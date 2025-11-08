"use client";

import { useEffect, useRef } from "react";
import Navbar from "@/components/landingpage/Navbar";
import Hero from "@/components/landingpage/Hero";
import About from "@/components/landingpage/About";
import Services from "@/components/landingpage/Services";
import Contact from "@/components/landingpage/Contact";
import Footer from "@/components/landingpage/Footer";

export default function Home() {
  const observedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const container = observedRef.current;
    if (!container) return;

    const revealables = Array.from(
      container.querySelectorAll<HTMLElement>("[data-reveal]")
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-6");
          }
        });
      },
      { threshold: 0.15 }
    );

    revealables.forEach((el) => {
      el.classList.add(
        "opacity-0",
        "translate-y-6",
        "transition",
        "duration-700"
      );
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main ref={observedRef as any}>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Contact />
      <Footer />
    </main>
  );
}
