import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight, CheckCircle2, ChevronDown, ExternalLink,
  Facebook, Linkedin, Mail, Menu, X,
  TrendingUp, Globe, Search, Palette, Share2, Quote
} from "lucide-react";

/* ── Intersection observer fade-in ── */
function useIO() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-visible"); obs.unobserve(e.target); } }),
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return ref;
}
const Fade = ({ children, className = "", style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) => {
  const ref = useIO();
  return <div ref={ref} className={`fade-in-section ${className}`} style={style}>{children}</div>;
};

/* ── Particles ── */
type P = { id: number; x: number; y: number; sz: number; dur: number; delay: number; drift: number };
function useParticles(n: number) {
  const [ps, setPs] = useState<P[]>([]);
  useEffect(() => {
    setPs(Array.from({ length: n }, (_, i) => ({
      id: i, x: Math.random() * 100, y: 10 + Math.random() * 80,
      sz: 2 + Math.random() * 3, dur: 5 + Math.random() * 8,
      delay: Math.random() * 9, drift: (Math.random() - 0.5) * 70,
    })));
  }, [n]);
  return ps;
}

const WA_ICON = (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="white">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.558 4.115 1.532 5.845L.057 23.927a.5.5 0 0 0 .61.61l6.082-1.475A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.85 0-3.583-.5-5.076-1.37l-.364-.214-3.768.914.932-3.676-.235-.38A9.964 9.964 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
  </svg>
);

const BEHANCE_ICON = (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029H23.7zm-7.249-4h4.699c-.098-1.576-1.073-2.229-2.408-2.229-1.83 0-2.145 1.352-2.291 2.229zM8 12.065c2.051.172 3.012 1.38 3.012 2.786 0 2.489-2.158 3.149-4.226 3.149H0V5.004h6.642c1.985 0 3.6.754 3.6 2.754 0 1.376-.638 2.116-2.242 2.307zm-5.3-4.699v2.522h3.564c.997 0 1.727-.308 1.727-1.274 0-.953-.726-1.248-1.727-1.248H2.7zm3.584 4.807H2.7v2.738h3.584c1.035 0 1.89-.351 1.89-1.363 0-1.015-.862-1.375-1.89-1.375z"/>
  </svg>
);

/* ─────────────────────────────────────────── */
export default function LandingPage() {
  const particles = useParticles(20);
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const cursor = document.getElementById("cursor")!;
    const dot = document.getElementById("cursor-dot")!;
    if (!cursor || !dot) return;
    const move = (e: MouseEvent) => {
      cursor.style.transform = `translate(${e.clientX - 20}px,${e.clientY - 20}px)`;
      dot.style.transform = `translate(${e.clientX - 3}px,${e.clientY - 3}px)`;
    };
    const addEx = (e: Event) => { if (e.target instanceof Element && e.target.closest("a,button")) cursor.classList.add("expanded"); };
    const rmEx = () => cursor.classList.remove("expanded");
    document.addEventListener("mousemove", move);
    document.addEventListener("mouseover", addEx);
    document.addEventListener("mouseout", rmEx);
    return () => { document.removeEventListener("mousemove", move); document.removeEventListener("mouseover", addEx); document.removeEventListener("mouseout", rmEx); };
  }, []);

  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setNavOpen(false); };

  const slides = [
    { label: "Brand Identity System", img: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&h=380&fit=crop&auto=format", tag: "Brand Identity" },
    { label: "Social Media Campaign", img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=380&fit=crop&auto=format", tag: "Social Media" },
    { label: "Web UI Design",         img: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&h=380&fit=crop&auto=format", tag: "Web Design" },
    { label: "Logo Suite",            img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=380&fit=crop&auto=format", tag: "Logo Design" },
    { label: "Marketing Collateral",  img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&h=380&fit=crop&auto=format", tag: "Marketing" },
    { label: "Visual Identity",       img: "https://images.unsplash.com/photo-1634942537034-2531766767d1?w=600&h=380&fit=crop&auto=format", tag: "Identity" },
    { label: "Ad Creatives",          img: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=600&h=380&fit=crop&auto=format", tag: "Advertising" },
    { label: "Product Design",        img: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600&h=380&fit=crop&auto=format", tag: "Product" },
  ];

  const logos = [
    { src: "/logos/value-stock.png",   name: "Value Stock & Commodities" },
    { src: "/logos/voicebot-ai.png",   name: "VoiceBot-AI" },
    { src: "/logos/misbahi.png",       name: "Misbahi Foods" },
    { src: "/logos/neuron-teck.png",   name: "Neuron Teck" },
    { src: "/logos/chipships.png",     name: "ChipShips" },
    { src: "/logos/buzz.png",          name: "Buzz" },
    { src: "/logos/the-team.png",      name: "The Team Digital" },
    { src: "/logos/h2web.png",         name: "H2WEB Agency" },
    { src: "/logos/asaan-trading.png", name: "Asaan Trading" },
  ];

  const processSteps = [
    { num:"01", icon:"💬", step:"Consultation",   desc:"Unlock potential with a free strategy session. We learn your goals, audience, and challenges." },
    { num:"02", icon:"📋", step:"Proposal",       desc:"Receive a tailored strategy and transparent pricing aligned with your vision and budget." },
    { num:"03", icon:"🚀", step:"Onboarding",     desc:"Smooth project kickoff with clear timelines, deliverables, and communication channels." },
    { num:"04", icon:"🗺️", step:"Game Plan",      desc:"We build your roadmap — design, content, development, and marketing aligned to your goals." },
    { num:"05", icon:"📈", step:"Ongoing Growth", desc:"Continuous execution, monthly reporting, and optimization for lasting results." },
  ];

  return (
    <>
      <div id="cursor" className="cursor hidden md:block" />
      <div id="cursor-dot" className="cursor-dot hidden md:block" />

      {/* ── Floating WhatsApp ── */}
      <a href="https://wa.me/923132858481" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="wa-float">
        {WA_ICON}
      </a>

      {/* ── NAVBAR ── */}
      <nav className={`glass-nav fixed top-0 left-0 right-0 z-50 ${scrolled ? "scrolled" : ""}`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-lg font-bold text-white font-['Poppins']">
            Muhammad Saeed <span className="cyan-text">× Neuron Teck</span>
          </span>
          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-gray-300">
            {[["about","About"],["services","Services"],["work","Work"],["process","Process"],["experience","Experience"],["contact","Contact"]].map(([id, label]) => (
              <button key={id} onClick={() => scrollTo(id)} className="hover:text-[#00F2FF] transition-colors">{label}</button>
            ))}
          </div>
          <a href="https://www.linkedin.com/in/muhammad-saeed-jangda/" target="_blank" rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 px-5 py-2 bg-[#00F2FF] text-[#0A1628] text-sm font-bold rounded-full hover:bg-white transition-colors glow-btn">
            Book Free Call
          </a>
          <button className="md:hidden text-white" onClick={() => setNavOpen(v => !v)}>{navOpen ? <X size={22}/> : <Menu size={22}/>}</button>
        </div>
        {navOpen && (
          <div className="md:hidden bg-[#0A1628]/98 backdrop-blur px-6 pb-6 space-y-4 border-t border-[#00F2FF]/10">
            {[["about","About"],["services","Services"],["work","Work"],["process","Process"],["experience","Experience"],["contact","Contact"]].map(([id,label]) => (
              <button key={id} onClick={() => scrollTo(id)} className="block text-gray-300 hover:text-[#00F2FF] capitalize w-full text-left py-1">{label}</button>
            ))}
            <a href="https://www.linkedin.com/in/muhammad-saeed-jangda/" target="_blank" rel="noopener noreferrer"
              className="block text-center px-5 py-3 bg-[#00F2FF] text-[#0A1628] font-bold rounded-full">Book Free Call</a>
          </div>
        )}
      </nav>

      <div className="bg-[#0D1117] text-white font-['Inter']">

        {/* ── HERO ── */}
        <section className="relative min-h-screen flex items-center justify-center hex-bg overflow-hidden pt-24">
          <div className="hero-orb hero-orb-1" /><div className="hero-orb hero-orb-2" /><div className="hero-orb hero-orb-3" />
          <div className="grid-lines" /><div className="aurora-beam" /><div className="scan-line" />
          {particles.map(p => (
            <span key={p.id} className="particle" style={{ left:`${p.x}%`, top:`${p.y}%`, width:`${p.sz}px`, height:`${p.sz}px`, opacity:0.6, animationDuration:`${p.dur}s`, animationDelay:`${p.delay}s`, ["--drift" as string]:`${p.drift}px` }} />
          ))}

          <div className="absolute top-24 right-6 lg:top-28 lg:right-10 flex items-center gap-2 bg-[#0A1628]/80 backdrop-blur px-4 py-2 rounded-full border border-[#00F2FF]/25 z-20">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-xs font-bold tracking-widest text-green-400">#OPENTOWORK</span>
          </div>

          <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
            {/* Profile Photo */}
            <Fade className="mb-8 relative">
              <div className="absolute inset-0 rounded-full bg-[#00F2FF] blur-3xl opacity-15 animate-pulse -z-10" />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none"><div className="photo-halo-outer w-full h-full"><div className="photo-halo-dot" /></div></div>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none"><div className="photo-halo-inner w-full h-full" /></div>
              <div className="w-36 h-36 md:w-44 md:h-44 rounded-full p-[3px] relative z-10"
                style={{ background:"linear-gradient(135deg,#00F2FF,#00C6D7,#006680,#00F2FF)", backgroundSize:"300% 300%", animation:"gshift 4s ease infinite" }}>
                <img src="/saeed-profile.png" alt="Muhammad Saeed Jangda" className="w-full h-full object-cover rounded-full" />
              </div>
            </Fade>

            {/* Dual Identity Badges */}
            <Fade className="mb-6">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <div className="flex items-center gap-2 bg-[#00F2FF]/10 border border-[#00F2FF]/25 px-4 py-2 rounded-full text-sm font-semibold text-[#00F2FF]">
                  🎨 <span>Muhammad Saeed — Brand Designer & SMM Specialist</span>
                </div>
                <div className="flex items-center gap-2 bg-white/5 border border-white/15 px-4 py-2 rounded-full text-sm font-semibold text-gray-300">
                  🏢 <span>Neuron Teck — Full-Service Digital Agency</span>
                </div>
              </div>
            </Fade>

            <Fade>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-['Poppins'] leading-tight mb-6 max-w-4xl"
                style={{ textShadow:"0 0 80px rgba(0,242,255,0.2)" }}>
                Design That Sells.<br />
                <span className="cyan-text">Strategy That Scales.</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">
                Helping tech-forward brands turn bland identities into market leaders for <span className="text-white font-semibold">4+ years</span>. Personally specialised in Brand Design & Social Media — Agency-backed by <span className="text-white font-semibold">Neuron Teck</span> for full business growth.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                <a href="https://www.linkedin.com/in/muhammad-saeed-jangda/" target="_blank" rel="noopener noreferrer"
                  className="px-8 py-4 bg-[#00F2FF] text-[#0A1628] font-bold rounded-full transition-all glow-btn hover:bg-white flex items-center gap-2 text-lg">
                  Book A Free Consultation <ArrowRight size={20} />
                </a>
                <button onClick={() => scrollTo("work")}
                  className="px-8 py-4 border border-[#00F2FF]/40 text-white font-semibold rounded-full hover:border-[#00F2FF] hover:bg-[#00F2FF]/5 transition-all flex items-center gap-2 text-lg">
                  View My Work
                </button>
              </div>

              {/* Stats Row */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 text-center">
                {[["4+","Years Experience"],["50+","Global Projects"],["100%","Client Satisfaction"]].map(([num, label]) => (
                  <div key={label}>
                    <div className="text-3xl font-bold cyan-text font-['Poppins']">{num}</div>
                    <div className="text-sm text-gray-400 mt-1">{label}</div>
                  </div>
                ))}
              </div>

              <button onClick={() => scrollTo("about")} className="mt-14 animate-bounce text-gray-500 hover:text-[#00F2FF] transition-colors">
                <ChevronDown size={28} />
              </button>
            </Fade>
          </div>
        </section>

        {/* ── TRUSTED BY LOGOS ── */}
        <section className="py-16 bg-[#0A1628] border-y border-[#00F2FF]/10">
          <div className="max-w-6xl mx-auto px-6 mb-8">
            <Fade>
              <p className="text-center text-xs font-bold tracking-[0.3em] text-gray-500 uppercase">Brands That Trusted Us</p>
            </Fade>
          </div>
          <div className="overflow-hidden relative">
            <div className="flex logos-track gap-12 items-center py-2">
              {[...logos, ...logos].map((logo, i) => (
                <div key={i} className="shrink-0 flex items-center justify-center" style={{ width: 140, height: 70 }}>
                  <img src={logo.src} alt={logo.name} className="max-h-full max-w-full object-contain opacity-60 hover:opacity-100 transition-opacity duration-300 filter brightness-0 invert" />
                </div>
              ))}
            </div>
            <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#0A1628] to-transparent pointer-events-none z-10" />
            <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#0A1628] to-transparent pointer-events-none z-10" />
          </div>
        </section>

        {/* ── ABOUT / HYBRID IDENTITY ── */}
        <section id="about" className="py-28 bg-[#0D1117]">
          <div className="max-w-6xl mx-auto px-6">
            <Fade>
              <div className="text-center mb-16">
                <span className="text-xs font-bold tracking-[0.3em] text-[#00F2FF] uppercase mb-3 block">The Hybrid Identity</span>
                <h2 className="text-3xl md:text-5xl font-bold font-['Poppins']">One Vision. <span className="cyan-text">Two Powerhouses.</span></h2>
              </div>
            </Fade>
            <div className="grid md:grid-cols-2 gap-8">
              <Fade>
                <div className="glass-card p-8 h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-[#00F2FF]/10 border border-[#00F2FF]/20 overflow-hidden">
                      <img src="/saeed-profile.png" alt="Saeed" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-xl font-['Poppins']">The Designer Behind the Brand</h3>
                      <p className="text-[#00F2FF] text-sm font-semibold">Muhammad Saeed Jangda</p>
                    </div>
                  </div>
                  <p className="text-gray-400 leading-relaxed mb-6">With 4+ years crafting brand identities and social media strategies for local and global clients, I personally handle every Brand Design and Social Media project. My work is rooted in understanding your audience, your market, and your growth goals — not just making things look good.</p>
                  <div className="flex flex-wrap gap-2">
                    {["Brand Identity","Canva Pro","Social Media Strategy","Content Creation","Front-End Dev"].map(t => (
                      <span key={t} className="px-3 py-1 bg-[#00F2FF]/8 border border-[#00F2FF]/20 rounded-full text-xs text-[#00F2FF] font-semibold">{t}</span>
                    ))}
                  </div>
                </div>
              </Fade>
              <Fade>
                <div className="glass-card p-8 h-full border-white/8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-[#00F2FF]/10 border border-[#00F2FF]/20 overflow-hidden">
                      <img src="/logos/neuron-teck.png" alt="Neuron Teck" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-xl font-['Poppins']">The Agency That Scales You</h3>
                      <p className="text-[#00F2FF] text-sm font-semibold">Neuron Teck</p>
                    </div>
                  </div>
                  <p className="text-gray-400 leading-relaxed mb-6">Neuron Teck is the agency I lead that provides full-scale business support. When your growth needs more than design — websites, SEO, paid marketing — my team delivers it all under one roof at competitive pricing.</p>
                  <div className="flex flex-wrap gap-2">
                    {["Web Development","SEO & SEM","Social Marketing","Google Ads","Business Strategy"].map(t => (
                      <span key={t} className="px-3 py-1 bg-[#00F2FF]/8 border border-[#00F2FF]/20 rounded-full text-xs text-[#00F2FF] font-semibold">{t}</span>
                    ))}
                  </div>
                </div>
              </Fade>
            </div>
          </div>
        </section>

        {/* ── IMPACT STATS ── */}
        <div className="bg-[#0A1628] py-12 border-y border-[#00F2FF]/10">
          <div className="max-w-5xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[["4+","Years Experience"],["50+","Global Projects"],["100%","Client Satisfaction"],["2","Countries Served"]].map(([num,label],i) => (
                <Fade key={i}>
                  <div className="stat-card">
                    <div className="text-3xl md:text-4xl font-bold cyan-text font-['Poppins'] mb-1">{num}</div>
                    <div className="text-gray-400 text-sm font-medium">{label}</div>
                  </div>
                </Fade>
              ))}
            </div>
          </div>
        </div>

        {/* ── BENTO SERVICES ── */}
        <section id="services" className="py-28 bg-[#0D1117]">
          <div className="max-w-6xl mx-auto px-6">
            <Fade>
              <div className="text-center mb-16">
                <span className="text-xs font-bold tracking-[0.3em] text-[#00F2FF] uppercase mb-3 block">What We Do</span>
                <h2 className="text-3xl md:text-5xl font-bold font-['Poppins']">One Vision. <span className="cyan-text">Two Powerhouses.</span></h2>
                <p className="text-gray-400 mt-4 text-lg">Personal expertise meets agency firepower.</p>
              </div>
            </Fade>
            <div className="bento-grid">
              <Fade className="bento-personal-1">
                <div className="glass-card p-8 h-full min-h-[260px] flex flex-col justify-between relative overflow-hidden group">
                  <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-[#00F2FF]/5 blur-2xl" />
                  <div>
                    <div className="text-4xl mb-5">🎨</div>
                    <div className="inline-flex items-center gap-1 bg-[#00F2FF]/10 border border-[#00F2FF]/20 px-3 py-1 rounded-full text-xs text-[#00F2FF] font-bold mb-3">PERSONAL SPECIALITY</div>
                    <h3 className="text-xl font-bold font-['Poppins'] text-white mb-3">Brand Identities That Build Instant Trust</h3>
                    <p className="text-gray-400 leading-relaxed text-sm">Logo design, brand kits, and visual identities that make your business look premium and memorable from day one.</p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {["Logo Design","Brand Guidelines","Print Design","Visual Identity"].map(t => <span key={t} className="text-xs px-3 py-1 bg-[#00F2FF]/8 border border-[#00F2FF]/15 rounded-full text-gray-300">{t}</span>)}
                  </div>
                </div>
              </Fade>
              <Fade className="bento-personal-2">
                <div className="glass-card p-8 h-full min-h-[260px] flex flex-col justify-between relative overflow-hidden group">
                  <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-[#00F2FF]/5 blur-2xl" />
                  <div>
                    <div className="text-4xl mb-5">📱</div>
                    <div className="inline-flex items-center gap-1 bg-[#00F2FF]/10 border border-[#00F2FF]/20 px-3 py-1 rounded-full text-xs text-[#00F2FF] font-bold mb-3">PERSONAL SPECIALITY</div>
                    <h3 className="text-xl font-bold font-['Poppins'] text-white mb-3">Social Presence That Drives Real Engagement</h3>
                    <p className="text-gray-400 leading-relaxed text-sm">Content strategy, post design, scheduling, and community management that turns followers into paying customers.</p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {["Content Strategy","Post Creation","Analytics","Community Growth"].map(t => <span key={t} className="text-xs px-3 py-1 bg-[#00F2FF]/8 border border-[#00F2FF]/15 rounded-full text-gray-300">{t}</span>)}
                  </div>
                </div>
              </Fade>
              {[
                { icon:"💻", title:"High-Converting Websites", desc:"Designed to turn visitors into leads, not just impress them.", badge:"NEURON TECK" },
                { icon:"🔍", title:"Rank #1. Get Found. Grow Faster.", desc:"Result-driven SEO that puts your business in front of the right people.", badge:"NEURON TECK" },
                { icon:"📣", title:"Paid & Organic Growth That Scales", desc:"Full-funnel social media marketing campaigns that deliver measurable ROI.", badge:"NEURON TECK" },
              ].map((s, i) => (
                <Fade key={i} className={`bento-agency-${i+1}`}>
                  <div className="glass-card p-6 h-full min-h-[200px] flex flex-col">
                    <div className="text-3xl mb-4">{s.icon}</div>
                    <div className="text-xs font-bold text-gray-500 mb-2 tracking-widest">{s.badge}</div>
                    <h3 className="text-base font-bold font-['Poppins'] text-white mb-2">{s.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed flex-1">{s.desc}</p>
                  </div>
                </Fade>
              ))}
            </div>
          </div>
        </section>

        {/* ── RECENT WORK CAROUSEL ── */}
        <section id="work" className="py-28 bg-[#0A1628]">
          <div className="max-w-6xl mx-auto px-6 mb-12">
            <Fade>
              <div className="text-center">
                <span className="text-xs font-bold tracking-[0.3em] text-[#00F2FF] uppercase mb-3 block">Recent Work</span>
                <h2 className="text-3xl md:text-5xl font-bold font-['Poppins']">Designs That <span className="cyan-text">Convert</span></h2>
                <p className="text-gray-400 mt-4">A glimpse of work that moved the needle for real businesses.</p>
              </div>
            </Fade>
          </div>
          <div className="overflow-hidden">
            <div className="flex carousel-track gap-5 py-2">
              {[...slides, ...slides].map((s, i) => (
                <a key={i} href="https://www.behance.net/muhammadsaeedjangda" target="_blank" rel="noopener noreferrer"
                  className="work-slide-card group shrink-0" style={{ width: 300 }}>
                  <div className="h-48 overflow-hidden relative">
                    <img src={s.img} alt={s.label} className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/80 to-transparent" />
                    <span className="absolute bottom-3 left-3 bg-[#00F2FF]/90 text-[#0A1628] text-xs font-bold px-3 py-1 rounded-full">{s.tag}</span>
                    <div className="absolute top-3 right-3 w-8 h-8 bg-[#0D1117]/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <ExternalLink size={14} className="text-[#00F2FF]" />
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="text-white font-semibold font-['Poppins'] text-sm">{s.label}</h4>
                    <span className="text-[#00F2FF] text-xs font-medium flex items-center gap-1 mt-1">View on Behance <ArrowRight size={12} /></span>
                  </div>
                </a>
              ))}
            </div>
          </div>
          <Fade>
            <div className="text-center mt-12">
              <a href="https://www.behance.net/muhammadsaeedjangda" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 border border-[#00F2FF]/40 text-[#00F2FF] font-semibold rounded-full hover:bg-[#00F2FF]/8 hover:border-[#00F2FF] transition-all glow-btn">
                View Full Portfolio on Behance <ExternalLink size={16} />
              </a>
            </div>
          </Fade>
        </section>

        {/* ── PROCESS ── */}
        <section id="process" className="py-28 bg-[#0D1117] relative overflow-hidden">
          <div className="absolute inset-0 grid-lines opacity-40" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#00F2FF]/5 blur-[120px] pointer-events-none" />
          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <Fade>
              <div className="text-center mb-20">
                <span className="text-xs font-bold tracking-[0.3em] text-[#00F2FF] uppercase mb-3 block">How We Work</span>
                <h2 className="text-3xl md:text-5xl font-bold font-['Poppins']">How We Turn Your Vision <span className="cyan-text">Into Results</span></h2>
                <p className="text-gray-400 mt-4 max-w-xl mx-auto">A proven 5-stage process designed to deliver results at every step — from the first call to ongoing growth.</p>
              </div>
            </Fade>
            {/* Desktop horizontal timeline */}
            <div className="hidden md:flex items-start justify-between gap-0">
              {processSteps.map((s, i) => (
                <React.Fragment key={i}>
                  <Fade className="flex flex-col items-center text-center" style={{ width: "18%" }}>
                    <div className="relative mb-6">
                      <div className="w-16 h-16 rounded-full bg-[#0A1628] border-2 border-[#00F2FF] flex items-center justify-center text-2xl shadow-[0_0_24px_rgba(0,242,255,0.35)] z-10 relative">
                        {s.icon}
                      </div>
                      <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#00F2FF] flex items-center justify-center text-[10px] font-black text-[#0A1628]">{s.num}</div>
                    </div>
                    <h4 className="font-bold text-[#00F2FF] font-['Poppins'] text-sm mb-2">{s.step}</h4>
                    <p className="text-gray-400 text-xs leading-relaxed">{s.desc}</p>
                  </Fade>
                  {i < processSteps.length - 1 && (
                    <div className="flex items-center shrink-0 mt-8" style={{ width:"2.5%", minWidth:16 }}>
                      <div className="w-full border-t border-dashed border-[#00F2FF]/40" />
                      <svg width="8" height="12" viewBox="0 0 8 12" fill="none" className="shrink-0 -ml-px opacity-60">
                        <path d="M1 1l6 5-6 5" stroke="#00F2FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
            {/* Mobile vertical timeline */}
            <div className="md:hidden space-y-0">
              {processSteps.map((s, i) => (
                <Fade key={i}>
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="relative shrink-0">
                        <div className="w-14 h-14 rounded-full bg-[#0A1628] border-2 border-[#00F2FF] flex items-center justify-center text-xl shadow-[0_0_18px_rgba(0,242,255,0.3)]">{s.icon}</div>
                        <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#00F2FF] flex items-center justify-center text-[9px] font-black text-[#0A1628]">{s.num}</div>
                      </div>
                      {i < processSteps.length - 1 && <div className="w-[1px] flex-1 border-l border-dashed border-[#00F2FF]/40 my-2 min-h-[40px]" />}
                    </div>
                    <div className="pb-8 pt-1">
                      <h4 className="font-bold text-[#00F2FF] font-['Poppins'] text-base mb-1">{s.step}</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                </Fade>
              ))}
            </div>
          </div>
        </section>

        {/* ── EXPERIENCE ── */}
        <section id="experience" className="exp-bg py-32 overflow-hidden">
          <div className="wave-top">
            <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display:"block",width:"100%",height:80 }}>
              <path d="M0,0 C360,80 1080,80 1440,0 L1440,0 L0,0 Z" fill="#0D1117" />
            </svg>
          </div>
          <div className="exp-orb exp-orb-1" /><div className="exp-orb exp-orb-2" />
          <div className="exp-grid" />
          {[...Array(10)].map((_, i) => (
            <span key={i} className="particle" style={{ left:`${6+i*10}%`, bottom:`${8+(i%4)*22}%`, width:`${2+(i%3)}px`, height:`${2+(i%3)}px`, opacity:0.3, animationDuration:`${7+i}s`, animationDelay:`${i*0.6}s`, ["--drift" as string]:`${(i%2===0?1:-1)*(15+i*5)}px` }} />
          ))}
          <div className="max-w-4xl mx-auto px-6 relative z-10">
            <Fade>
              <div className="text-center mb-16">
                <span className="text-xs font-bold tracking-[0.3em] text-[#00F2FF] uppercase mb-3 block">Career Journey</span>
                <h2 className="text-3xl md:text-5xl font-bold font-['Poppins'] text-white mb-4">4+ Years of <span className="cyan-text">Real-World Impact</span></h2>
                <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#00F2FF] to-transparent mx-auto rounded-full" />
              </div>
            </Fade>
            <div className="space-y-10 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-[1px] before:bg-gradient-to-b before:from-transparent before:via-[#00F2FF] before:to-transparent">
              {[
                { title:"Digital Marketing Executive", company:"VoiceBot-AI — UK", date:"Aug 2025 – Feb 2026", icon:"🚀", desc:"Managed projects end-to-end across digital marketing, graphic design, SEO, and sales for a UK-based AI company." },
                { title:"Co-Head Graphic Designer", company:"Digital Empowerment Network", date:"Jul 2024 – Sep 2025", icon:"🎨", desc:"Led graphic design operations for a national digital empowerment initiative." },
                { title:"Graphic Designer & SMM", company:"Value Stock & Commodities", date:"Dec 2021 – Apr 2025", icon:"📈", desc:"3.5 years creating advertising content and managing social media for a leading commodities firm." },
                { title:"Graphic Designer & SMM", company:"Misbahi Foods", date:"Jan 2020 – Mar 2024", icon:"🍽️", desc:"4+ years of brand-building through consistent social media design and management." },
              ].map((job, idx) => (
                <Fade key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  <div className="timeline-node flex items-center justify-center w-10 h-10 rounded-full bg-[#00F2FF] text-[#0A1628] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_20px_rgba(0,242,255,0.5)] z-10 text-base">{job.icon}</div>
                  <div className="exp-card w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-2 mb-2">
                      <h3 className="font-bold text-lg text-white font-['Poppins']">{job.title}</h3>
                      <span className="text-xs font-bold text-[#00F2FF] bg-[#00F2FF]/10 border border-[#00F2FF]/20 px-3 py-1 rounded-full whitespace-nowrap w-fit">{job.date}</span>
                    </div>
                    <p className="text-[#00F2FF]/70 text-sm font-medium mb-3">{job.company}</p>
                    <p className="text-gray-400 text-sm leading-relaxed">{job.desc}</p>
                  </div>
                </Fade>
              ))}
            </div>
          </div>
          <div className="wave-bottom">
            <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display:"block",width:"100%",height:80 }}>
              <path d="M0,80 C360,0 1080,0 1440,80 L1440,80 L0,80 Z" fill="#0D1117" />
            </svg>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section className="py-28 bg-[#0D1117]">
          <div className="max-w-6xl mx-auto px-6">
            <Fade>
              <div className="text-center mb-16">
                <span className="text-xs font-bold tracking-[0.3em] text-[#00F2FF] uppercase mb-3 block">Social Proof</span>
                <h2 className="text-3xl md:text-5xl font-bold font-['Poppins']">What <span className="cyan-text">Clients Say</span></h2>
              </div>
            </Fade>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { quote:"He is a mature, smart-working and quick learner with a creative mind. Always delivers projects on time and does his best.", name:"Muhammad Bilal Kadwani", role:"CIO, Value Stock & Commodities", stars:5, real:true },
                { quote:"Saeed redesigned our entire brand identity and the results were immediate. Our social engagement doubled within the first month.", name:"James R.", role:"Founder, TechStart UK", stars:5, real:false },
                { quote:"Neuron Teck delivered our website ahead of schedule and the SEO work has us ranking on page one. Highly recommended.", name:"Ayesha M.", role:"CEO, RetailPlus Pakistan", stars:5, real:false },
              ].map((t, i) => (
                <Fade key={i}>
                  <div className="glass-card p-8 flex flex-col h-full relative">
                    <Quote className="text-[#00F2FF] mb-4 opacity-60" size={32} />
                    {t.real && <span className="absolute top-4 right-4 text-xs bg-green-500/20 border border-green-500/30 text-green-400 px-2 py-1 rounded-full font-semibold">Verified</span>}
                    <p className="text-gray-300 leading-relaxed mb-6 flex-1 italic">"{t.quote}"</p>
                    <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                      <div className="w-10 h-10 rounded-full bg-[#00F2FF]/15 flex items-center justify-center text-[#00F2FF] font-bold text-sm">
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-white text-sm font-['Poppins']">{t.name}</div>
                        <div className="text-gray-500 text-xs">{t.role}</div>
                      </div>
                      <div className="ml-auto text-yellow-400 text-xs tracking-tight">{"★".repeat(t.stars)}</div>
                    </div>
                  </div>
                </Fade>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section id="contact" className="py-28 relative overflow-hidden">
          <div className="absolute inset-0" style={{ background:"linear-gradient(135deg,#0A1628 0%,#0d2340 40%,#0a2233 70%,#0A1628 100%)" }} />
          <div className="absolute inset-0" style={{ background:"radial-gradient(ellipse 80% 60% at 50% 50%,rgba(0,242,255,0.12) 0%,transparent 70%)" }} />
          <div className="absolute inset-0 hex-bg opacity-30" />
          <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <Fade>
              <span className="text-xs font-bold tracking-[0.3em] text-[#00F2FF] uppercase mb-4 block">Ready to Scale?</span>
              <h2 className="text-4xl md:text-6xl font-bold font-['Poppins'] mb-6">
                Ready to <span className="cyan-text">Scale Your Business?</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
                Book a free 30-minute consultation. No commitment, just clarity.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
                <a href="https://www.linkedin.com/in/muhammad-saeed-jangda/" target="_blank" rel="noopener noreferrer"
                  className="px-10 py-4 bg-[#00F2FF] text-[#0A1628] font-bold rounded-full hover:bg-white transition-all glow-btn text-lg flex items-center gap-2">
                  Book A Free Consultation <ArrowRight size={20} />
                </a>
                <a href="https://wa.me/923132858481" target="_blank" rel="noopener noreferrer"
                  className="px-10 py-4 border-2 border-[#00F2FF]/40 text-white font-bold rounded-full hover:border-[#00F2FF] hover:bg-[#00F2FF]/8 transition-all text-lg">
                  WhatsApp Me
                </a>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-400">
                <a href="mailto:muhammadsaeedjangda@gmail.com" className="flex items-center gap-2 hover:text-[#00F2FF] transition-colors">
                  <Mail size={16} /> muhammadsaeedjangda@gmail.com
                </a>
                <span className="hidden sm:block text-gray-600">|</span>
                <span className="flex items-center gap-2">💼 Neuron Teck Agency</span>
              </div>
            </Fade>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="bg-[#060e1c] pt-16 pb-8 border-t border-[#00F2FF]/10">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-10 mb-12 items-start">
              {/* Brand */}
              <div>
                <h3 className="text-xl font-bold text-white font-['Poppins'] mb-2">
                  Muhammad Saeed <span className="cyan-text">× Neuron Teck</span>
                </h3>
                <p className="text-gray-500 text-sm mb-4">We Help Businesses Turn Clicks Into Customers Through High-Impact Design & Strategy.</p>
                <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/8 w-fit">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-xs font-bold tracking-widest text-green-400">#OPENTOWORK</span>
                </div>
              </div>
              {/* Nav */}
              <div className="flex flex-col items-start md:items-center gap-3">
                {[["about","About"],["services","Services"],["work","Portfolio"],["process","Process"],["experience","Experience"],["contact","Contact"]].map(([id,label]) => (
                  <button key={id} onClick={() => scrollTo(id)} className="text-gray-400 hover:text-[#00F2FF] transition-colors text-sm">{label}</button>
                ))}
              </div>
              {/* Social */}
              <div className="flex flex-col items-start md:items-end gap-4">
                <div className="flex items-center gap-3">
                  {[
                    { href:"https://www.linkedin.com/in/muhammad-saeed-jangda/", icon:<Linkedin size={18}/>, label:"LinkedIn" },
                    { href:"https://www.behance.net/muhammadsaeedjangda", icon:BEHANCE_ICON, label:"Behance" },
                    { href:"https://www.facebook.com/neuronteck", icon:<Facebook size={18}/>, label:"Facebook" },
                    { href:"mailto:muhammadsaeedjangda@gmail.com", icon:<Mail size={18}/>, label:"Email" },
                    { href:"https://wa.me/923132858481", icon:WA_ICON, label:"WhatsApp" },
                  ].map(s => (
                    <a key={s.label} href={s.href} target={s.href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer" aria-label={s.label}
                      className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#00F2FF] hover:text-[#0A1628] hover:border-[#00F2FF] transition-all">
                      {s.icon}
                    </a>
                  ))}
                </div>
                <a href="mailto:muhammadsaeedjangda@gmail.com" className="text-sm text-gray-500 hover:text-[#00F2FF] transition-colors">muhammadsaeedjangda@gmail.com</a>
              </div>
            </div>
            <div className="text-center text-gray-600 text-sm pt-8 border-t border-white/5">
              © 2026 Muhammad Saeed Jangda & Neuron Teck. All rights reserved.
            </div>
          </div>
        </footer>

      </div>
    </>
  );
}
