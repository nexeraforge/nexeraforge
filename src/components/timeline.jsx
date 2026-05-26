import React from "react";
import { motion } from "motion/react";

export default function Timeline() {
  const milestones = [
    {
      year: "2022",
      title: "Foundation",
      desc: "Nexera Forge was established as a creative tech laboratory for digital experiments.",
      status: "Launched",
    },
    {
      year: "2023",
      title: "Expansion",
      desc: "Scaled to serve international clients across 5+ countries with AI-driven solutions.",
      status: "Growth",
    },
    {
      year: "2024",
      title: "Innovation",
      desc: "Pioneered new interaction models for immersive web experiences and 3D interfaces.",
      status: "Pioneering",
    },
    {
      year: "2025",
      title: "The Future",
      desc: "Pushing the boundaries of spatial computing and decentralized digital identities.",
      status: "Active",
    },
  ];

  return (
    <section className="py-24 md:py-40 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="mb-20">
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-8xl font-black text-black uppercase tracking-tighter"
          >
            Journey of <br />
            <span className="text-black/10">Creation</span>
          </motion.h2>
        </div>

        <div className="relative">
          {/* Horizontal Line */}
          <div className="absolute top-[4.5rem] left-0 w-full h-[1px] bg-black/10 hidden md:block" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-0 relative z-10">
            {milestones.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className="flex flex-col gap-8 md:px-8 border-l md:border-l-0 border-black/5 pl-8 md:pl-0"
              >
                <div className="flex flex-col gap-4">
                  <span className="text-4xl md:text-6xl font-black text-black leading-none">
                    {item.year}
                  </span>
                  <div className="w-4 h-4 rounded-full bg-[#D4FF00] border-4 border-white shadow-lg relative -left-10 md:left-0 md:mb-8" />
                </div>

                <div className="max-w-xs">
                  <span className="inline-block px-3 py-1 rounded-full bg-zinc-100 text-[10px] font-bold uppercase tracking-widest text-black/40 mb-4">
                    {item.status}
                  </span>
                  <h3 className="text-xl font-bold text-black uppercase tracking-tight mb-3">
                    {item.title}
                  </h3>
                  <p className="text-black/50 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
