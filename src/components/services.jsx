import React from "react";
import { motion } from "motion/react";
import {
  Code2,
  Palette,
  Cpu,
  Rocket,
  Monitor,
  Layers,
  ArrowRight,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Web Development",
      desc: "Building high-performance, scalable web architectures with Next.js and Node.js.",
      icon: <Code2 size={24} />,
      accent: "bg-blue-500",
    },
    {
      title: "UI/UX Design",
      desc: "Creating intuitive, visually stunning interfaces focused on user engagement.",
      icon: <Palette size={24} />,
      accent: "bg-pink-500",
    },
    {
      title: "AI Integrations",
      desc: "Infusing intelligent capabilities and automation into modern digital products.",
      icon: <Cpu size={24} />,
      accent: "bg-[#D4FF00]",
    },
    {
      title: "Full Stack Apps",
      desc: "End-to-end development from database architecture to frontend deployment.",
      icon: <Layers size={24} />,
      accent: "bg-purple-500",
    },
    {
      title: "Creative Direction",
      desc: "Shaping the visual identity and strategic narrative of digital brands.",
      icon: <Monitor size={24} />,
      accent: "bg-orange-500",
    },
    {
      title: "Performance",
      desc: "Optimizing digital experiences for lightning-fast speeds and SEO dominance.",
      icon: <Rocket size={24} />,
      accent: "bg-emerald-500",
      glow: "shadow-[0_0_30px_-5px_rgba(16,185,129,0.3)]",
    },
  ];

  return (
    <section
      id="services"
      className="py-24 md:py-40 bg-zinc-950 relative overflow-hidden"
    >
      {/* Background oversized text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none select-none overflow-hidden opacity-[0.02]">
        <h2 className="text-[25vw] font-black uppercase tracking-tighter whitespace-nowrap leading-none">
          CREATE • CODE • DESIGN • DEPLOY
        </h2>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-6"
          >
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#D4FF00]">
              Services
            </span>
            <div className="h-[1px] w-20 bg-[#D4FF00]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter"
          >
            Capabilities <br />
            <span className="text-white/20">of the Forge</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`group relative bg-zinc-900 border border-white/5 p-12 rounded-[40px] hover:bg-black transition-all duration-500 hover:border-white/20 hover:scale-[1.02] ${service.glow}`}
            >
              <div
                className={`w-16 h-16 rounded-[20px] ${service.accent} flex items-center justify-center text-black mb-10 group-hover:rotate-12 transition-all duration-500`}
              >
                {service.icon}
              </div>

              <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-6">
                {service.title}
              </h3>
              <p className="text-white/30 leading-snug text-base mb-10 font-medium">
                {service.desc}
              </p>

              <div className="flex items-center gap-3 text-[10px] font-black text-white/40 uppercase tracking-[0.3em] group-hover:text-white transition-colors">
                Forge Solution{" "}
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </div>

              {/* Dynamic Glow Overlay */}
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity rounded-[40px] ${service.accent.replace("bg-", "bg-")}`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
