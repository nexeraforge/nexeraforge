import React from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      id: "01",
      title: "Nexus4KCET",
      category: "Web Application",
      image:
        "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop",
      color: "#3B82F6",
      size: "large",
    },
    {
      id: "02",
      title: "CodeNova",
      category: "AI Platform",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop",
      color: "#D4FF00",
      size: "small",
    },
    {
      id: "03",
      title: "VARDAAN",
      category: "Digital Identity",
      image:
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop",
      color: "#F97316",
      size: "small",
    },
    {
      id: "04",
      title: "AI Web Agency",
      category: "Productivity Tool",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2026&auto=format&fit=crop",
      color: "#A855F7",
      size: "medium",
    },
  ];

  return (
    <section
      id="projects"
      className="py-24 md:py-40 bg-black text-white border-y border-white/5"
    >
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.9]">
              Featured <br />
              <span
                className="text-transparent"
                style={{ WebkitTextStroke: "1px rgba(255,255,255,0.3)" }}
              >
                Projects
              </span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-white/40 max-w-xs text-sm uppercase tracking-widest font-bold leading-relaxed"
          >
            A selection of my most impactful digital products and creative
            engineering experiments.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-1 gap-y-20">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className={`group relative overflow-hidden cursor-pointer ${
                project.size === "large"
                  ? "md:col-span-12 h-[600px]"
                  : project.size === "medium"
                    ? "md:col-span-7 h-[450px]"
                    : "md:col-span-5 h-[450px]"
              }`}
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="text-xl font-bold font-heading text-[#D4FF00]">
                  {project.id}
                </span>
                <div className="h-[1px] flex-1 bg-white/10" />
              </div>

              {/* Image Container with Brutalist Border */}
              <div className="relative aspect-video md:aspect-auto h-full rounded-2xl overflow-hidden border border-white/10">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/20 transition-colors duration-500" />
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end z-10">
                  <div className="flex justify-between items-end">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#D4FF00] mb-2 block">
                        {project.category}
                      </span>
                      <h3 className="text-4xl md:text-7xl font-black uppercase tracking-tighter transform group-hover:-translate-y-2 transition-transform duration-500">
                        {project.title}
                      </h3>
                    </div>
                    <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-[#D4FF00] group-hover:text-black transition-all duration-300">
                      <ArrowRight size={24} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-20 flex justify-center"
        >
          <button className="px-12 py-6 rounded-full border border-white/20 text-sm font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-300">
            View All Experiments
          </button>
        </motion.div>
      </div>
    </section>
  );
}
