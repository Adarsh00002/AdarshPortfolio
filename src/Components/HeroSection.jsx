import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Terminal, Cpu, Database, Binary, Zap, User, Github, Linkedin, Mail, Network, Download, Eye } from 'lucide-react';
import { assets } from '../assets/assets';


const SocialButton = ({ icon: Icon, link, delay }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], ["20deg", "-20deg"]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], ["-20deg", "20deg"]), { stiffness: 150, damping: 20 });

  return (
    <motion.a
      href={link}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
        mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
      onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative group w-14 h-14 flex items-center justify-center"
    >
      <motion.div
        animate={{ opacity: [0.2, 0.5, 0.2], scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 rounded-2xl blur-md"
        style={{ backgroundColor: 'var(--primary-accent)' }}
      />
      <div className="relative w-full h-full bg-[#0a0a0a]/90 backdrop-blur-xl border  rounded-2xl flex items-center justify-center overflow-hidden transition-all duration-500 group-hover:border-[var(--primary-accent)]/50">
        <Icon className="w-6 h-6 text-white transition-all duration-500 group-hover:text-white group-hover:scale-110" />
        <div className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--primary-accent)] opacity-0 group-hover:opacity-100 transition-opacity shadow-[0_0_10px_var(--primary-accent)]" />
      </div>
    </motion.a>
  );
};
const StylishButton = ({ children, primary, onClick }) => {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 260, damping: 15 }}
      className={`relative px-7 py-3.5 rounded-2xl font-semibold tracking-wide flex items-center gap-2 overflow-hidden ${primary
          ? "text-black"
          : "text-zinc-300 border border-white/10 bg-white/5 backdrop-blur-xl"
        }`}
      style={
        primary
          ? {
            background: "linear-gradient(135deg, var(--primary-accent), #ffffff)",
            boxShadow: "0 10px 30px -10px var(--primary-accent)"
          }
          : {}
      }
    >

      {!primary && (
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300 border border-[var(--primary-accent)]" />
      )}


      <div className="absolute inset-0 overflow-hidden rounded-2xl">
        <div className="absolute -left-[120%] top-0 h-full w-[60%] bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg] group-hover:left-[120%] transition-all duration-700" />
      </div>


      {primary && (
        <div className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition duration-300 rounded-2xl" />
      )}


      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
    </motion.button>
  );
};


const Satellite = ({ icon: Icon, label, x, y, z, delay, colorFrom, colorTo, glowColor, useThemeColor = false }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1, delay }}
    style={{ position: 'absolute', left: x, top: y, transform: `translateZ(${z}px)` }}
    className="z-0"
  >
    <div
      style={{ boxShadow: useThemeColor ? `0 0 20px var(--primary-accent)` : `0 0 20px ${glowColor}44`, background: useThemeColor ? 'var(--primary-accent)' : undefined }}
      className={`relative p-[2px] rounded-2xl ${!useThemeColor ? `bg-gradient-to-br ${colorFrom} ${colorTo}` : ''} transition-all duration-500`}
    >
      <div className="relative px-6 py-4 bg-[#050505] backdrop-blur-3xl rounded-[14px] flex flex-col items-center gap-2">
        <Icon className="w-6 h-6 text-white" />
        <span className="text-[10px] font-mono font-black tracking-widest text-white uppercase">{label}</span>
      </div>
    </div>
  </motion.div>
);

const UltraHeroGlow = () => {
  const containerRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 50, damping: 20 });
  const springY = useSpring(y, { stiffness: 50, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-20deg", "20deg"]);

  const scrollToProjects = () => {
    const projectSection = document.getElementById('projects');
    if (projectSection) {
      projectSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={(e) => {
        const rect = containerRef.current.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      className="relative min-h-screen w-full bg-[#020202] flex items-center justify-center overflow-hidden pb-10 pt-20"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#0a0a0a_0%,#000_100%)]" />
        <div className="absolute inset-0 opacity-20 blur-[150px] pointer-events-none"
          style={{ background: `radial-gradient(circle at 50% 50%, var(--primary-accent), transparent)` }} />
      </div>

      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: "1500px" }} className="relative w-full max-w-6xl h-[900px] flex items-center justify-center">
        <div style={{ transform: "translateZ(100px)" }} className="relative z-10 flex flex-col items-center">

          <motion.div whileHover={{ scale: 1.05 }} className="relative mb-12 w-44 h-44 md:w-56 md:h-56 rounded-full p-[3px] transition-all duration-500"
            style={{ background: `linear-gradient(to top right, var(--primary-accent), #fff, var(--primary-accent))`, boxShadow: `0 0 60px -10px var(--primary-accent)` }}>


            <img size={100} src={assets.ProfileImage} />


            <motion.div animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-6 border border-white/5 rounded-full shadow-[0_0_30px_rgba(255,255,255,0.05)]" />
          </motion.div>

          <div className="text-center relative">
            <motion.h1 style={{ translateZ: "60px" }} className="text-8xl md:text-[11rem] font-black text-white leading-[0.8] tracking-tighter uppercase">
              Adarsh <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-700">Yadav</span>
            </motion.h1>

            <p className="mt-6 text-white text-xs sm:text-sm md:text-base font-mono tracking-wide max-w-[280px] sm:max-w-md mx-auto px-2 sm:px-0 leading-relaxed break-words">Designing and developing scalable backend systems with Java & Spring Boot, and interactive UIs with React.</p>

            <div className="mt-8 flex gap-4 justify-center z-10">
              <StylishButton primary onClick={scrollToProjects}>
                View Projects
              </StylishButton>

              <a
                href="/Adarsh_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <StylishButton primary>
                  <Eye size={18} />
                  View Resume
                </StylishButton>
              </a>
            </div>

            <div className="flex gap-6 mt-10 justify-center">
              <SocialButton icon={Github} link="https://github.com/Adarsh00002" delay={0.8} />
              <SocialButton icon={Linkedin} link="https://www.linkedin.com/in/adarsh-yadav-654aaa323" delay={0.9} />
              <SocialButton icon={Mail} link="mailto:adarshyadav40889@gmail.com" />
            </div>
          </div>
        </div>


        <Satellite icon={Cpu} label="Spring Boot" x="10%" y="3%" z={150} delay={0.2} useThemeColor={true} />
        <Satellite icon={Database} label="PostgreSQL" x="76%" y="20%" z={180} delay={0.4} useThemeColor={true} glowColor="#ef4444" />


        <Satellite icon={Zap} label="React JS" x="72%" y="2%" z={300} delay={0.6} useThemeColor={true} />

        <Satellite icon={Binary} label="DSA Focus " x="2%" y="80%" z={250} delay={0.8} useThemeColor={true} glowColor="#10b981" />
        <Satellite icon={Terminal} label="Java Expert" x="80%" y="80%" z={150} delay={1.0} useThemeColor={true} />

        <Satellite icon={Network} label="Microservices" x="2%" y="20%" z={150} delay={1.0} useThemeColor={true} />
      </motion.div>

      <div className="absolute top-12 left-12">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full animate-pulse shadow-[0_0_10px_var(--primary-accent)]" style={{ backgroundColor: 'var(--primary-accent)' }} />
          <span className="text-[10px] font-mono tracking-widest font-bold" style={{ color: 'var(--primary-accent)' }}>AVAILABLE FOR WORK</span>
        </div>
      </div>
    </section>
  );
};

export default UltraHeroGlow;