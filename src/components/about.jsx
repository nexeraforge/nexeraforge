import React from "react";
import { motion } from "motion/react";
import { Target, Code, PenTool, Sparkles } from "lucide-react";

export default function About() {
  const stats = [
    {
      label: "Codebase",
      icon: <Code size={20} />,
      text: "Clean, modular, scalable.",
    },
    {
      label: "Design",
      icon: <PenTool size={20} />,
      text: "Pixel perfect, user centric.",
    },
    {
      label: "Vision",
      icon: <Target size={20} />,
      text: "Future-proof solutions.",
    },
  ];

  return (
    <section
      id="about"
      className="py-24 md:py-40 bg-white relative overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <div className="flex items-center gap-2 mb-8">
              <div className="w-12 h-[1px] bg-black" />
              <span className="text-xs font-bold uppercase tracking-widest text-black/40">
                The Vision
              </span>
            </div>

            <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-black uppercase mb-12 leading-[1]">
              CRAFTING IDEAS <br />
              <span className="text-black/20 italic">INTO EXPERIENCES</span>
            </h2>

            <p className="text-xl md:text-2xl text-black/70 leading-snug mb-12 font-medium">
              Nexera Forge is where code meets creativity. We don't just build
              websites; we build immersive digital journeys that define the
              future of interaction.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {stats.map((stat, idx) => (
                <div key={idx} className="group">
                  <div className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center mb-4 group-hover:bg-black group-hover:text-white transition-all duration-300">
                    {stat.icon}
                  </div>
                  <h4 className="font-bold text-sm uppercase tracking-tight mb-2">
                    {stat.label}
                  </h4>
                  <p className="text-black/50 text-xs leading-relaxed">
                    {stat.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-square relative rounded-[40px] overflow-hidden bg-zinc-100 group">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-transparent" />
              <img
                src="https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop"
                alt="Digital Art"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
              />

              {/* Floating Badge */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-12 right-12 w-32 h-32 md:w-40 md:h-40 pointer-events-none"
              >
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <path
                    id="circlePath"
                    d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    fill="transparent"
                  />
                  <text className="text-[8px] uppercase font-bold tracking-[0.2em] fill-black">
                    <textPath xlinkHref="#circlePath">
                      Nexera Forge • Digital Reality • Innovation • Design •
                      Code •
                    </textPath>
                  </text>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center">
                    <Sparkles size={20} className="text-black" />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Accent Card */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-10 -left-10 bg-black text-white p-8 rounded-3xl hidden md:block max-w-[280px] shadow-2xl border border-white/10"
            >
              <h5 className="text-3xl font-black mb-2 tracking-tighter">
                100%
              </h5>
              <p className="text-white/50 text-sm font-medium uppercase tracking-widest leading-tight">
                Commitment to excellence and pushing boundaries.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
