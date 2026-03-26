import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Code2, Cpu, Globe, User, Zap, Sparkles, Wrench, ShieldCheck, Database, Layout, Palette, Monitor, Code, Server, Boxes, Terminal } from 'lucide-react';
import { assets } from '../assets/assets';


const KineticShard = ({ children, x, y, z, rotate, delay = 0, speed = 1, className = "", style = {} }) => {
  return (
    <motion.div

      initial={{ opacity: 0, scale: 0, y: 50, rotate: rotate - 10, z: -500 }}

     
      whileInView={{ opacity: 1, scale: 1, y: 0, rotate: rotate, z: 0 }}

    
      viewport={{ once: false, amount: 0.3 }}

     
      transition={{
        duration: 1.2 / speed,
        delay: delay,
        ease: [0.22, 1, 0.36, 1]
      }}

      style={{
        position: 'absolute',
        left: x,
        top: y,
        transformStyle: "preserve-3d",
        ...style
      }}

      className={`backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-4 md:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center justify-center scale-[0.6] sm:scale-[0.8] md:scale-100 ${className}`}
    >
      {children}
    </motion.div>
  );
};

const AboutNexusCluster = () => {
  const containerRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 });

  const rX = useTransform(springY, [-0.5, 0.5], [25, -25]);
  const rY = useTransform(springX, [-0.5, 0.5], [-35, 35]);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
      className="relative w-full bg-transparent flex flex-col items-center justify-center overflow-visible py-20 font-sans text-white transition-colors duration-500"
    >
      
      <div className="absolute top-0 right-0 w-[600px] h-[600px] blur-[150px] rounded-full opacity-10 pointer-events-none transition-colors duration-700" style={{ backgroundColor: 'var(--primary-accent)' }} />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] blur-[130px] rounded-full opacity-5 pointer-events-none transition-colors duration-700" style={{ backgroundColor: 'var(--primary-accent)' }} />

     
      <div className="max-w-7xl w-full mx-auto relative z-[60] px-6 mb-16 self-start md:pl-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-left space-y-6 border-l-2 pl-8 relative transition-colors duration-700"
          style={{ borderLeftColor: 'var(--primary-accent)' }}
        >
          <div className="flex flex-col gap-4">
            <div className="inline-flex items-center gap-2 w-fit px-4 py-1.5 rounded-full border border-white/5 bg-white/5">
              <Sparkles size={12} className="animate-pulse" style={{ color: 'var(--primary-accent)' }} />
              <span className="text-[10px] font-mono text-zinc-500 tracking-[0.3em] uppercase font-bold">Introduction</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full animate-ping" style={{ backgroundColor: 'var(--primary-accent)' }} />
              <span className="text-[8px] text-zinc-600 font-mono tracking-widest uppercase">Status: Developer Active</span>
            </div>
          </div>

          <h2 className="text-6xl md:text-8xl font-black leading-[0.85] tracking-tighter uppercase">
            <span
              className="text-transparent bg-clip-text transition-all duration-700"
              style={{ backgroundImage: `linear-gradient(to right, white, var(--primary-accent))` }}
            >
              About<br />
              <span className="italic">Me</span>
            </span>🔥
          </h2>
        </motion.div>
      </div>

      
      <motion.div
        style={{ rotateX: rX, rotateY: rY, perspective: "1500px", transformStyle: "preserve-3d" }}
        className="relative w-full max-w-6xl h-[650px] md:h-[750px] flex items-center justify-center pointer-events-none"
      >
       
        <div
          style={{ transform: "translateZ(150px)" }}
          className="relative z-50 p-8 md:p-12 flex flex-col items-center text-center bg-zinc-950/90 backdrop-blur-[50px] border border-white/10 rounded-full w-[280px] h-[280px] md:w-[450px] md:h-[450px] justify-center scale-[0.85] md:scale-100"
        >
         
          <div
            className="absolute -inset-12 rounded-full blur-[90px] opacity-40 animate-pulse pointer-events-none transition-all duration-1000 z-[-1]"
            style={{
              background: `radial-gradient(circle, var(--primary-accent) 0%, transparent 70%)`,
            }}
          />

          
          <div
            className="absolute inset-0 rounded-full border-2 opacity-50 pointer-events-none transition-all duration-700"
            style={{
              borderColor: 'var(--primary-accent)',
              boxShadow: `0 0 70px -15px var(--primary-accent), inset 0 0 40px rgba(0,0,0,0.9)`
            }}
          />

          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-8 border border-dashed rounded-full opacity-10 pointer-events-none"
            style={{ borderColor: 'var(--primary-accent)' }}
          />

         
          <div className="relative z-10 flex flex-col items-center w-full max-w-[90%] mx-auto">
            
            <h2 className="text-xl md:text-4xl font-black text-white tracking-tight mb-1 md:mb-3 leading-tight uppercase drop-shadow-2xl">
              Adarsh Yadav
            </h2>

           
            <div
              className="font-bold text-[10px] md:text-sm mb-2 md:mb-3 uppercase tracking-widest transition-colors duration-500 drop-shadow-md text-center"
              style={{ color: 'var(--primary-accent)' }}
            >
              Full Stack Java Developer
            </div>

            
            <p className="text-white text-[12px] md:text-sm leading-tight md:leading-relaxed max-w-[200px] md:max-w-sm px-2 md:px-4 text-center">
              Full Stack Java Developer focused on scalable backend systems and modern web applications using Spring Boot and React.
            </p>

           
            <div className="mt-3 md:mt-6 text-[7px] md:text-xs font-mono flex gap-1 md:gap-2 flex-wrap justify-center max-w-[240px] md:max-w-full">
              {["Java", "Spring Boot", "React", "MySQL", "Postgresql", "Javascript", "CSS", "HTML", "DSA", "System Design"].map((tech) => (
                <span
                  key={tech}
                  className="px-1.5 md:px-3 py-0.5 md:py-1 rounded-full bg-white/5 backdrop-blur-md uppercase tracking-tighter transition-all duration-700 border whitespace-nowrap"
                  style={{
                    borderColor: 'var(--primary-accent)',
                    color: 'white',
                    boxShadow: `0 0 10px -5px var(--primary-accent)`
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>

          </div>
        </div>

        
        <KineticShard
          x={isMobile ? "0%" : "5%"}
          y={isMobile ? "18%" : "15%"}
          z={250} rotate={-15} delay={0.3} speed={1.1}
          style={{ borderColor: 'var(--primary-accent)' }}
        >
          <div className="w-20 h-20 md:w-28 md:h-28 rounded-full overflow-hidden border-2 bg-zinc-800 flex items-center justify-center transition-colors" style={{ borderColor: 'var(--primary-accent)' }}>
            <img src={assets.ProfileImage} />
          </div>
        </KineticShard>

       
        <KineticShard
          x={isMobile ? "75%" : "78%"}
          y={isMobile ? "10%" : "5%"}
          z={280} rotate={20} delay={0.5} speed={0.9}
        >
          <div className="flex flex-col items-center gap-3">
            <div className="p-3 rounded-2xl shadow-lg transition-colors" style={{ backgroundColor: 'var(--primary-accent)' }}>
              <Code2 size={24} className="text-black" />
            </div>
            <span className="text-white font-bold text-xs uppercase tracking-wider font-mono">JAVA</span>
          </div>
        </KineticShard>

        
        <KineticShard
          x={isMobile ? "0%" : "5%"}
          y={isMobile ? "65%" : "80%"}
          z={200} rotate={10} delay={0.7} speed={1.2}
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl shadow-lg transition-colors" style={{ backgroundColor: 'var(--primary-accent)' }}>
              <Cpu size={24} className="text-black" />
            </div>
            <div className="text-left ">
              <div className="text-lg font-bold text-white leading-none">REST API</div>
              <div className="text-xs text-zinc-500 font-mono">Microservices</div>
            </div>
          </div>
        </KineticShard>

        <KineticShard
          x={isMobile ? "30%" : "40%"}
          y={isMobile ? "5%" : "0%"}
          z={220} rotate={-12} delay={1.1} speed={1}
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl shadow-lg transition-colors" style={{ backgroundColor: 'var(--primary-accent)' }}>
              <Boxes size={24} className="text-black" />
            </div>
            <div className="text-left ">
              <div className="text-lg font-bold text-white leading-none">Backend</div>
              <div className="text-xs text-white font-mono">Java + Spring Boot</div>
            </div>
          </div>
        </KineticShard>

       
        <KineticShard
          x={isMobile ? "71%" : "85%"}
          y={isMobile ? "30%" : "40%"}
          z={210} rotate={15} delay={1.3} speed={1.1}
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl shadow-lg transition-colors" style={{ backgroundColor: 'var(--primary-accent)' }}>
              <Monitor size={24} className="text-black" />
            </div>
            <div className="text-left  ">
              <div className="text-lg font-bold text-white leading-none">Frontend</div>
              <div className="text-xs text-white font-mono">React + Tailwind</div>
            </div>
          </div>
        </KineticShard>

        
        <KineticShard
          x={isMobile ? "0%" : "0%"}
          y={isMobile ? "80%" : "50%"}
          z={230} rotate={-8} delay={1.5} speed={0.9}
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl shadow-lg transition-colors" style={{ backgroundColor: 'var(--primary-accent)' }}>
              <Database size={24} className="text-black" />
            </div>
            <div className="text-left ">
              <div className="text-lg font-bold text-white leading-none">Database</div>
              <div className="text-xs text-white font-mono">MySQL + POSTGRESQL</div>
            </div>
          </div>
        </KineticShard>

       
        <KineticShard
          x={isMobile ? "55%" : "60%"}
          y={isMobile ? "80%" : "88%"}
          z={170} rotate={10} delay={1.7} speed={1}
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl shadow-lg transition-colors" style={{ backgroundColor: 'var(--primary-accent)' }}>
              <Wrench size={24} className="text-black" />
            </div>
            <div className="text-left ">
              <div className="text-lg font-bold text-white leading-none">Tools</div>
              <div className="text-xs text-white font-mono">IntelliJ • Postman • Git • Docker</div>
            </div>
          </div>
        </KineticShard>

        
        <KineticShard
          x={isMobile ? "70%" : "80%"}
          y={isMobile ? "65%" : "65%"}
          z={180} rotate={-10} delay={0.9} speed={1}
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl shadow-lg transition-colors" style={{ backgroundColor: 'var(--primary-accent)' }}>
              <ShieldCheck size={24} className="text-black" />
            </div>
            <div className="text-left  ">
              <div className="text-lg font-bold text-white leading-none">Security</div>
              <div className="text-xs text-white font-mono">Spring Security</div>
            </div>
          </div>
        </KineticShard>

       
        <div
          style={{
            position: 'absolute',
            left: "22%",
            top: "8%",
            transform: "translateZ(90px)"
          }}
          className="relative"
        >
        
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-4 border border-dashed border-white/10 rounded-full"
          />
          
          <div className="backdrop-blur-xl bg-black/40 border border-white/20 rounded-2xl p-3 shadow-[0_0_20px_rgba(255,255,255,0.05)]">
            <Terminal size={20} style={{ color: 'var(--primary-accent)' }} />
          </div>
        </div>

        <div style={{ position: 'absolute', left: "40%", top: "89%", transform: "translateZ(120px) rotate(-30deg)" }} className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-3">
          <Sparkles size={18} className="animate-pulse" style={{ color: 'var(--primary-accent)' }} />
        </div>

       
        <div style={{ transform: "translateZ(-300px)" }} className="absolute inset-0 border border-white/5 rounded-full scale-150 rotate-12 pointer-events-none opacity-10" />
      </motion.div>
    </section>
  );
};

export default AboutNexusCluster;