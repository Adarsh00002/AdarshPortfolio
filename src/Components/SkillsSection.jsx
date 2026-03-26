import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Database, Layout, Server,
  Cpu, Terminal, Sparkles, ShieldCheck
} from 'lucide-react';

const skills = [
  {
    name: "Frontend",
    icon: <Layout />,
    level: "90%",
    color: "from-cyan-400 to-blue-500",
    tools: ["React", "Tailwind", "Bootstrap", "Framer Motion"]
  },
  {
    name: "Backend",
    icon: <Server />,
    level: "90%",
    color: "from-emerald-400 to-teal-500",
    tools: ["Java", "Spring Boot", "REST API", "Microservices"]
  },
  {
    name: "Database",
    icon: <Database />,
    level: "80%",
    color: "from-orange-400 to-red-500",
    tools: ["MySQL", "MongoDB", "PostgreSQL"]
  },
  {
    name: "Tools",
    icon: <Terminal />,
    level: "75%",
    color: "from-purple-400 to-pink-500",
    tools: ["Git", "Postman", "Docker", "VS Code", "IntelliJ"]
  },
  {
    name: "Security",
    icon: <ShieldCheck />,
    level: "90%",
    color: "from-yellow-400 to-orange-500",
    tools: ["Spring Security", "JWT", "Authentication", "OAuth2"]
  },
  {
    name: "Core Concepts",
    icon: <Cpu />,
    level: "92%",
    color: "from-blue-400 to-indigo-600",
    tools: ["DSA", "OOP", "System Design"]
  },
  {
    name: "Core Web",
    icon: <Layout />,
    level: "90%",
    color: "from-cyan-400 to-blue-500",
    tools: ["JavaScript", "HTML", "CSS"]
  },
];

const SkillCard = ({ skill, index }) => {
  const isMobile = window.matchMedia("(hover: none)").matches;

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e) => {
    if (isMobile) return;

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
      className="relative h-72 w-full [perspective:1000px]"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Glow */}
      <div
        className={`absolute -inset-4 blur-[80px] rounded-full opacity-20 bg-gradient-to-br ${skill.color}`}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        whileHover={!isMobile ? { scale: 1.03 } : {}}
        whileTap={isMobile ? { scale: 0.95 } : {}}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1, duration: 0.6 }}
        style={{
          rotateX: isMobile ? 0 : rotateX,
          rotateY: isMobile ? 0 : rotateY,
          transformStyle: "preserve-3d"
        }}
        className="relative w-full h-full rounded-[28px] bg-[#050505]/90 backdrop-blur-2xl border border-white/10 p-6 cursor-pointer shadow-xl overflow-hidden"
      >
        {/* Border Gradient */}
        <div className={`absolute inset-0 rounded-[28px] opacity-10 bg-gradient-to-br ${skill.color}`} />

        <div className="relative z-10 flex flex-col h-full text-left">

          {/* Top */}
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${skill.color} flex items-center justify-center text-black`}>
              {React.cloneElement(skill.icon, { size: 24 })}
            </div>

            <span className="text-[10px] font-mono opacity-60">
              Production Ready
            </span>
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-white mb-3">
            {skill.name}
          </h3>

          {/* Tools */}
          <div className="flex flex-wrap gap-2 mb-4">
            {skill.tools.map(tool => (
              <span
                key={tool}
                className="text-[10px] px-2 py-1 bg-white/5 rounded border border-white/10"
              >
                {tool}
              </span>
            ))}
          </div>

          {/* Progress */}
          <div className="mt-auto">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-zinc-500">Efficiency</span>
              <span className="text-white font-bold">{skill.level}</span>
            </div>

            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: skill.level }}
                transition={{ duration: 1.5 }}
                className={`h-full bg-gradient-to-r ${skill.color}`}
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

      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute -top-24 -left-24 w-[400px] h-[400px] blur-[120px] opacity-10 rounded-full"
          style={{ backgroundColor: 'var(--primary-accent)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Heading */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={14} style={{ color: 'var(--primary-accent)' }} />
            <span className="text-xs tracking-widest text-white/70 uppercase">
              Skills & Tools
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-black text-white">
            Tech <span style={{ color: 'var(--primary-accent)' }}>Stack</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;