import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Code2, Database, Layout, Server,
  Cpu, Globe, Smartphone, Terminal, Sparkles,
  ShieldCheck
} from 'lucide-react';

const skills = [
  {
    name: "Frontend",
    icon: <Layout />,
    level: "90%",
    color: "from-cyan-400 to-blue-500",
    glowColor: "rgba(34, 211, 238, 0.15)",
    tools: ["React", "Tailwind", "Bootstrap", "Framer Motion"]
  },


  {
    name: "Backend",
    icon: <Server />,
    level: "90%",
    color: "from-emerald-400 to-teal-500",
    glowColor: "rgba(52, 211, 153, 0.15)",
    tools: ["Java", "Spring Boot", "REST API", "Microservices"]
  },

  {
    name: "Database",
    icon: <Database />,
    level: "80%",
    color: "from-orange-400 to-red-500",
    glowColor: "rgba(251, 146, 60, 0.15)",
    tools: ["MySQL", "MongoDB", "PostgreSQL"]
  },

  {
    name: "Tools",
    icon: <Terminal />,
    level: "75%",
    color: "from-purple-400 to-pink-500",
    glowColor: "rgba(192, 132, 252, 0.15)",
    tools: ["Git", "Postman", "Docker", "VS Code", "IntelliJ"]
  },

  {
    name: "Security",
    icon: <ShieldCheck />,
    level: "90%",
    color: "from-yellow-400 to-orange-500",
    glowColor: "rgba(250, 204, 21, 0.15)",
    tools: ["Spring Security", "JWT", "Authentication", "OAuth2"]
  },

  {
    name: "Core Concepts",
    icon: <Cpu />,
    level: "92%",
    color: "from-blue-400 to-indigo-600",
    glowColor: "rgba(96, 165, 250, 0.15)",
    tools: ["DSA", "OOP", "System Design"]
  },

  {
    name: "Core Web",
    icon: <Layout />,
    level: "90%",
    color: "from-cyan-400 to-blue-500",
    glowColor: "rgba(34, 211, 238, 0.15)",
    tools: ["JavaScript", "HTML", "CSS"]
  },
];

const SkillCard = ({ skill, index }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      className="relative h-72 w-full [perspective:1000px] group/skill"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={`absolute -inset-4 opacity-0 group-hover/skill:opacity-30 blur-[80px] rounded-full transition-opacity duration-700 pointer-events-none bg-gradient-to-br ${skill.color}`}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1, duration: 0.8 }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d"
        }}
        className="relative w-full h-full rounded-[32px] bg-[#050505]/90 backdrop-blur-2xl border border-white/5 p-8 cursor-pointer shadow-2xl overflow-visible transition-colors duration-500 hover:border-white/20"
      >
        <div className={`absolute -inset-px bg-gradient-to-br ${skill.color} rounded-[32px] opacity-0 group-hover/skill:opacity-10 transition-opacity duration-500`} />

        <div style={{ transform: "translateZ(75px)" }} className="flex flex-col h-full relative z-10 text-left">
          <div className="flex items-center justify-between mb-6">
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${skill.color} flex items-center justify-center text-zinc-950 shadow-lg group-hover/skill:scale-110 transition-transform duration-500`}>
              {React.cloneElement(skill.icon, { size: 28, strokeWidth: 2.5 })}
            </div>
            <div className={`text-[9px] font-mono tracking-widest uppercase italic font-bold opacity-40 group-hover/skill:opacity-100 transition-opacity bg-gradient-to-r ${skill.color} bg-clip-text text-transparent`}>
              Production Ready
            </div>
          </div>

          <h3 className="text-2xl font-black text-white mb-3 tracking-tighter transition-colors">
            {skill.name}
          </h3>

          <div className="flex flex-wrap gap-2 mb-6" style={{ transform: "translateZ(40px)" }}>
            {skill.tools.map(tool => (
              <span key={tool} className="text-[9px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 bg-white/5 text-white border  rounded-md group-hover/skill:text-zinc-200 transition-all"
                style={{
                  borderColor: 'var(--primary-accent)',
                  color: 'white',
                  boxShadow: `0 0 10px -5px var(--primary-accent)`
                }} >
                {tool}
              </span>
            ))}
          </div>

          <div className="mt-auto" style={{ transform: "translateZ(50px)" }}>
            <div className="flex justify-between items-end text-[10px] mb-2">
              <span className="text-zinc-600 font-mono font-bold uppercase tracking-widest">Efficiency</span>
              <span className={`font-black font-mono bg-gradient-to-r ${skill.color} bg-clip-text text-transparent`}>{skill.level}</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: skill.level }}
                transition={{ duration: 2, ease: "circOut" }}
                className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const SkillsSection = () => {
  return (
    <section className="py-16 relative overflow-hidden bg-[#020202]">

      <div className="absolute inset-0 pointer-events-none">

        <div
          className="absolute -top-24 -left-24 w-[500px] h-[500px] blur-[160px] opacity-[0.12] transition-colors duration-1000 rounded-full"
          style={{ backgroundColor: 'var(--primary-accent)' }}
        />

        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] blur-[200px] opacity-[0.08] transition-colors duration-1000 rounded-full"
          style={{ backgroundColor: 'var(--primary-accent)' }}
        />

        <div
          className="absolute top-1/2 right-0 -translate-y-1/2 w-[400px] h-[400px] blur-[150px] opacity-[0.05] transition-colors duration-1000 rounded-full"
          style={{ backgroundColor: 'var(--primary-accent)' }}
        />
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 px-6">
        <div
          className="text-left space-y-3 border-l-2 pl-6 md:pl-8 relative transition-colors duration-700 mb-12"
          style={{ borderLeftColor: 'var(--primary-accent)' }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/5 bg-white/5 w-fit">
            <Sparkles size={12} className="animate-pulse" style={{ color: 'var(--primary-accent)' }} />
            <span className="text-[10px] font-mono text-white tracking-[0.3em] uppercase font-bold">
              Skills & Tools <span className="inline-block"></span>
            </span>
          </div>

          <h2 className="text-5xl md:text-8xl font-black text-white leading-[0.9] md:leading-[0.85] tracking-tighter uppercase">
            <span className="inline-block whitespace-nowrap">Tech 🔥</span>
            <br />
            <span
              className="text-transparent bg-clip-text inline-block"
              style={{ backgroundImage: 'linear-gradient(to right, var(--primary-accent), #ffffff)' }}
            >
              Stack
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 perspective">
          {skills.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;