import React from "react";
import { motion } from "motion/react";
import { Mail, Github, Twitter, Instagram, ArrowUpRight } from "lucide-react";

export default function Contact() {
  const socials = [
    { icon: <Twitter size={20} />, href: "#" },
    { icon: <Github size={20} />, href: "#" },
    { icon: <Instagram size={20} />, href: "#" },
  ];

  return (
    <section
      id="contact"
      className="py-24 md:py-40 bg-zinc-950 relative overflow-hidden"
    >
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600 blur-[180px] rounded-full animate-pulse" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter leading-[0.9] mb-12"
            >
              Let's build <br />
              <span className="text-[#D4FF00]">something</span> <br />
              <span className="text-white/20">iconic.</span>
            </motion.h2>

            <div className="flex flex-col gap-8">
              <a
                href="mailto:hello@nexera.forge"
                className="group flex items-center gap-6 text-2xl md:text-4xl font-bold text-white hover:text-[#D4FF00] transition-colors"
              >
                <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#D4FF00] transition-colors">
                  <Mail size={24} />
                </div>
                hello@nexera.forge
              </a>

              <div className="flex gap-4">
                {socials.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    className="w-14 h-14 rounded-2xl border border-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/5 transition-all"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="bg-zinc-900 border border-white/5 p-10 md:p-16 rounded-[48px]"
          >
            <form className="flex flex-col gap-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="flex flex-col gap-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="bg-transparent border-b border-white/10 py-4 text-white placeholder:text-white/10 focus:outline-none focus:border-[#D4FF00] transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="bg-transparent border-b border-white/10 py-4 text-white placeholder:text-white/10 focus:outline-none focus:border-[#D4FF00] transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">
                  Project Details
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell me about your vision..."
                  className="bg-transparent border-b border-white/10 py-4 text-white placeholder:text-white/10 focus:outline-none focus:border-[#D4FF00] transition-colors resize-none"
                />
              </div>

              <button className="group w-full bg-white text-black py-6 rounded-3xl font-black uppercase tracking-widest hover:bg-[#D4FF00] transition-all transform hover:scale-[1.02] flex items-center justify-center gap-3">
                Send Message
                <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
