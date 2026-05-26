import React from "react";
import Navbar from "../components/navbar";
import Hero from "../components/hero";
import About from "../components/about";
import Projects from "../components/projects";
import Services from "../components/services";
import Timeline from "../components/timeline";
import Stats from "../components/stats";
import Contact from "../components/contact";
import Footer from "../components/footer";

export default function LandingPage() {
  return (
    <main className="bg-black min-h-screen selection:bg-[#D4FF00] selection:text-black font-inter">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Services />
      <Timeline />
      <Stats />
      <Contact />
      <Footer />

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');

        :root {
          --accent: #D4FF00;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          background-color: black;
          font-family: 'Inter', sans-serif;
        }

        h1, h2, h3, h4, h5, h6, .font-heading {
          font-family: 'Space Grotesk', sans-serif;
        }

        .outline-text {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.3);
          color: transparent;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(0.95); }
        }

        .animate-pulse-custom {
          animation: pulse 3s infinite ease-in-out;
        }

        ::-webkit-scrollbar {
          width: 6px;
        }

        ::-webkit-scrollbar-track {
          background: #000;
        }

        ::-webkit-scrollbar-thumb {
          background: #333;
          border-radius: 10px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: var(--accent);
        }

        /* Custom selection color */
        ::selection {
          background: var(--accent);
          color: black;
        }
      `}</style>
    </main>
  );
}
