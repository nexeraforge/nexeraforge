import React from "react";
import { motion } from "motion/react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 py-12 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-black rounded-sm rotate-45" />
            </div>
            <span className="font-bold text-lg tracking-tighter text-white">
              NEXERA FORGE
            </span>
          </div>

          <div className="text-white/30 text-xs font-medium uppercase tracking-[0.2em] text-center md:text-right">
            © {currentYear} NEXERA FORGE — All Rights Reserved.{" "}
            <br className="md:hidden" />
            Forging Ideas Into Digital Reality.
          </div>
        </div>
      </div>
    </footer>
  );
}
