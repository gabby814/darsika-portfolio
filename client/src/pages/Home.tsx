import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";
import { useEffect } from "react";

export default function Home() {
  
  // Custom cursor effect setup (optional, but adds to the feel)
  useEffect(() => {
    // You could add a custom cursor component here if desired
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-cyan-500/30">
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <footer className="py-8 text-center text-white/30 text-sm border-t border-white/5 bg-black/20 backdrop-blur-sm">
        <p>© 2025 Darsika Nagaraja. All rights reserved.</p>
        <p className="mt-2">Built with React, Three.js & Tailwind CSS</p>
      </footer>
    </div>
  );
}
