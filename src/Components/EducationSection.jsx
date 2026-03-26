import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { GraduationCap, BookOpen, Star, Calendar, Sparkles } from 'lucide-react';

const educationData = [
  {
    id: 1,
    degree: "B.Tech in Computer Science Engineering (Lateral Entry)",
    institution: "Bharat Ratna Sardar Vallabh Bhai Patel Government Engineering College, Basti (AKTU Affiliated)",
    duration: "2023 - 2026 (Pursuing)",
    description: "Currently pursuing B.Tech with a strong focus on backend development and microservices architecture. Actively building scalable web applications using Java and Spring Boot, with practical experience in REST APIs and system design.",
    skills: ["Java", "Spring Boot", "Microservices", "REST APIs", "System Design"],
    icon: <GraduationCap className="w-6 h-6" />
  },
  {
    id: 2,
    degree: "Diploma in Computer Science Engineering",
    institution: "Government Polytechnic, Unnao",
    duration: "2021 - 2023",
    description: "Established a strong foundation in programming and computer science fundamentals. Focused on problem-solving and logic building using C, while progressively learning Java, Data Structures, and modern web technologies including React, Tailwind CSS, and database management with MySQL.",
    skills: ["C", "Java", "OOPs", "Data Structures", "React", "Tailwind CSS", "MySQL"],
    icon: <BookOpen className="w-6 h-6" />
  },
  {
    id: 3,
    degree: "Senior Secondary",
    institution: "Chacha Nehru Smarak Inter College",
    duration: "2021",
    description: "Completed Senior Secondary education with a focus on Physics, Chemistry, and Mathematics. Built strong analytical and problem-solving skills, which developed an early interest in technology and logical thinking.",
    skills: ["Mathematics", "Analytical Thinking", "Problem Solving"],
    icon: <Star className="w-6 h-6" />
  }
];
const EducationCard = ({ item }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <div className="relative pl-12 md:pl-0 md:flex md:justify-center group/edu min-h-[450px]">


      <div className="absolute left-[1.45rem] md:left-1/2 md:-translate-x-1/2 top-0 h-full w-[2px] bg-white/5">
        <motion.div
          initial={{ height: 0 }}
          whileInView={{ height: "100%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "circOut" }}
          className="w-full transition-colors duration-500 origin-top"
          style={{ backgroundColor: 'var(--primary-accent)' }}
        />


        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
          className="absolute -left-[5px] top-12 w-3 h-3 rounded-full z-20 shadow-[0_0_20px_var(--primary-accent)]"
          style={{ backgroundColor: 'var(--primary-accent)' }}
        />
      </div>

      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, x: item.id % 2 !== 0 ? 50 : -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={`relative w-full md:w-[calc(50%-4rem)] bg-[#050505]/60 backdrop-blur-2xl border border-white/5 p-6 md:p-8 rounded-[32px] cursor-default transition-all duration-500 mb-12
          ${item.id % 2 !== 0 ? 'md:ml-auto' : 'md:mr-auto'} 
          group-hover/edu:border-white/20 group-hover/edu:shadow-[0_0_40px_-15px_var(--primary-accent)]`}
      >

        <div className="absolute -inset-px rounded-[32px] opacity-0 group-hover/edu:opacity-10 transition-opacity duration-500 pointer-events-none"
          style={{ backgroundColor: 'var(--primary-accent)' }} />

        <div className="relative z-10 flex flex-col h-full justify-between">
          <div className="mb-6">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div className="flex items-center gap-4 flex-1 min-w-[200px]">
                <div className="p-3.5 rounded-2xl text-zinc-950 shadow-lg group-hover/edu:rotate-6 transition-all duration-500 shrink-0"
                  style={{ backgroundColor: 'var(--primary-accent)' }}>
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-black text-white group-hover/edu:tracking-tight transition-all" >
                    {item.degree}
                  </h3>
                  <p className="text-zinc-500 font-medium group-hover/edu:text-zinc-300 transition-colors">{item.institution}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border text-white text-[10px] md:text-xs font-mono whitespace-nowrap"
                style={{ borderColor: 'var(--primary-accent)' }}>
                <Calendar className="w-3.5 h-3.5" />
                {item.duration}
              </div>
            </div>

            <p className="text-zinc-500 leading-relaxed text-sm md:text-base group-hover/edu:text-zinc-300 transition-colors italic">
              "{item.description}"
            </p>
          </div>


          <div style={{ transform: "translateZ(40px)" }} className="mt-4 pt-6 border-t border-white/5 space-y-4">
            <p className="text-[10px] text-zinc-600 font-mono uppercase tracking-[0.3em] font-bold">Specialization_Nodes</p>
            <div className="flex flex-wrap gap-2">
              {item.skills.map((skill, index) => (
                <span key={index} className="px-3 py-1 bg-white/5 text-white text-[10px] font-mono rounded-lg border hover:border-white/20 transition-all"
                  style={{ borderColor: 'var(--primary-accent)' }}>
                  {skill}
                </span>
              ))}
            </div>


            <div className="h-1 w-full rounded-full bg-white/5 overflow-hidden relative mt-4">
              <motion.div
                initial={{ x: "-100%" }}
                whileInView={{ x: "0%" }}
                transition={{ duration: 1.5, ease: "circOut" }}
                className="absolute inset-0 transition-colors duration-500"
                style={{ backgroundColor: 'var(--primary-accent)' }}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const EducationSection = () => {
  return (
    <section className="py-32 px-6 bg-transparent relative overflow-visible text-white">

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-10 blur-[120px] rounded-full pointer-events-none transition-colors duration-1000"
        style={{ backgroundColor: 'var(--primary-accent)' }} />

      <div className="max-w-7xl mx-auto relative z-10">


        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="text-left space-y-6 border-l-2 pl-6 md:pl-8 relative transition-colors duration-700"
            style={{ borderLeftColor: 'var(--primary-accent)' }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/5 bg-white/5 w-fit">
              <Sparkles size={12} className="animate-pulse" style={{ color: 'var(--primary-accent)' }} />
              <span className="text-[10px] font-mono text-white tracking-[0.3em] uppercase font-bold">
                My Path <span className="inline-block">🎓</span>
              </span>
            </div>

            <h2 className="text-5xl md:text-8xl font-black text-white leading-[0.9] md:leading-[0.85] tracking-tighter uppercase">

              <span className="inline-block whitespace-nowrap">Academy 🔥</span>
              <br />
              <span className="text-transparent bg-clip-text"
                style={{ backgroundImage: 'linear-gradient(to right, var(--primary-accent), #ffffff)' }}>
                Educations
              </span>
            </h2>
          </div>
        </motion.div>


        <div className="relative">
          {educationData.map((edu) => (
            <EducationCard key={edu.id} item={edu} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;