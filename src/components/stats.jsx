import React from "react";
import { motion } from "motion/react";
import { Award, Users, Briefcase, Zap } from "lucide-react";

export default function Stats() {
  const stats = [
    {
      label: "Projects Completed",
      value: "20+",
      icon: <Briefcase className="text-blue-500" />,
    },
    {
      label: "Happy Users",
      value: "1K+",
      icon: <Users className="text-[#D4FF00]" />,
    },
    {
      label: "Products Built",
      value: "5+",
      icon: <Zap className="text-orange-500" />,
    },
    {
      label: "Design Awards",
      value: "3",
      icon: <Award className="text-purple-500" />,
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-black overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative bg-zinc-900 border border-white/5 p-10 rounded-[32px] overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-8 transform group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>

              <h4 className="text-5xl font-black text-white tracking-tighter mb-2">
                {stat.value}
              </h4>
              <p className="text-white/40 text-xs font-bold uppercase tracking-widest">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
