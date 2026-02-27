import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, Terminal, Search, 
  Bot, Cog, Code 
} from "lucide-react";
import { Navbar } from "@/components/Navbar";

// ==========================================
// DATA
// ==========================================
const SKILLS = [
  { name: "Développement", percent: 100 },
  { name: "CSINT/OSINT", percent: 95 },
  { name: "Automatisation/Scripts", percent: 90 },
  { name: "Création d'outils", percent: 85 },
  { name: "Pentesting web", percent: 10 },
];

const TECH_STACK = [
  "TypeScript", "React", "Node.js", "Python", "Go", 
  "PostgreSQL", "Docker", "TailwindCSS", "Next.js", "GraphQL"
];

// ==========================================
// COMPONENT
// ==========================================
export default function Home() {
  const { scrollYProgress } = useScroll();
  const yHero = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-stars relative overflow-hidden text-white selection:bg-purple-500/30">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 max-w-6xl mx-auto flex flex-col items-center text-center min-h-screen justify-center">
        <motion.div style={{ y: yHero, opacity: opacityHero }} className="max-w-3xl z-10 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="mb-8 relative group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
            <img 
              src="/src/assets/profile.jpeg" 
              alt="Abdel" 
              className="relative w-32 h-32 md:w-48 md:h-48 rounded-full border-2 border-white/20 object-cover shadow-2xl animate-float"
            />
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-display font-extrabold text-white leading-tight mb-8 tracking-tighter"
          >
            Abdel
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255,255,255,0.3)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollTo('skills')}
              className="w-full sm:w-auto px-10 py-5 rounded-full font-bold bg-white text-black shadow-xl transition-all flex items-center justify-center gap-3 group"
            >
              Explorer mon univers
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="py-32 px-6 max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="card-linear p-10 md:p-20"
        >
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 text-white tracking-tight">À propos de moi</h2>
            <p className="text-slate-300 text-xl mb-12 leading-relaxed font-light">
              trop bogoss
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              {[
                { icon: Terminal, text: "Dev polyvalent", color: "purple" },
                { icon: Bot, text: "IA lover", color: "blue" },
                { icon: Search, text: "CSINT/OSINT", color: "emerald" }
              ].map((item, i) => (
                <motion.span 
                  key={i}
                  whileHover={{ 
                    y: -10, 
                    rotate: -5,
                    scale: 1.1,
                    transition: { type: "spring", stiffness: 400, damping: 10 }
                  }}
                  className={`px-6 py-3 bg-${item.color}-900/20 text-${item.color}-200 rounded-full font-medium border border-${item.color}-500/20 flex items-center gap-3 backdrop-blur-sm cursor-default`}
                >
                  <item.icon className="w-5 h-5" /> {item.text}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* --- SKILLS & TECH SECTION --- */}
      <section id="skills" className="py-32 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-20">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-display font-bold mb-12 text-white">Mes compétences</h2>
          <div className="space-y-8">
            {SKILLS.map((skill, index) => (
              <motion.div 
                key={skill.name} 
                className="group"
                whileHover={{ y: -5, rotate: 1 }}
              >
                <div className="flex justify-between mb-3">
                  <span className="font-medium text-slate-200 text-lg group-hover:text-white transition-colors">{skill.name}</span>
                  <span className="text-slate-400 font-mono">{skill.percent}%</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          id="tech"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-display font-bold mb-12 text-white">Stack technique</h2>
          <div className="flex flex-wrap gap-4">
            {TECH_STACK.map((tech, i) => (
              <motion.div
                key={tech}
                whileHover={{ 
                  y: -15, 
                  rotate: -8, 
                  scale: 1.15,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
                  zIndex: 20
                }}
                whileTap={{ scale: 0.9, rotate: 0 }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 300, damping: 15, delay: i * 0.05 }}
                className="px-6 py-4 card-linear font-medium text-slate-200 cursor-default border-white/5 text-lg"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-16 px-6 border-t border-white/5 text-center flex flex-col items-center">
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-slate-500 text-sm tracking-widest uppercase"
        >
          © {new Date().getFullYear()} Discord : abdel.web
        </motion.p>
      </footer>
    </div>
  );
}
