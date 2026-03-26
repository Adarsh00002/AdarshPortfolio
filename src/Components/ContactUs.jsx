import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Send, Mail, MessageSquare, User, Sparkles, ShieldCheck, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';
import toast from 'react-hot-toast';


const InputField = ({ icon: Icon, label, type = "text", placeholder, isTextarea, name, onChange, value }) => (
  <div className="relative group w-full mb-8">


    <span className="absolute -top-3 left-6 px-2 bg-[#050505] text-[9px] font-mono text-white uppercase tracking-[0.3em] z-20 transition-colors duration-300 group-focus-within:text-[var(--primary-accent)]">
      {label}
    </span>


    <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-[var(--primary-accent)] to-transparent opacity-0 group-focus-within:opacity-30 blur-[10px] transition duration-500" />


    <div className="relative rounded-2xl px-5 py-4 flex items-start gap-4 transition-all duration-300
      bg-gradient-to-br from-white/5 via-white/3 to-transparent
      border border-white/10
      backdrop-blur-xl
      group-hover:border-white/20
      group-focus-within:border-[var(--primary-accent)]"
    >


      <Icon
        className="w-5 h-5 mt-1 transition-all duration-300"
        style={{
          color: 'var(--primary-accent)',
          filter: 'drop-shadow(0 0 6px var(--primary-accent))'
        }}
      />


      {isTextarea ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}

          className="bg-transparent w-full text-sm text-white placeholder:text-zinc-500 outline-none border-none focus:ring-0 focus:outline-none resize-none h-28"
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}

          className="bg-transparent w-full text-sm text-white placeholder:text-zinc-500 outline-none border-none focus:ring-0 focus:outline-none"
        />
      )}
    </div>
  </div>
);





const ContactNexusPremium = () => {

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    from_name: '',
    from_email: '',
    message: ''
  });

  const validateForm = () => {
    const nameRegex = /^[A-Za-z\s]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.from_name.trim()) {
      toast.error("Name is required");
      return false;
    }

    if (!nameRegex.test(formData.from_name)) {
      toast.error("Name should contain only characters");
      return false;
    }

    if (!formData.from_email.trim()) {
      toast.error("Email is required");
      return false;
    }

    if (!emailRegex.test(formData.from_email)) {
      toast.error("Invalid Email");
      return false;
    }

    if (!formData.message.trim()) {
      toast.error("Message is required");
      return false;
    }

    return true;
  };
  const handleChange = (e) => {
    console.log(e.target.value);
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const sendEmail = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      await emailjs.send(
         import.meta.env.VITE_EMAILJS_SERVICE_ID,
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.from_name,
          from_email: formData.from_email,
          message: formData.message,
        },
         import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      toast.success("Message Sent Successfully 🚀");
      setFormData({ from_name: '', from_email: '', message: '' });

    } catch (error) {
      toast.error("Failed to send Email");
    } finally {
      setLoading(false);
    }
  };
  const containerRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 40, damping: 20 });
  const springY = useSpring(y, { stiffness: 40, damping: 20 });

  const rotateX = useTransform(springY, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-18deg", "18deg"]);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      className="relative w-full bg-transparent flex items-center justify-center overflow-visible py-10 px-2"
    >

      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] opacity-10 blur-[180px] rounded-full animate-pulse" style={{ backgroundColor: 'var(--primary-accent)' }} />
      </div>

      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: "1500px" }}
        className="relative w-full max-w-6xl flex flex-col lg:flex-row items-center gap-10 z-10"
      >


        <div style={{ transform: "translateZ(80px)" }} className="flex-1 space-y-8">
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-white/5 bg-white/5 backdrop-blur-xl">

            <Sparkles size={14} style={{ color: 'var(--primary-accent)' }} className="animate-pulse" />
            <span className="text-[10px] font-mono text-zinc-500 tracking-[0.4em] uppercase font-bold">Open to Opportunities</span>
          </div>


          <h2 className="text-6xl md:text-8xl font-black text-white leading-[0.85] tracking-tighter">
            Get In <br />
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(to right, var(--primary-accent), #ffffff)' }}>
              Touch
            </span>
            🔥
          </h2>

          <div className="flex flex-col gap-6 border-l-2 border-white/10 pl-8 text-left">
            <p className="text-zinc-500 font-medium text-lg max-w-sm leading-relaxed italic">
              I'm open to freelance, internships, and full-time opportunities.
              Feel free to reach out — let's build something amazing together.
            </p>
            <div className="flex gap-10">
              <div>
                <div className="text-[10px] text-zinc-600 uppercase tracking-widest mb-1 font-bold italic">Ping Status</div>

                <div className="text-sm font-mono" style={{ color: 'var(--primary-accent)' }}>Available for Work</div>
              </div>
            </div>
          </div>
        </div>


        <div style={{ transform: "translateZ(180px)" }} className="flex-1 w-full max-w-[450px]">
          <div className="relative group">

            <div className="absolute -inset-1 rounded-[45px] blur-xl opacity-10 group-hover:opacity-30 transition duration-1000" style={{ backgroundColor: 'var(--primary-accent)' }} />

            <div className="relative p-[1px] rounded-[42px] bg-gradient-to-b from-white/10 to-transparent">
              <div className="bg-[#050505] rounded-[41px] p-8 md:p-10 border border-white/5 overflow-hidden">


                <motion.div
                  animate={{ y: [0, 450, 0] }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 w-full h-[1px] z-0 pointer-events-none"
                  style={{ background: 'linear-gradient(90deg, transparent, var(--primary-accent), transparent)', opacity: 0.2 }}
                />

                <div className="flex items-center justify-between mb-10">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--primary-accent)', boxShadow: '0 0 8px var(--primary-accent)' }} />
                    <div className="w-3 h-3 rounded-full bg-zinc-800" />
                    <div className="w-3 h-3 rounded-full bg-zinc-800" />
                  </div>
                </div>

                <div className="relative z-10 text-left">
                  <form onSubmit={sendEmail}>
                    <InputField
                      icon={User}
                      label="Name"
                      name="from_name"
                      value={formData.from_name}
                      onChange={handleChange}

                    />

                    <InputField
                      icon={Mail}
                      label="Email"
                      name="from_email"
                      value={formData.from_email}
                      onChange={handleChange}

                    />

                    <InputField
                      icon={MessageSquare}
                      label="Message"
                      isTextarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}

                    />

                    <motion.button
                      type="submit"
                      disabled={loading}
                      whileHover={{ scale: loading ? 1 : 1.02 }}
                      whileTap={{ scale: loading ? 1 : 0.98 }}
                      className="relative w-full mt-6 group/btn overflow-hidden rounded-2xl disabled:opacity-60 disabled:cursor-not-allowed"
                      style={{ backgroundColor: 'var(--primary-accent)' }}
                    >
                      <div className="relative py-5 flex items-center justify-center gap-3 text-black font-black uppercase tracking-[0.25em] text-[10px]">

                        {loading ? (
                          <>
                            <Loader2 size={16} className="animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message <Send size={14} />
                          </>
                        )}

                      </div>
                    </motion.button>
                  </form>
                  <div className="mt-8 flex items-center justify-center gap-2 opacity-90">
                    <ShieldCheck size={12} style={{ color: 'var(--primary-accent)' }} />
                    <span className="text-[8px] font-sm text-white uppercase tracking-widest">
                      Secure & spam-free communication
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactNexusPremium;