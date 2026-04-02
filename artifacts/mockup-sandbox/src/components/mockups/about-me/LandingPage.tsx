import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, ChevronRight, Facebook, Linkedin, Mail, Monitor, PenTool, Share2 } from "lucide-react";

function useIntersectionObserver() {
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    
    if (ref.current) {
      observer.observe(ref.current);
    }
    
    return () => observer.disconnect();
  }, []);
  
  return ref;
}

const FadeInSection = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const ref = useIntersectionObserver();
  return (
    <div ref={ref} className={`fade-in-section ${className}`}>
      {children}
    </div>
  );
};

// Animated floating particles
type Particle = { id: number; x: number; y: number; size: number; duration: number; delay: number; drift: number; };

function useParticles(count: number) {
  const [particles, setParticles] = useState<Particle[]>([]);
  useEffect(() => {
    setParticles(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: 20 + Math.random() * 75,
        size: 2 + Math.random() * 4,
        duration: 5 + Math.random() * 8,
        delay: Math.random() * 8,
        drift: (Math.random() - 0.5) * 60,
      }))
    );
  }, [count]);
  return particles;
}

export function LandingPage() {
  const particles = useParticles(22);
  return (
    <div className="min-h-screen bg-[#F4F8FB] text-[#0A1628] font-['DM_Sans']">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center hex-bg overflow-hidden text-white">

        {/* — Animated background layers — */}
        {/* Glowing orbs */}
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />

        {/* Subtle grid */}
        <div className="grid-lines" />

        {/* Aurora sweep beam */}
        <div className="aurora-beam" />

        {/* Scan line */}
        <div className="scan-line" />

        {/* Floating particles */}
        {particles.map(p => (
          <span
            key={p.id}
            className="particle"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: 0.5 + Math.random() * 0.4,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              ['--drift' as string]: `${p.drift}px`,
            }}
          />
        ))}

        {/* #OpenToWork badge */}
        <div className="absolute top-6 right-6 lg:top-10 lg:right-10 flex items-center gap-2 bg-[#0A1628]/80 backdrop-blur px-4 py-2 rounded-full border border-[#00C6D7]/30 z-20">
          <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
          <span className="text-xs font-bold tracking-wider text-green-400">#OPENTOWORK</span>
        </div>

        <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center mt-12 lg:mt-0">
          <FadeInSection className="mb-8 relative">
            {/* Outer glow pulse */}
            <div className="absolute inset-0 rounded-full bg-[#00E5F0] blur-3xl opacity-20 animate-pulse -z-10" />
            {/* Rotating halo rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="photo-halo-outer w-full h-full">
                <div className="photo-halo-dot" />
              </div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="photo-halo-inner w-full h-full" />
            </div>
            {/* Profile photo */}
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-full p-[3px] relative z-10"
              style={{ background: "linear-gradient(135deg, #00C6D7, #00E5F0, #006680, #00C6D7)", backgroundSize: "300% 300%", animation: "gradient-shift 4s ease infinite" }}>
              <img
                src="/__mockup/images/saeed-profile.png"
                alt="Muhammad Saeed Jangda"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </FadeInSection>

          <FadeInSection>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-['Syne'] font-bold mb-4 tracking-tight"
              style={{ textShadow: "0 0 60px rgba(0,198,215,0.25)" }}>
              Muhammad Saeed Jangda
            </h1>
            <h2 className="text-xl md:text-2xl text-[#00C6D7] font-medium mb-6">
              Graphic & Brand Designer <span className="text-gray-500 mx-2">|</span> Social Media Strategist
            </h2>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10">
              Turning Bland Identities into High-Converting Digital Assets
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="mailto:muhammadsaeedjangda@gmail.com"
                className="px-8 py-4 bg-[#00C6D7] text-[#0A1628] font-bold rounded-full transition-all glow-hover hover:bg-[#00E5F0] flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                Book a 1:1 Call <ArrowRight size={18} />
              </a>
              <a 
                href="https://www.behance.net/muhammadsaeedjangda"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 text-white font-medium hover:text-[#00C6D7] transition-colors flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                View My Work <ChevronRight size={18} />
              </a>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* Social Proof Ticker */}
      <div className="bg-[#0A1628] py-6 border-y border-[#00C6D7]/20 overflow-hidden relative flex">
        <div className="flex w-[200%] animate-marquee">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex-1 flex justify-around items-center min-w-full">
              <div className="flex items-center gap-3 text-white">
                <CheckCircle2 className="text-[#00C6D7]" size={20} />
                <span className="font-semibold tracking-wide">4+ Years Experience</span>
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-[#00C6D7]/50" />
              <div className="flex items-center gap-3 text-white">
                <CheckCircle2 className="text-[#00C6D7]" size={20} />
                <span className="font-semibold tracking-wide">Local & Global Clients</span>
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-[#00C6D7]/50" />
              <div className="flex items-center gap-3 text-white">
                <CheckCircle2 className="text-[#00C6D7]" size={20} />
                <span className="font-semibold tracking-wide">Canva Pro Expert</span>
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-[#00C6D7]/50" />
              <div className="flex items-center gap-3 text-white">
                <CheckCircle2 className="text-[#00C6D7]" size={20} />
                <span className="font-semibold tracking-wide">AI-Certified</span>
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-[#00C6D7]/50" />
            </div>
          ))}
        </div>
      </div>

      {/* About Section */}
      <section className="py-24 bg-[#F4F8FB]">
        <div className="container mx-auto px-6 max-w-4xl">
          <FadeInSection>
            <h2 className="text-3xl md:text-5xl font-['Syne'] font-bold text-[#0A1628] mb-12 flex items-center gap-4">
              <span className="w-12 h-1 bg-[#00C6D7] block" /> About Me
            </h2>
            <div className="space-y-6 text-lg text-[#0A1628]/80 leading-relaxed font-['DM_Sans']">
              <p>I've had a mouse in my hand since childhood. What started as a fascination with visuals has grown into a 4+ year career as a Graphic and Brand Designer, helping local and global clients turn bland identities into high-converting digital assets. Design isn't just my source of income — it's my craft.</p>
              <p>Currently pursuing my Bachelor's in Computer Science at Iqra University, my journey is one of constant evolution. While my roots are in creative design, I'm stepping forward into the world of Data Science — because the future of design isn't just about how things look, but how data can make them perform better.</p>
              <p>Expert in Brand Identity, Social Media Management, and Canva Pro. Skilled in Front-End Development (HTML/CSS, JS) and SEO-friendly web solutions. Experienced in managing international projects from planning to execution, ensuring campaigns deliver real business growth.</p>
              <p className="font-medium text-[#0A1628] border-l-4 border-[#00C6D7] pl-4 italic">I'm always open to creative collaborations, remote design roles, or discussing the intersection of AI, Design, and Data. Let's build something great together.</p>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* What I Do */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-6">
          <FadeInSection>
            <h2 className="text-3xl md:text-5xl font-['Syne'] font-bold text-[#0A1628] mb-16 text-center">What I Do</h2>
          </FadeInSection>
          
          <div className="grid md:grid-cols-3 gap-8">
            <FadeInSection className="delay-[100ms]">
              <div className="bg-[#0A1628] border border-[#00C6D7]/20 rounded-2xl p-8 h-full transition-all duration-300 card-hover group">
                <div className="w-14 h-14 bg-[#00C6D7]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#00C6D7]/20 transition-colors">
                  <PenTool className="text-[#00C6D7]" size={28} />
                </div>
                <h3 className="text-xl font-bold text-white mb-4 font-['Syne']">Graphic & Brand Design</h3>
                <p className="text-gray-400 leading-relaxed">From brand identity systems to social media creatives — I craft visuals that communicate, convert, and leave a lasting impression.</p>
              </div>
            </FadeInSection>

            <FadeInSection className="delay-[200ms]">
              <div className="bg-[#0A1628] border border-[#00C6D7]/20 rounded-2xl p-8 h-full transition-all duration-300 card-hover group">
                <div className="w-14 h-14 bg-[#00C6D7]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#00C6D7]/20 transition-colors">
                  <Share2 className="text-[#00C6D7]" size={28} />
                </div>
                <h3 className="text-xl font-bold text-white mb-4 font-['Syne']">Social Media Management</h3>
                <p className="text-gray-400 leading-relaxed">I manage social media accounts end-to-end: content strategy, post creation, scheduling, and analytics to drive real engagement and growth.</p>
              </div>
            </FadeInSection>

            <FadeInSection className="delay-[300ms]">
              <div className="bg-[#0A1628] border border-[#00C6D7]/20 rounded-2xl p-8 h-full transition-all duration-300 card-hover group">
                <div className="w-14 h-14 bg-[#00C6D7]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#00C6D7]/20 transition-colors">
                  <Monitor className="text-[#00C6D7]" size={28} />
                </div>
                <h3 className="text-xl font-bold text-white mb-4 font-['Syne']">Website Development</h3>
                <p className="text-gray-400 leading-relaxed">SEO-friendly front-end websites using HTML, CSS, and JavaScript — clean, responsive, and built to convert visitors into clients.</p>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="exp-bg py-32 overflow-hidden">
        {/* Wave transition IN from white section above */}
        <div className="wave-top">
          <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 80 }}>
            <path d="M0,0 C360,80 1080,80 1440,0 L1440,0 L0,0 Z" fill="#ffffff" />
          </svg>
        </div>

        {/* Animated background elements */}
        <div className="exp-orb exp-orb-1" />
        <div className="exp-orb exp-orb-2" />
        <div className="exp-orb exp-orb-3" />
        <div className="exp-grid" />

        {/* Floating tiny sparks */}
        {[...Array(10)].map((_, i) => (
          <span key={i} className="particle" style={{
            left: `${8 + i * 9}%`,
            bottom: `${10 + (i % 4) * 20}%`,
            width: `${2 + (i % 3)}px`,
            height: `${2 + (i % 3)}px`,
            opacity: 0.4,
            animationDuration: `${6 + i * 1.2}s`,
            animationDelay: `${i * 0.7}s`,
            ['--drift' as string]: `${(i % 2 === 0 ? 1 : -1) * (15 + i * 4)}px`,
          }} />
        ))}

        <div className="container mx-auto px-6 max-w-4xl relative z-10">
          <FadeInSection>
            <div className="text-center mb-16">
              <span className="text-xs font-bold tracking-[0.25em] text-[#00C6D7] uppercase mb-4 block">Career Journey</span>
              <h2 className="text-3xl md:text-5xl font-['Syne'] font-bold text-white mb-4">Experience</h2>
              <div className="w-16 h-1 bg-gradient-to-r from-transparent via-[#00C6D7] to-transparent mx-auto rounded-full" />
            </div>
          </FadeInSection>

          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-[#00C6D7] before:to-transparent">
            {[
              {
                title: "Digital Marketing Executive",
                company: "Voice Bot-AI",
                date: "Aug 2025 – Feb 2026",
                location: "United Kingdom",
                icon: "🇬🇧",
                desc: "Led digital marketing, graphic design, SEO, and project management — ensuring campaigns run smoothly and strategies deliver real business growth."
              },
              {
                title: "Co Head Graphic Designer",
                company: "Digital Empowerment Network",
                date: "Jul 2024 – Sep 2025",
                location: "Islamabad",
                icon: "🎨",
                desc: "Led visual design operations for a national network, overseeing creative output and design team coordination."
              },
              {
                title: "Graphic Designer & Social Media Manager",
                company: "Value Stock and Commodities",
                date: "Dec 2021 – Apr 2025",
                location: "Karachi",
                icon: "📈",
                desc: "Created advertising posts for social media and managed brand social media accounts over 3+ years."
              },
              {
                title: "Graphic Designer & Social Media Manager",
                company: "Misbahi Foods",
                date: "Jan 2020 – Mar 2024",
                location: "Karachi",
                icon: "🍽️",
                desc: "Long-running role managing brand visuals and social presence across all platforms."
              }
            ].map((job, idx) => (
              <FadeInSection key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                {/* Glowing timeline node */}
                <div className="timeline-node flex items-center justify-center w-10 h-10 rounded-full bg-[#00C6D7] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_20px_rgba(0,198,215,0.6)] z-10 text-sm">
                  {job.icon}
                </div>
                {/* Glassmorphic card */}
                <div className="exp-card w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                    <h3 className="font-bold text-xl text-white font-['Syne']">{job.title}</h3>
                    <span className="text-xs font-bold text-[#00C6D7] bg-[#00C6D7]/10 border border-[#00C6D7]/20 px-3 py-1 rounded-full mt-2 md:mt-0 w-fit tracking-wide">{job.date}</span>
                  </div>
                  <div className="text-[#00C6D7]/70 font-medium mb-3 text-sm">{job.company} <span className="mx-1 opacity-40">•</span> {job.location}</div>
                  <p className="text-gray-400 leading-relaxed text-sm">{job.desc}</p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>

        {/* Wave transition OUT to white portfolio section */}
        <div className="wave-bottom">
          <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 80 }}>
            <path d="M0,80 C360,0 1080,0 1440,80 L1440,80 L0,80 Z" fill="#ffffff" />
          </svg>
        </div>
      </section>

      {/* Featured Work */}
      <section id="portfolio" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <FadeInSection className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-['Syne'] font-bold text-[#0A1628] mb-4">Featured Work</h2>
            <p className="text-gray-500 text-lg">Selected projects from my design portfolio</p>
          </FadeInSection>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Brand Identity Project",
                label: "Branding & Logo Design",
                img: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=700&h=420&fit=crop&auto=format",
                overlay: "from-blue-900/70 via-[#0A1628]/50 to-[#0A1628]/80",
              },
              {
                title: "Social Media Campaign",
                label: "Content & Strategy",
                img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=700&h=420&fit=crop&auto=format",
                overlay: "from-purple-900/70 via-[#0A1628]/50 to-[#0A1628]/80",
              },
              {
                title: "Web Design Project",
                label: "UI/UX & Front-End",
                img: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=700&h=420&fit=crop&auto=format",
                overlay: "from-emerald-900/70 via-[#0A1628]/50 to-[#0A1628]/80",
              }
            ].map((work, idx) => (
              <FadeInSection key={idx} className={`delay-[${(idx+1)*100}ms]`}>
                <div className="group rounded-2xl bg-[#0A1628] border-2 border-transparent hover:border-[#00C6D7] transition-all duration-300 overflow-hidden card-hover flex flex-col h-full">
                  {/* Image thumbnail with gradient overlay */}
                  <div className="h-52 w-full relative overflow-hidden">
                    <img
                      src={work.img}
                      alt={work.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${work.overlay} transition-opacity duration-300`} />
                    {/* Category pill on image */}
                    <span className="absolute bottom-3 left-3 bg-[#00C6D7]/90 text-[#0A1628] text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm">
                      {work.label}
                    </span>
                    {/* Hover glow ring */}
                    <div className="absolute inset-0 ring-0 group-hover:ring-2 ring-[#00C6D7]/40 rounded-t-2xl transition-all duration-300" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <h3 className="text-xl font-bold text-white mb-6 font-['Syne']">{work.title}</h3>
                    <a
                      href="https://www.behance.net/muhammadsaeedjangda"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#00C6D7] font-medium flex items-center gap-2 hover:text-[#00E5F0] transition-colors w-fit"
                    >
                      View on Behance <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 hex-bg relative overflow-hidden text-center text-white">
        <div className="container mx-auto px-6 relative z-10">
          <FadeInSection>
            <h2 className="text-4xl md:text-6xl font-['Syne'] font-bold mb-6">Let's Work Together</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
              Have a project in mind? I'd love to help bring your brand to life.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <a 
                href="mailto:muhammadsaeedjangda@gmail.com"
                className="px-8 py-4 bg-[#00C6D7] text-[#0A1628] font-bold rounded-full transition-all glow-hover hover:bg-[#00E5F0] w-full sm:w-auto"
              >
                Email Me
              </a>
              <a 
                href="mailto:muhammadsaeedjangda@gmail.com"
                className="px-8 py-4 border-2 border-[#00C6D7] text-white font-bold rounded-full transition-all hover:bg-[#00C6D7] hover:text-[#0A1628] w-full sm:w-auto glow-hover"
              >
                Book a Call
              </a>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
              <CheckCircle2 size={16} className="text-[#00C6D7]" />
              <span>Open to remote opportunities worldwide</span>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A1628] pt-16 pb-8 border-t border-[#00C6D7]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 mb-12">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-white font-['Syne'] mb-2">Muhammad Saeed Jangda</h3>
              <p className="text-gray-400">Turning Bland Identities into High-Converting Digital Assets</p>
            </div>
            
            <div className="flex items-center gap-4">
              <a href="https://www.linkedin.com/in/muhammad-saeed-jangda/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-300 hover:bg-[#00C6D7] hover:text-[#0A1628] transition-colors" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="https://www.behance.net/muhammadsaeedjangda" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-300 hover:bg-[#00C6D7] hover:text-[#0A1628] transition-colors" aria-label="Behance">
                <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M6 15V9h4a2 2 0 0 1 0 4H6" /><path d="M10 13a2 2 0 0 1 0 4H6v-4" /><path d="M14 11h4" /><path d="M14 15h4v-2h-4" /><path d="M14 11v6" /><path d="M18 11v6" /></svg>
              </a>
              <a href="https://www.facebook.com/neuronteck" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-300 hover:bg-[#00C6D7] hover:text-[#0A1628] transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="mailto:muhammadsaeedjangda@gmail.com" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-300 hover:bg-[#00C6D7] hover:text-[#0A1628] transition-colors" aria-label="Email">
                <Mail size={20} />
              </a>
            </div>

            <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10">
              <div className="w-2.5 h-2.5 bg-green-500 rounded-full" />
              <span className="text-xs font-bold tracking-wider text-green-400">#OPENTOWORK</span>
            </div>
          </div>
          
          <div className="text-center text-gray-500 text-sm pt-8 border-t border-white/10">
            © 2026 Muhammad Saeed Jangda. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
