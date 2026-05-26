import React from "react";
import { motion } from "motion/react";
import { ArrowDownRight, Globe, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center bg-black overflow-hidden px-6 pt-24 pb-12">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-[#D4FF00]/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-[1400px] mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="px-3 py-1 rounded-full border border-white/20 text-[10px] font-bold text-white uppercase tracking-[0.2em] bg-white/5">
                Available for projects
              </span>
              <div className="w-2 h-2 rounded-full bg-[#D4FF00] animate-pulse" />
            </div>

            <h1 className="text-[12vw] md:text-[8vw] leading-[0.85] font-black tracking-tighter text-white uppercase mb-8">
              NEXERA <br />
              <span
                className="text-transparent outline-text block md:inline"
                style={{ WebkitTextStroke: "1px rgba(255,255,255,0.3)" }}
              >
                FORGE
              </span>
            </h1>

            <p className="text-xl md:text-3xl text-white/60 font-light leading-tight mb-12 max-w-2xl">
              BUILDING DIGITAL EXPERIENCES{" "}
              <span className="text-white font-bold">BEYOND CODE.</span>
              <br />
              Developer. Designer. Creator. Turning ideas into immersive digital
              products.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="group flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-[#D4FF00] transition-all duration-300 transform hover:scale-105">
                View Work
                <ArrowDownRight className="group-hover:rotate-45 transition-transform" />
              </button>
              <button className="flex items-center gap-3 border border-white/20 text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-white/10 transition-all duration-300">
                Let's Build
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 relative hidden lg:block"
          >
            <div className="relative aspect-[3/4] rounded-[60px] overflow-hidden border border-white/10 group">
              <img
                src="https://images.unsplash.com/photo-1635332043388-5a413813e97e?q=80&w=1932&auto=format&fit=crop"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                alt="Product Mockup"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-10 left-10">
                <span className="text-[10px] font-bold text-[#D4FF00] uppercase tracking-widest mb-2 block">
                  Latest Release
                </span>
                <h3 className="text-2xl font-bold text-white uppercase tracking-tighter">
                  Nexus Core V2
                </h3>
              </div>
            </div>

            {/* Overlapping Floating Card */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-12 -left-12 bg-white p-6 rounded-3xl shadow-2xl w-48"
            >
              <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center text-white mb-4">
                <Zap size={20} fill="#D4FF00" color="#D4FF00" />
              </div>
              <p className="text-black text-xs font-bold uppercase tracking-widest leading-tight">
                Optimized Performance System
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating Cards / Visuals */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 md:mt-24">
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="group relative h-64 md:h-80 bg-zinc-900 rounded-3xl overflow-hidden p-8 flex flex-col justify-between border border-white/5 hover:border-[#D4FF00]/30 transition-colors"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-600/20 flex items-center justify-center text-blue-500">
              <Globe size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-2 uppercase tracking-tight">
                Global Reach
              </h3>
              <p className="text-white/40 text-sm leading-relaxed">
                Building experiences that transcend borders and scale
                infinitely.
              </p>
            </div>
            <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-2 h-2 rounded-full bg-[#D4FF00]" />
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="group relative h-64 md:h-80 bg-[#D4FF00] rounded-3xl overflow-hidden p-8 flex flex-col justify-between transform md:-translate-y-12 shadow-2xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-black/10 flex items-center justify-center text-black">
              <Zap size={24} fill="currentColor" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-black mb-2 uppercase tracking-tight">
                Fast Execution
              </h3>
              <p className="text-black/60 text-sm leading-relaxed font-medium">
                Rapid prototyping and seamless deployment for modern creators.
              </p>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-black/5 rounded-full blur-3xl" />
          </motion.div>

          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="group relative h-64 md:h-80 bg-zinc-900 rounded-3xl overflow-hidden p-8 flex flex-col justify-between border border-white/5 hover:border-blue-500/30 transition-colors"
          >
            <div className="flex -space-x-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-12 h-12 rounded-full border-2 border-zinc-900 bg-zinc-800 flex items-center justify-center overflow-hidden"
                >
                  <img
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i * 123}`}
                    alt="User"
                  />
                </div>
              ))}
              <div className="w-12 h-12 rounded-full border-2 border-zinc-900 bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
                +1K
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-2 uppercase tracking-tight">
                User Impact
              </h3>
              <p className="text-white/40 text-sm leading-relaxed">
                Impacting thousands through thoughtful design and engineering.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/0 via-white to-white/0" />
        <span className="text-[10px] uppercase tracking-[0.3em] text-white">
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
