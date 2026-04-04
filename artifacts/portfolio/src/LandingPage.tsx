import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight, CheckCircle2, ChevronDown, ExternalLink,
  Facebook, Linkedin, Mail, Menu, X,
  TrendingUp, Globe, Search, Palette, Share2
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
const Fade = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const ref = useIO();
  return <div ref={ref} className={`fade-in-section ${className}`}>{children}</div>;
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

/* ─────────────────────────────────────────── */
export default function LandingPage() {
  const particles = useParticles(20);
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  /* Scroll detection */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Custom cursor */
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

  /* ── Portfolio slides ── */
  const slides = [
    { label: "Brand Identity", img: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&h=380&fit=crop&auto=format", tag: "Branding" },
    { label: "Social Campaign", img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=380&fit=crop&auto=format", tag: "Social Media" },
    { label: "Web UI Design",  img: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&h=380&fit=crop&auto=format", tag: "UI/UX" },
    { label: "Logo Suite",     img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=380&fit=crop&auto=format", tag: "Logo Design" },
    { label: "Marketing Kit",  img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&h=380&fit=crop&auto=format", tag: "Marketing" },
    { label: "Product Design", img: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600&h=380&fit=crop&auto=format", tag: "Product" },
    { label: "Visual Identity",img: "https://images.unsplash.com/photo-1634942537034-2531766767d1?w=600&h=380&fit=crop&auto=format", tag: "Identity" },
    { label: "Ad Creatives",   img: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=600&h=380&fit=crop&auto=format", tag: "Advertising" },
  ];

  return (
    <>
      {/* ── Custom Cursor ── */}
      <div id="cursor" className="cursor hidden md:block" />
      <div id="cursor-dot" className="cursor-dot hidden md:block" />

      {/* ── Floating WhatsApp ── */}
      <a href="https://wa.me/923132858481" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="wa-float">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.558 4.115 1.532 5.845L.057 23.927a.5.5 0 0 0 .61.61l6.082-1.475A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.85 0-3.583-.5-5.076-1.37l-.364-.214-3.768.914.932-3.676-.235-.38A9.964 9.964 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
        </svg>
      </a>

      {/* ── NAVBAR ── */}
      <nav className={`glass-nav fixed top-0 left-0 right-0 z-50 ${scrolled ? "scrolled" : ""}`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xl font-bold text-white font-['Poppins']">
              <span className="cyan-text">Saeed</span> × <span className="cyan-text">Neuron Teck</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            {["about","services","process","work","experience"].map(id => (
              <button key={id} onClick={() => scrollTo(id)} className="hover:text-[#00F2FF] transition-colors capitalize">{id === "work" ? "Portfolio" : id.replace("-"," ")}</button>
            ))}
          </div>
          <a href="https://www.linkedin.com/in/muhammad-saeed-jangda/" target="_blank" rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 px-5 py-2 bg-[#00F2FF] text-[#0A1628] text-sm font-bold rounded-full hover:bg-white transition-colors glow-btn">
            Book Free Call
          </a>
          <button className="md:hidden text-white" onClick={() => setNavOpen(v => !v)}>{navOpen ? <X size={22}/> : <Menu size={22}/>}</button>
        </div>
        {navOpen && (
          <div className="md:hidden bg-[#0A1628] px-6 pb-6 space-y-4">
            {["about","services","process","work","experience"].map(id => (
              <button key={id} onClick={() => scrollTo(id)} className="block text-gray-300 hover:text-[#00F2FF] capitalize">{id}</button>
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

          {/* #OpenToWork badge */}
          <div className="absolute top-24 right-6 lg:top-28 lg:right-10 flex items-center gap-2 bg-[#0A1628]/80 backdrop-blur px-4 py-2 rounded-full border border-[#00F2FF]/25 z-20">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-xs font-bold tracking-widest text-green-400">#OPENTOWORK</span>
          </div>

          <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
            {/* Photo */}
            <Fade className="mb-10 relative">
              <div className="absolute inset-0 rounded-full bg-[#00F2FF] blur-3xl opacity-15 animate-pulse -z-10" />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none"><div className="photo-halo-outer w-full h-full"><div className="photo-halo-dot" /></div></div>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none"><div className="photo-halo-inner w-full h-full" /></div>
              <div className="w-36 h-36 md:w-44 md:h-44 rounded-full p-[3px] relative z-10"
                style={{ background:"linear-gradient(135deg,#00F2FF,#00C6D7,#006680,#00F2FF)", backgroundSize:"300% 300%", animation:"gshift 4s ease infinite" }}>
                <img src="/saeed-profile.png" alt="Muhammad Saeed Jangda" className="w-full h-full object-cover rounded-full" />
              </div>
            </Fade>

            {/* Agency badge */}
            <Fade className="mb-5">
              <div className="inline-flex items-center gap-2 bg-[#00F2FF]/10 border border-[#00F2FF]/25 px-5 py-2 rounded-full text-sm font-semibold text-[#00F2FF] mb-2">
                <span className="w-2 h-2 rounded-full bg-[#00F2FF]" />
                Muhammad Saeed Jangda × Neuron Teck Agency
              </div>
            </Fade>

            <Fade>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-['Poppins'] leading-tight mb-6 max-w-5xl"
                style={{ textShadow:"0 0 80px rgba(0,242,255,0.2)" }}>
                Design That Sells.<br />
                <span className="cyan-text">Strategy That Scales.</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">
                Helping tech-forward brands turn bland identities into market leaders. High-impact Branding & Social Strategy backed by <span className="text-white font-semibold">Neuron Teck's</span> full-scale business support.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                <a href="https://www.linkedin.com/in/muhammad-saeed-jangda/" target="_blank" rel="noopener noreferrer"
                  className="px-8 py-4 bg-[#00F2FF] text-[#0A1628] font-bold rounded-full transition-all glow-btn hover:bg-white flex items-center gap-2 text-lg">
                  Book A Free Consultation <ArrowRight size={20} />
                </a>
                <button onClick={() => scrollTo("work")}
                  className="px-8 py-4 border border-[#00F2FF]/40 text-white font-semibold rounded-full hover:border-[#00F2FF] hover:bg-[#00F2FF]/5 transition-all flex items-center gap-2 text-lg">
                  View My Portfolio
                </button>
              </div>
              <button onClick={() => scrollTo("about")} className="animate-bounce text-gray-500 hover:text-[#00F2FF] transition-colors">
                <ChevronDown size={28} />
              </button>
            </Fade>
          </div>
        </section>

        {/* ── STATS TICKER ── */}
        <div className="bg-[#0A1628] py-5 border-y border-[#00F2FF]/15 overflow-hidden flex">
          <div className="flex w-[200%] animate-marquee">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex-1 flex justify-around items-center min-w-full gap-8 px-8">
                {["4+ Years Experience","50+ Global Projects","100% Client Satisfaction","Canva Pro Expert","AI-Certified Designer","UK & Pakistan Projects"].map((t, j) => (
                  <React.Fragment key={j}>
                    <div className="flex items-center gap-3 text-white whitespace-nowrap">
                      <CheckCircle2 className="text-[#00F2FF] shrink-0" size={18} />
                      <span className="font-semibold text-sm tracking-wide">{t}</span>
                    </div>
                    <div className="w-1 h-1 rounded-full bg-[#00F2FF]/40 shrink-0" />
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ── HYBRID IDENTITY / ABOUT ── */}
        <section id="about" className="py-28 bg-[#0D1117]">
          <div className="max-w-6xl mx-auto px-6">
            <Fade>
              <div className="text-center mb-16">
                <span className="text-xs font-bold tracking-[0.3em] text-[#00F2FF] uppercase mb-3 block">The Hybrid Identity</span>
                <h2 className="text-3xl md:text-5xl font-bold font-['Poppins'] mb-4">Personal Expert. <span className="cyan-text">Agency Power.</span></h2>
                <p className="text-gray-400 max-w-2xl mx-auto text-lg">The best of both worlds — a specialist designer you can talk to directly, backed by a full-service agency that delivers results at scale.</p>
              </div>
            </Fade>
            <div className="grid md:grid-cols-2 gap-8">
              <Fade>
                <div className="glass-card p-8 h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-[#00F2FF]/10 flex items-center justify-center border border-[#00F2FF]/20">
                      <img src="/saeed-profile.png" alt="Saeed" className="w-10 h-10 rounded-xl object-cover" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-xl font-['Poppins']">Muhammad Saeed Jangda</h3>
                      <p className="text-[#00F2FF] text-sm font-semibold">Specialist Brand Designer & SMM</p>
                    </div>
                  </div>
                  <p className="text-gray-400 leading-relaxed mb-4">I've had a mouse in my hand since childhood. What started as a fascination with visuals has grown into a 4+ year career helping local and global clients turn bland identities into high-converting digital assets.</p>
                  <p className="text-gray-400 leading-relaxed mb-6">Currently pursuing my Bachelor's in Computer Science at Iqra University, my journey bridges creative design and data-driven strategy.</p>
                  <div className="flex flex-wrap gap-2">
                    {["Brand Identity","Social Media","Canva Pro","Front-End Dev","SEO Strategy"].map(tag => (
                      <span key={tag} className="px-3 py-1 bg-[#00F2FF]/8 border border-[#00F2FF]/20 rounded-full text-xs text-[#00F2FF] font-semibold">{tag}</span>
                    ))}
                  </div>
                </div>
              </Fade>
              <Fade>
                <div className="glass-card p-8 h-full border-[#00F2FF]/20">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-[#00F2FF]/10 flex items-center justify-center border border-[#00F2FF]/20 text-2xl">
                      ⚡
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-xl font-['Poppins']">Neuron Teck</h3>
                      <p className="text-[#00F2FF] text-sm font-semibold">Full-Service Digital Agency</p>
                    </div>
                  </div>
                  <p className="text-gray-400 leading-relaxed mb-4">While I personally handle Brand Identity, Neuron Teck provides the full ecosystem your business needs to dominate online — from development to SEO to paid campaigns.</p>
                  <p className="text-gray-400 leading-relaxed mb-6">Competitive pricing. International reach. Results you can measure.</p>
                  <div className="flex flex-wrap gap-2">
                    {["Web Development","SEO & SEM","Social Marketing","Google Ads","Business Strategy"].map(tag => (
                      <span key={tag} className="px-3 py-1 bg-[#00F2FF]/8 border border-[#00F2FF]/20 rounded-full text-xs text-[#00F2FF] font-semibold">{tag}</span>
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
              {[
                { num:"4+", label:"Years Experience" },
                { num:"50+", label:"Global Projects" },
                { num:"100%", label:"Client Satisfaction" },
                { num:"2", label:"Countries Served" },
              ].map((s, i) => (
                <Fade key={i}>
                  <div className="stat-card">
                    <div className="text-3xl md:text-4xl font-bold cyan-text font-['Poppins'] mb-1">{s.num}</div>
                    <div className="text-gray-400 text-sm font-medium">{s.label}</div>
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
                <span className="text-xs font-bold tracking-[0.3em] text-[#00F2FF] uppercase mb-3 block">What I Do</span>
                <h2 className="text-3xl md:text-5xl font-bold font-['Poppins']">Services That <span className="cyan-text">Drive Results</span></h2>
              </div>
            </Fade>

            <div className="bento-grid">
              {/* Personal — large cards */}
              <Fade className="bento-personal-1">
                <div className="glass-card p-8 h-full min-h-[260px] flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-[#00F2FF]/5 blur-2xl" />
                  <div>
                    <div className="w-14 h-14 rounded-2xl bg-[#00F2FF]/10 border border-[#00F2FF]/20 flex items-center justify-center mb-5">
                      <Palette className="text-[#00F2FF]" size={26} />
                    </div>
                    <div className="inline-flex items-center gap-1 bg-[#00F2FF]/10 border border-[#00F2FF]/20 px-3 py-1 rounded-full text-xs text-[#00F2FF] font-bold mb-3">MY SPECIALITY</div>
                    <h3 className="text-2xl font-bold font-['Poppins'] text-white mb-3">Graphic & Brand Design</h3>
                    <p className="text-gray-400 leading-relaxed">From brand identity systems to social media creatives — visuals that communicate, convert, and leave a lasting impression. Logos, style guides, print materials.</p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {["Logo Design","Brand Guidelines","Print Design","Visual Identity"].map(t => <span key={t} className="text-xs px-3 py-1 bg-[#00F2FF]/8 border border-[#00F2FF]/15 rounded-full text-gray-300">{t}</span>)}
                  </div>
                </div>
              </Fade>

              <Fade className="bento-personal-2">
                <div className="glass-card p-8 h-full min-h-[260px] flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-[#00F2FF]/5 blur-2xl" />
                  <div>
                    <div className="w-14 h-14 rounded-2xl bg-[#00F2FF]/10 border border-[#00F2FF]/20 flex items-center justify-center mb-5">
                      <Share2 className="text-[#00F2FF]" size={26} />
                    </div>
                    <div className="inline-flex items-center gap-1 bg-[#00F2FF]/10 border border-[#00F2FF]/20 px-3 py-1 rounded-full text-xs text-[#00F2FF] font-bold mb-3">MY SPECIALITY</div>
                    <h3 className="text-2xl font-bold font-['Poppins'] text-white mb-3">Social Media Management</h3>
                    <p className="text-gray-400 leading-relaxed">End-to-end social media: strategy, content creation, scheduling, analytics. Turning followers into buyers through consistent, engaging content.</p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {["Content Strategy","Post Creation","Analytics","Community Growth"].map(t => <span key={t} className="text-xs px-3 py-1 bg-[#00F2FF]/8 border border-[#00F2FF]/15 rounded-full text-gray-300">{t}</span>)}
                  </div>
                </div>
              </Fade>

              {/* Agency — smaller cards */}
              <Fade className="bento-agency-1">
                <div className="glass-card p-6 h-full min-h-[200px] flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-[#00F2FF]/10 border border-[#00F2FF]/20 flex items-center justify-center mb-4">
                    <Globe className="text-[#00F2FF]" size={22} />
                  </div>
                  <div className="text-xs font-bold text-gray-500 mb-2 tracking-widest">NEURON TECK</div>
                  <h3 className="text-lg font-bold font-['Poppins'] text-white mb-2">High-Converting Websites</h3>
                  <p className="text-gray-400 text-sm leading-relaxed flex-1">Responsive, SEO-ready websites that turn visitors into clients. HTML, CSS, JS & modern frameworks.</p>
                </div>
              </Fade>

              <Fade className="bento-agency-2">
                <div className="glass-card p-6 h-full min-h-[200px] flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-[#00F2FF]/10 border border-[#00F2FF]/20 flex items-center justify-center mb-4">
                    <Search className="text-[#00F2FF]" size={22} />
                  </div>
                  <div className="text-xs font-bold text-gray-500 mb-2 tracking-widest">NEURON TECK</div>
                  <h3 className="text-lg font-bold font-['Poppins'] text-white mb-2">Result-Driven SEO</h3>
                  <p className="text-gray-400 text-sm leading-relaxed flex-1">Rank higher, get found faster. Technical SEO, on-page optimisation, and link-building that delivers organic growth.</p>
                </div>
              </Fade>

              <Fade className="bento-agency-3">
                <div className="glass-card p-6 h-full min-h-[200px] flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-[#00F2FF]/10 border border-[#00F2FF]/20 flex items-center justify-center mb-4">
                    <TrendingUp className="text-[#00F2FF]" size={22} />
                  </div>
                  <div className="text-xs font-bold text-gray-500 mb-2 tracking-widest">NEURON TECK</div>
                  <h3 className="text-lg font-bold font-['Poppins'] text-white mb-2">Social Media Marketing</h3>
                  <p className="text-gray-400 text-sm leading-relaxed flex-1">Paid and organic campaigns that grow your audience and generate real leads — measurable ROI every month.</p>
                </div>
              </Fade>
            </div>
          </div>
        </section>

        {/* ── PROCESS ── */}
        <section id="process" className="py-28 bg-[#0A1628] relative overflow-hidden">
          <div className="absolute inset-0 grid-lines opacity-40" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#00F2FF]/5 blur-[120px] pointer-events-none" />
          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <Fade>
              <div className="text-center mb-20">
                <span className="text-xs font-bold tracking-[0.3em] text-[#00F2FF] uppercase mb-3 block">How We Work</span>
                <h2 className="text-3xl md:text-5xl font-bold font-['Poppins']">From Idea <span className="cyan-text">to Success</span></h2>
                <p className="text-gray-400 mt-4 max-w-xl mx-auto">A proven 5-stage process designed to deliver results at every step — from the first call to ongoing growth.</p>
              </div>
            </Fade>

            {/* Desktop: horizontal timeline */}
            <div className="hidden md:block">
              {/* Connector line */}
              <div className="relative flex items-start justify-between mb-0">
                {[
                  { num:"01", step:"Consultation",   icon:"💬", desc:"Unlock potential with a free strategy session to understand your goals and vision." },
                  { num:"02", step:"Proposal",       icon:"📋", desc:"Receive a tailored strategy aligned with your vision and budget — no fluff." },
                  { num:"03", step:"Onboarding",     icon:"🚀", desc:"A smooth project kickoff with clear timelines, deliverables, and expectations." },
                  { num:"04", step:"Game Plan",      icon:"🗺️", desc:"Developing a clear roadmap for digital success, step by step." },
                  { num:"05", step:"Ongoing Growth", icon:"📈", desc:"Continuous execution, reporting, and optimisation for lasting results." },
                ].map((s, i, arr) => (
                  <React.Fragment key={i}>
                    <Fade className="flex flex-col items-center text-center" style={{ width: "18%" }}>
                      {/* Number bubble */}
                      <div className="relative mb-6">
                        <div className="w-16 h-16 rounded-full bg-[#0A1628] border-2 border-[#00F2FF] flex items-center justify-center text-2xl shadow-[0_0_24px_rgba(0,242,255,0.35)] z-10 relative">
                          {s.icon}
                        </div>
                        <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#00F2FF] flex items-center justify-center text-[10px] font-black text-[#0A1628]">{s.num}</div>
                      </div>
                      <h4 className="font-bold text-white font-['Poppins'] text-base mb-2 cyan-text">{s.step}</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
                    </Fade>
                    {/* Arrow connector */}
                    {i < arr.length - 1 && (
                      <div className="flex items-center mt-8 shrink-0" style={{ width: "2.5%" }}>
                        <div className="w-full h-[1px] bg-gradient-to-r from-[#00F2FF]/60 to-[#00F2FF]/20" />
                        <svg width="8" height="12" viewBox="0 0 8 12" fill="none" className="shrink-0 -ml-px">
                          <path d="M1 1l6 5-6 5" stroke="#00F2FF" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Mobile: vertical timeline */}
            <div className="md:hidden space-y-0">
              {[
                { num:"01", step:"Consultation",   icon:"💬", desc:"Unlock potential with a free strategy session to understand your goals and vision." },
                { num:"02", step:"Proposal",       icon:"📋", desc:"Receive a tailored strategy aligned with your vision and budget — no fluff." },
                { num:"03", step:"Onboarding",     icon:"🚀", desc:"A smooth project kickoff with clear timelines, deliverables, and expectations." },
                { num:"04", step:"Game Plan",      icon:"🗺️", desc:"Developing a clear roadmap for digital success, step by step." },
                { num:"05", step:"Ongoing Growth", icon:"📈", desc:"Continuous execution, reporting, and optimisation for lasting results." },
              ].map((s, i, arr) => (
                <Fade key={i}>
                  <div className="flex gap-4">
                    {/* Left column: bubble + line */}
                    <div className="flex flex-col items-center">
                      <div className="relative shrink-0">
                        <div className="w-14 h-14 rounded-full bg-[#0A1628] border-2 border-[#00F2FF] flex items-center justify-center text-xl shadow-[0_0_18px_rgba(0,242,255,0.3)]">
                          {s.icon}
                        </div>
                        <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#00F2FF] flex items-center justify-center text-[9px] font-black text-[#0A1628]">{s.num}</div>
                      </div>
                      {i < arr.length - 1 && <div className="w-[1px] flex-1 bg-gradient-to-b from-[#00F2FF]/50 to-[#00F2FF]/10 my-2 min-h-[40px]" />}
                    </div>
                    {/* Right column: content */}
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

        {/* ── RECENT WORK CAROUSEL ── */}
        <section id="work" className="py-28 bg-[#0D1117]">
          <div className="max-w-6xl mx-auto px-6">
            <Fade>
              <div className="text-center mb-16">
                <span className="text-xs font-bold tracking-[0.3em] text-[#00F2FF] uppercase mb-3 block">Recent Work</span>
                <h2 className="text-3xl md:text-5xl font-bold font-['Poppins']">Designs That <span className="cyan-text">Convert</span></h2>
                <p className="text-gray-400 mt-4">Pulled from my Behance — real projects, real results.</p>
              </div>
            </Fade>
          </div>
          {/* Infinite marquee carousel */}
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
                    <h4 className="text-white font-semibold font-['Poppins']">{s.label}</h4>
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

        {/* ── EXPERIENCE TIMELINE ── */}
        <section id="experience" className="exp-bg py-32 overflow-hidden">
          <div className="wave-top">
            <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display:"block", width:"100%", height:80 }}>
              <path d="M0,0 C360,80 1080,80 1440,0 L1440,0 L0,0 Z" fill="#0D1117" />
            </svg>
          </div>
          <div className="exp-orb exp-orb-1" /><div className="exp-orb exp-orb-2" />
          <div className="exp-grid" />
          {[...Array(10)].map((_, i) => (
            <span key={i} className="particle" style={{ left:`${6+i*10}%`, bottom:`${8+(i%4)*22}%`, width:`${2+(i%3)}px`, height:`${2+(i%3)}px`, opacity:0.35, animationDuration:`${7+i}s`, animationDelay:`${i*0.6}s`, ["--drift" as string]:`${(i%2===0?1:-1)*(15+i*5)}px` }} />
          ))}

          <div className="max-w-4xl mx-auto px-6 relative z-10">
            <Fade>
              <div className="text-center mb-16">
                <span className="text-xs font-bold tracking-[0.3em] text-[#00F2FF] uppercase mb-3 block">Career Journey</span>
                <h2 className="text-3xl md:text-5xl font-bold font-['Poppins'] text-white mb-4">Experience</h2>
                <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#00F2FF] to-transparent mx-auto rounded-full" />
              </div>
            </Fade>

            <div className="space-y-10 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-[1px] before:bg-gradient-to-b before:from-transparent before:via-[#00F2FF] before:to-transparent">
              {[
                { title:"Digital Marketing Executive", company:"Voice Bot-AI", date:"Aug 2025 – Feb 2026", location:"United Kingdom 🇬🇧", icon:"🚀", desc:"Led digital marketing, graphic design, SEO, and project management for a UK-based AI company — ensuring campaigns run smoothly and strategies deliver real business growth." },
                { title:"Co Head Graphic Designer", company:"Digital Empowerment Network", date:"Jul 2024 – Sep 2025", location:"Islamabad 🇵🇰", icon:"🎨", desc:"Led visual design operations for a national network, overseeing creative output and design team coordination across multiple campaigns." },
                { title:"Graphic Designer & Social Media Manager", company:"Value Stock and Commodities", date:"Dec 2021 – Apr 2025", location:"Karachi 🇵🇰", icon:"📈", desc:"Created advertising posts for social media and managed brand social media accounts over 3+ years, driving consistent engagement and brand recognition." },
                { title:"Graphic Designer & Social Media Manager", company:"Misbahi Foods", date:"Jan 2020 – Mar 2024", location:"Karachi 🇵🇰", icon:"🍽️", desc:"Long-running role managing brand visuals and social presence across all platforms, building a recognisable food brand identity." },
              ].map((job, idx) => (
                <Fade key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  <div className="timeline-node flex items-center justify-center w-10 h-10 rounded-full bg-[#00F2FF] text-[#0A1628] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_20px_rgba(0,242,255,0.5)] z-10 text-base">
                    {job.icon}
                  </div>
                  <div className="exp-card w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-2 mb-2">
                      <h3 className="font-bold text-lg text-white font-['Poppins']">{job.title}</h3>
                      <span className="text-xs font-bold text-[#00F2FF] bg-[#00F2FF]/10 border border-[#00F2FF]/20 px-3 py-1 rounded-full whitespace-nowrap w-fit">{job.date}</span>
                    </div>
                    <p className="text-[#00F2FF]/70 text-sm font-medium mb-3">{job.company} · {job.location}</p>
                    <p className="text-gray-400 text-sm leading-relaxed">{job.desc}</p>
                  </div>
                </Fade>
              ))}
            </div>
          </div>

          <div className="wave-bottom">
            <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display:"block", width:"100%", height:80 }}>
              <path d="M0,80 C360,0 1080,0 1440,80 L1440,80 L0,80 Z" fill="#0D1117" />
            </svg>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-28 bg-[#0D1117] relative overflow-hidden">
          <div className="absolute inset-0 hex-bg opacity-50" />
          <div className="hero-orb hero-orb-1 opacity-40" /><div className="hero-orb hero-orb-2 opacity-30" />
          <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <Fade>
              <span className="text-xs font-bold tracking-[0.3em] text-[#00F2FF] uppercase mb-4 block">Ready to Grow?</span>
              <h2 className="text-4xl md:text-6xl font-bold font-['Poppins'] mb-6">
                Let's Build Something <span className="cyan-text">Remarkable</span>
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
                Book a free, no-obligation strategy call. We'll map out exactly how to grow your brand and business online.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <a href="mailto:muhammadsaeedjangda@gmail.com"
                  className="px-10 py-4 bg-[#00F2FF] text-[#0A1628] font-bold rounded-full hover:bg-white transition-all glow-btn text-lg flex items-center gap-2">
                  Email Me Directly <ArrowRight size={20} />
                </a>
                <a href="https://wa.me/923132858481" target="_blank" rel="noopener noreferrer"
                  className="px-10 py-4 border-2 border-[#00F2FF]/40 text-white font-bold rounded-full hover:border-[#00F2FF] hover:bg-[#00F2FF]/8 transition-all text-lg">
                  WhatsApp Me
                </a>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                <CheckCircle2 size={16} className="text-[#00F2FF]" />
                <span>Open to remote opportunities worldwide — UK, US, Pakistan & beyond</span>
              </div>
            </Fade>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="bg-[#060e1c] pt-16 pb-8 border-t border-[#00F2FF]/10">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 mb-12">
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold text-white font-['Poppins'] mb-1">
                  <span className="cyan-text">Saeed</span> × <span className="cyan-text">Neuron Teck</span>
                </h3>
                <p className="text-gray-500 text-sm">We Help Businesses Turn Clicks Into Customers</p>
              </div>
              <div className="flex items-center gap-3">
                {[
                  { href:"https://www.linkedin.com/in/muhammad-saeed-jangda/", icon:<Linkedin size={18}/>, label:"LinkedIn" },
                  { href:"https://www.behance.net/muhammadsaeedjangda", icon:<svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M6 15V9h4a2 2 0 0 1 0 4H6"/><path d="M10 13a2 2 0 0 1 0 4H6v-4"/><path d="M14 11h4"/><path d="M14 15h4v-2h-4"/><path d="M14 11v6"/><path d="M18 11v6"/></svg>, label:"Behance" },
                  { href:"https://www.facebook.com/neuronteck", icon:<Facebook size={18}/>, label:"Facebook" },
                  { href:"mailto:muhammadsaeedjangda@gmail.com", icon:<Mail size={18}/>, label:"Email" },
                ].map(s => (
                  <a key={s.label} href={s.href} target={s.href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer" aria-label={s.label}
                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#00F2FF] hover:text-[#0A1628] hover:border-[#00F2FF] transition-all">
                    {s.icon}
                  </a>
                ))}
              </div>
              <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/8">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-xs font-bold tracking-widest text-green-400">#OPENTOWORK</span>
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
