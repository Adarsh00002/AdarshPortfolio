import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Github, ExternalLink, Zap, Info, Sparkles, ShieldCheck } from 'lucide-react';
import { assets } from '../assets/assets';
const dummyProjects = [
  {
    id: 1,
    title: "Money Manager Pro",
    category: "FINTECH WEB APP",
    description: "A professional finance tracker with advanced JWT security, Brevo-powered email activation, and dynamic data visualization.",
    image: assets.MoneyManager,
    techStack: ["Spring Boot", "React", "MySQL", "Brevo SMTP", "Chart.js"],
    features: [
      "Secure JWT with Account Activation",
      "Brevo Email Integration (SMTP)",
      "Real-time Expense Visualization",
      "Interactive Financial Analytics"
    ],
    goal: "Implemented a complete Auth handshake with email verification and optimized database indexing for real-time charts.",
    badge: "High Security",
    liveUrl: "https://mymoneymanger.netlify.app",
    githubUrl: "https://github.com/Adarsh00002?tab=repositories&q=money-manager",
    color: "from-green-400 to-emerald-600",
  },
  {
    id: 2,
    title: "CloudShare SaaS",
    category: "SaaS FILE MANAGEMENT",
    description: "A high-performance file sharing platform with Clerk auth, webhook synchronization, and a credit-based subscription model.",
    image: assets.cloudshare,
    techStack: ["React", "Spring Boot", "Clerk Auth", "MongoDB", "Webhooks"],
    features: [
      "Clerk Auth (User Sync & Management)",
      "Credit-Based System (Buy/Usage Logic)",
      "Webhook Integration for Real-time Sync",
      "Secure Role-Based Access Control"
    ],
    goal: "Architected a full-scale user lifecycle management system using Clerk Webhooks and custom credit logic.",
    badge: "SaaS Architecture",
    liveUrl: "https://cloudsharefilesharing.netlify.app",
    githubUrl: "https://github.com/Adarsh00002?tab=repositories&q=ClooudShare",
    color: "from-purple-400 to-indigo-600",
    borderColor: "group-hover/project:border-purple-500/50"
  },
  {
    id: 3,
    title: "RetailPro Management",
    category: "ENTERPRISE ERP SYSTEM",
    description: "A comprehensive retail management system with granular Role-Based Access Control (RBAC), Cloudinary media storage, and PostgreSQL.",
    image: assets.ratailManagement,
    techStack: ["Spring Boot", "PostgreSQL", "Cloudinary", "JWT", "Hibernate"],
    features: [
      "Admin & User RBAC (Secure Access)",
      "Cloudinary Media Management",
      "Billing & Order History Tracking",
      "Inventory & Category Control"
    ],
    goal: "Engineered a secure multi-role environment where Admin handles core data and Users manage daily operations like billing.",
    badge: "Enterprise Ready",
    liveUrl: "https://retailmanagements.netlify.app",
    githubUrl: "https://github.com/Adarsh00002?tab=repositories&q=RetailManagement",
    color: "from-orange-500 to-rose-600",
  }
];
const ProjectCard = ({ project }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const timeoutRef = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 100, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 100, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (isFlipped) return;

    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0); y.set(0);
    timeoutRef.current = setTimeout(() => { setIsFlipped(false); }, 1500);
  };

  return (
    <div
      className="relative h-[590px] w-full [perspective:1200px] group/project "
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => setIsFlipped(!isFlipped)}
    >

      <div className={`absolute -inset-2 opacity-0 group-hover/project:opacity-20 blur-[80px] rounded-full transition-opacity duration-1000 animate-pulse pointer-events-none bg-gradient-to-r ${project.color}`} />

      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0, rotateX: 0 }}
        style={{ rotateX: isFlipped ? 0 : rotateX, rotateY: isFlipped ? 180 : rotateY, transformStyle: "preserve-3d" }}
        transition={{ type: "spring", stiffness: 150, damping: 20 }}
        className={`relative w-full h-full cursor-pointer rounded-[40px] border-2 border-white/5 transition-colors duration-500 ${project.borderColor}`}
      >


        <div
          style={{ backfaceVisibility: "hidden", transformStyle: "preserve-3d" }}
          className="absolute inset-0 flex flex-col p-6 rounded-[40px] bg-[#050505]/90 backdrop-blur-2xl shadow-2xl text-left"
        >
          <span className={`absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-gradient-to-r ${project.color} text-zinc-950 font-black text-[10px] rounded-full uppercase tracking-[0.2em] z-30 shadow-[0_0_20px_rgba(0,0,0,0.4)] whitespace-nowrap`}>
            {project.category}
          </span>

          <div style={{ transform: "translateZ(30px)" }} className="relative h-60 w-full rounded-3xl overflow-hidden mb-6 z-10">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover group-hover/project:scale-110 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-zinc-950/20 group-hover/project:opacity-0 transition-all duration-500 " />
          </div>

          <div style={{ transform: "translateZ(50px)" }} className="flex flex-col grow space-y-3 px-1">
            <h3 className={`text-2xl font-black tracking-tight transition-all duration-300 bg-gradient-to-r ${project.color} bg-clip-text text-transparent group-hover/project:from-white group-hover/project:to-white group-hover/project:text-white`}>
              {project.title}
            </h3>
            <p className="text-zinc-500 text-sm leading-relaxed line-clamp-3 font-medium italic">"{project.description}"</p>
          </div>

          <div style={{ transform: "translateZ(20px)" }} className="flex flex-wrap gap-1.5 mt-auto pb-4 px-1">
            {project.techStack.map((tech, index) => (
              <span key={index} className={`px-2.5 py-1 text-[9px] bg-white/5 text-zinc-400 rounded-lg font-mono border`} style={{
                borderColor: 'var(--primary-accent)',
                color: 'white',
                boxShadow: `0 0 10px -5px var(--primary-accent)`
              }}>{tech}</span>
            ))}
          </div>

          <div style={{ transform: "translateZ(40px)" }} className="flex gap-4 pt-4 border-t border-white/5 pb-4 px-1">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              style={{ transform: "translateZ(40px)" }}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-white/5 hover:bg-white/10 text-white rounded-2xl transition-all border border-white/5"
            >
              <Github size={18} />
              <span className="font-bold text-xs uppercase tracking-tighter">Code</span>
            </a>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className={`group/live flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r ${project.color} text-zinc-950 font-black transition-all ml-auto cursor-pointer
                hover:ring-4 hover:ring-opacity-50 hover:ring-offset-2 hover:ring-offset-[#050505] 
                ${project.id === 1 ? 'hover:ring-emerald-500' : project.id === 2 ? 'hover:ring-purple-500' : 'hover:ring-orange-500'}`}
            >
              <ExternalLink size={18} />
              <span className='text-xs uppercase tracking-tighter'>Live</span>
            </a>
          </div>

          <div style={{ transform: "translateZ(40px)" }} className="flex gap-4 pt-4 border-t border-white/5 px-1">
            <div className="items-center gap-2 text-white text-[9px] font-mono uppercase tracking-widest  flex"><Info size={14} /> Click for Details</div>
            <div className={`ml-auto w-10 h-10 rounded-full flex items-center justify-center text-black transition-all duration-500 shadow-lg bg-gradient-to-r ${project.color}`}>
              <Zap size={18} fill="currentColor" />
            </div>
          </div>
        </div>


        <div
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg) translateZ(1px)" }}
          className="absolute inset-0 flex flex-col p-8 rounded-[40px] bg-[#050505] border border-white/10 shadow-2xl text-left overflow-hidden"
        >


          <div className={`absolute -right-10 -top-10 w-40 h-40 opacity-20 blur-3xl rounded-full bg-gradient-to-r ${project.color}`} />


          <div className="flex justify-between items-start mb-6 relative z-10">

            <div className="space-y-1">
              <h3 className={`text-xl font-black bg-gradient-to-r ${project.color} bg-clip-text text-transparent uppercase tracking-wider`}>
                Project Specs
              </h3>
              <div className="h-[2px] w-10 rounded-full bg-white/10" />
            </div>


            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/10 bg-white/5">

              <ShieldCheck size={12} className="text-white" />

              <span className="text-[9px] font-black uppercase tracking-widest text-white">
                {project.badge}
              </span>
            </div>
          </div>


          <div className="space-y-4 mb-6 relative z-10">
            <p className="text-[10px] font-mono text-white uppercase tracking-[0.2em]">
              Core Architecture
            </p>

            <ul className="space-y-3">
              {project.features?.map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-medium">


                  <div className="relative">
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${project.color}`} />
                    <div className={`absolute inset-0 blur-sm opacity-70 rounded-full bg-gradient-to-r ${project.color}`} />
                  </div>


                  <span className="text-white">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </div>


          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 mb-6 relative z-10 hover:bg-white/[0.07] transition-all">

            <div className="flex items-center gap-2 mb-2">


              <div className={`p-[1px] rounded-full bg-gradient-to-r ${project.color}`}>
                <div className="bg-[#050505] p-1 rounded-full">
                  <Zap size={12} className="text-white" />
                </div>
              </div>

              <p className="text-[10px] font-mono text-white uppercase tracking-tighter">
                Technical Goal
              </p>
            </div>

            <p className="text-[11px] text-white italic leading-relaxed">
              {project.goal}
            </p>
          </div>


          <div className="mt-auto grid grid-cols-2 gap-3 relative z-10">

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-white/5 hover:bg-white/10 text-white rounded-2xl transition-all border border-white/5"
            >
              <Github size={18} />
              <span className="font-bold text-xs uppercase tracking-tighter">Code</span>
            </a>


            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className={`flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r ${project.color} text-zinc-950 font-black transition-all`}
            >
              <ExternalLink size={18} />
              <span className="text-xs uppercase tracking-tighter">Live</span>
            </a>

          </div>
        </div>
      </motion.div>
    </div>
  );
};

const FeatureProjects = () => {
  return (
    <section className="py-24 relative overflow-visible">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div
            className="text-left space-y-6 border-l-2 pl-6 md:pl-8 relative transition-colors duration-700"
            style={{ borderLeftColor: 'var(--primary-accent)' }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/5 bg-white/5 w-fit">
              <Sparkles size={12} className="animate-pulse" style={{ color: 'var(--primary-accent)' }} />
              <span className="text-[10px] font-mono text-white tracking-[0.3em] uppercase font-bold">
                My Work <span className="inline-block">🔥</span>
              </span>
            </div>

            <h2 className="text-5xl md:text-8xl font-black text-white leading-[0.9] md:leading-[0.85] tracking-tighter uppercase">
              <span className="inline-block whitespace-nowrap">Featured 🔥</span>
              <br />
              <span
                className="text-transparent bg-clip-text inline-block"
                style={{ backgroundImage: 'linear-gradient(to right, var(--primary-accent), #ffffff)' }}
              >
                Projects
              </span>
            </h2>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {dummyProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureProjects;