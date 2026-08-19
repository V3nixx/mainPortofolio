'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';

export default function Home() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [activeTab, setActiveTab] = useState<'work' | 'info'>('work');
  const [copied, setCopied] = useState(false);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  // State untuk Loading Screen saat relog / pindah tab
  const [isLoading, setIsLoading] = useState(true);

  // Efek loading saat pertama kali website dimuat (relog/refresh)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000); // Diperpanjang sedikit agar transisi loading terasa lebih lembut & "slow"
    return () => clearTimeout(timer);
  }, []);

  // Memastikan setiap kali tab atau project yang dipilih berubah, window otomatis scroll ke atas secara smooth
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [activeTab, selectedProject]);

  // Fungsi untuk menangani perpindahan tab dengan efek loading + scroll ke atas yang sangat halus
  const handleTabChange = (tab: 'work' | 'info') => {
    if (tab === activeTab) return;

    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });

    setIsLoading(true);
    setActiveTab(tab);

    setTimeout(() => {
      setIsLoading(false);
    }, 700); // Durasi loading diperpanjang agar tempo perpindahan bernuansa "slow & smooth ala wang"
  };

  const email = "tegar@example.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const projectsData = [
    {
      id: "venime",
      title: "Venime — Anime List & Catalog Web App",
      subtitle: "Next.js, Tailwind CSS • 2026",
      image: "/images/Venime.png",
      liveUrl: "https://venime-theta.vercel.app/",
      role: "Lead Developer & UI Designer",
      overview: "Venime is an elegant anime catalog and database web application inspired by popular anime listing platforms. It delivers a fast, clean dark-mode interface for exploring trending anime titles and information.",
      problem: "Many anime directory sites suffer from cluttered layouts, heavy ad placements, slow loading times, and poor responsiveness on mobile screens.",
      solution: "Built a responsive, high-performance web catalog using Next.js and Tailwind CSS with smooth interactions, clean typography, and a modern dark-mode aesthetic for browsing anime lists seamlessly.",
      features: [
        { name: "Curated Anime Catalog", description: "Organized grid layout displaying trending and popular anime posters with clean hover effects." },
        { name: "Responsive Catalog UI", description: "Mobile-first design ensuring smooth navigation and viewing across devices." },
        { name: "Instant Title Search", description: "Quick filtering and search features to find specific anime entries instantly." },
        { name: "Dark-Mode Aesthetics", description: "Sleek and immersive dark color palette tailored for media enthusiasts." }
      ],
      techStack: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Vercel"]
    },
    {
      id: "terminal",
      title: "Interactive Terminal Portfolio",
      subtitle: "JavaScript, HTML/CSS • 2025",
      image: "/images/Weporto.png",
      liveUrl: "https://v3nixx.github.io/portofolio/",
      role: "Fullstack Developer",
      overview: "An interactive command-line interface (CLI) web portfolio styled like a secure Linux terminal system. It replaces a traditional graphical portfolio with a functional, nostalgic developer experience.",
      problem: "Standard web portfolios often look uniform and fail to highlight a developer's raw technical personality, command-line skills, or creativity.",
      solution: "Developed a custom JavaScript command parser engine that simulates terminal input and output, featuring interactive commands, text responses, and authentic retro system prompts.",
      features: [
        { name: "CLI Command Interpreter", description: "Parses user inputs and commands like help, about, projects, and contact." },
        { name: "Authentic Terminal UI", description: "Retro font choices, dark color scheme, and blinking cursor animation." },
        { name: "Interactive Navigation", description: "Allows visitors to explore portfolio data purely through terminal typing." },
        { name: "Responsive Layout", description: "Adapted to fit and function cleanly across various screen sizes." }
      ],
      techStack: ["JavaScript (ES6+)", "HTML5", "CSS3", "GitHub Pages"]
    }
  ];

  return (
    <AnimatePresence mode="wait">
      {selectedProject ? (
        // HALAMAN DETAIL PROJECT DENGAN TRANSISI SANGAT HALUS & LAMBAT (EASE PREMIUM)
        <motion.main
          key="project-detail"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="min-h-screen bg-[#050505] text-neutral-100 font-sans selection:bg-neutral-200 selection:text-black pb-32 relative overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-neutral-500/[0.04] blur-[150px] rounded-full pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(#1f1f1f_1px,transparent_1px)] [background-size:32px_32px] opacity-25 pointer-events-none" />

          <div className="max-w-7xl mx-auto px-6 pt-12 relative z-10">
            <button
              onClick={() => {
                window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
                setSelectedProject(null);
              }}
              className="group flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-white transition-all bg-neutral-900/90 hover:bg-neutral-800 border border-neutral-800 px-5 py-2.5 rounded-full shadow-lg backdrop-blur-md active:scale-95"
            >
              <svg className="w-4 h-4 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Work
            </button>
          </div>

          <div className="max-w-5xl mx-auto px-6 pt-16 pb-12 text-center relative z-10">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-7xl font-bold tracking-tight mb-6 text-white leading-[1.1]"
            >
              {selectedProject.title}
            </motion.h1>
            <p className="text-neutral-400 text-xs font-mono bg-neutral-900/80 inline-block px-4 py-1.5 rounded-full border border-neutral-800">{selectedProject.subtitle}</p>
          </div>

          <div className="max-w-6xl mx-auto px-6 mb-24 relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="aspect-[21/9] w-full bg-neutral-950 rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl relative group"
            >
              <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-3xl pointer-events-none" />
            </motion.div>
          </div>

          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-16 relative z-10">
            <div className="md:col-span-3 space-y-16">
              <section className="p-8 rounded-3xl bg-neutral-900/30 border border-neutral-800/80 backdrop-blur-md">
                <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-neutral-300" />
                  My Role
                </h3>
                <p className="text-white font-semibold text-2xl tracking-tight">{selectedProject.role}</p>
              </section>

              <section className="space-y-4">
                <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-400">Overview</h3>
                <p className="text-neutral-300 leading-relaxed text-lg">{selectedProject.overview}</p>
              </section>

              <section className="space-y-4">
                <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-400">The Problem</h3>
                <p className="text-neutral-300 leading-relaxed text-lg">{selectedProject.problem}</p>
              </section>

              <section className="space-y-4">
                <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-400">Solution & Execution</h3>
                <p className="text-neutral-300 leading-relaxed text-lg">{selectedProject.solution}</p>
              </section>

              <section>
                <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-8">Inside the Project</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {selectedProject.features?.map((feature: any, i: number) => (
                    <div key={i} className="p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800/80 hover:border-neutral-700 transition-colors">
                      <h4 className="text-white font-medium text-base mb-2">{feature.name}</h4>
                      <p className="text-neutral-400 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-4">Tech Stack</h3>
                <div className="flex flex-wrap gap-2.5">
                  {selectedProject.techStack?.map((tech: string, i: number) => (
                    <span key={i} className="text-xs font-mono px-4 py-2 rounded-full bg-neutral-900 text-neutral-300 border border-neutral-800">
                      {tech}
                    </span>
                  ))}
                </div>
              </section>

              <div className="pt-6">
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black text-sm font-semibold hover:bg-neutral-200 transition-all active:scale-95 shadow-xl shadow-white/5"
                >
                  Visit Live Project
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </motion.main>
      ) : (
        // HALAMAN UTAMA (HOME)
        <motion.main
          key="main-home"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="min-h-screen bg-[#050505] text-neutral-100 selection:bg-neutral-200 selection:text-black overflow-x-hidden font-sans relative flex flex-col justify-between"
        >

          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f0a_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f0a_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

          {/* Floating Top Navbar & Tabs */}
          <motion.nav
            variants={{
              visible: { y: 0, opacity: 1 },
              hidden: { y: -100, opacity: 0 }
            }}
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-6 left-0 right-0 z-40 flex items-center justify-between max-w-7xl mx-auto px-6"
          >
            <div className="flex flex-col bg-neutral-900/80 backdrop-blur-xl px-4 py-2 rounded-2xl border border-neutral-800 shadow-lg">
              <span className="font-semibold tracking-tight text-white text-sm">Abdul Tegar</span>
              <span className="text-[10px] text-neutral-400 font-mono">Fullstack Developer</span>
            </div>

            <div className="flex items-center bg-[#121212]/90 backdrop-blur-xl p-1.5 rounded-full border border-neutral-800 shadow-2xl">
              <button
                onClick={() => handleTabChange('work')}
                className={`px-6 py-2 text-xs font-medium rounded-full transition-all duration-500 ${activeTab === 'work'
                  ? 'bg-gradient-to-r from-neutral-800 to-neutral-700 text-white shadow-md'
                  : 'text-neutral-400 hover:text-white'
                  }`}
              >
                Work
              </button>
              <button
                onClick={() => handleTabChange('info')}
                className={`px-6 py-2 text-xs font-medium rounded-full transition-all duration-500 ${activeTab === 'info'
                  ? 'bg-gradient-to-r from-neutral-800 to-neutral-700 text-white shadow-md'
                  : 'text-neutral-400 hover:text-white'
                  }`}
              >
                Info
              </button>
            </div>

            <div className="hidden sm:flex items-center gap-4 bg-neutral-900/80 backdrop-blur-xl px-4 py-2.5 rounded-2xl border border-neutral-800 text-xs font-mono shadow-lg">
              <a href="https://github.com/V3nixx" target="_blank" rel="noreferrer" className="text-neutral-300 hover:text-white transition-colors">
                GitHub ↗
              </a>
            </div>
          </motion.nav>

          {/* LOADING SCREEN DENGAN TRANSISI "SLOW & SMOOTH" ALA WANG */}
          <AnimatePresence>
            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="fixed inset-0 z-30 bg-[#050505] flex flex-col items-center justify-center backdrop-blur-md"
              >
                <div className="flex items-center gap-2 mb-4">
                  <motion.span
                    animate={{ scale: [1, 1.4, 1], opacity: [0.3, 1, 0.3] }}
                    transition={{ repeat: Infinity, duration: 1.6, times: [0, 0.5, 1], delay: 0 }}
                    className="w-2 h-2 rounded-full bg-white"
                  />
                  <motion.span
                    animate={{ scale: [1, 1.4, 1], opacity: [0.3, 1, 0.3] }}
                    transition={{ repeat: Infinity, duration: 1.6, times: [0, 0.5, 1], delay: 0.3 }}
                    className="w-2 h-2 rounded-full bg-white"
                  />
                  <motion.span
                    animate={{ scale: [1, 1.4, 1], opacity: [0.3, 1, 0.3] }}
                    transition={{ repeat: Infinity, duration: 1.6, times: [0, 0.5, 1], delay: 0.6 }}
                    className="w-2 h-2 rounded-full bg-white"
                  />
                </div>
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-neutral-400 text-xs tracking-widest font-mono uppercase"
                >
                  Loading Experience...
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            {activeTab === 'work' && (
              <section className="relative pt-32 px-4 md:px-12 max-w-7xl mx-auto z-10">
                <div className="relative w-full bg-[#0a0a0a] rounded-t-[2.5rem] border border-neutral-800 shadow-2xl overflow-hidden pt-6 pb-28">

                  <div className="px-6 flex items-center justify-between mb-8">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500/80" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                      <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    </div>
                    <span className="text-[11px] font-mono text-neutral-500">zsh — tegar@portfolio</span>
                    <div className="w-12" />
                  </div>

                  <div className="max-w-4xl mx-auto px-6 text-center pt-8">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-800/60 border border-neutral-700 text-xs text-neutral-300 font-mono mb-6">
                      <span className="w-2 h-2 rounded-full bg-neutral-400 animate-pulse" />
                      Portfolio • Ready for Production
                    </div>

                    <h1 className="text-4xl md:text-7xl font-semibold tracking-tight mb-6 leading-[1.05] text-white">
                      I craft products, interactions <span className="font-serif italic font-normal text-neutral-500">& stories.</span>
                    </h1>

                    <p className="text-sm md:text-lg text-neutral-400 max-w-xl mx-auto leading-relaxed">
                      18-year-old developer based in Indonesia. Building immersive web apps and creative streaming experiences.
                    </p>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent pointer-events-none" />
                </div>
              </section>
            )}

            <div className={`max-w-7xl mx-auto px-6 ${activeTab === 'work' ? 'pt-12' : 'pt-36'} pb-32 relative z-10`}>
              <AnimatePresence mode="wait">
                {activeTab === 'work' ? (
                  <motion.div
                    key="work"
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -25 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <section className="mb-28">
                      <h2 className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-10 flex items-center gap-3">
                        <span>TOP 3 HIGHLIGHTS</span>
                        <div className="h-[1px] bg-neutral-800 flex-grow" />
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                        <motion.div
                          whileHover={{ y: -6 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          onClick={() => {
                            window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
                            setSelectedProject(projectsData[0]);
                          }}
                          className="group relative rounded-3xl p-6 bg-neutral-900/30 border border-neutral-800/85 hover:border-neutral-600 transition-all duration-500 cursor-pointer shadow-xl flex flex-col justify-between"
                        >
                          <div>
                            <div className="aspect-video w-full bg-neutral-950 rounded-2xl mb-6 overflow-hidden border border-neutral-800 relative">
                              <img
                                src={projectsData[0].image}
                                alt={projectsData[0].title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                              <div className="absolute bottom-3 left-3 text-[11px] font-mono px-3 py-1 bg-black/70 backdrop-blur-md rounded-full border border-white/10 text-neutral-300">
                                Case Study →
                              </div>
                            </div>
                            <h3 className="text-lg font-medium text-white group-hover:text-neutral-200 transition-colors flex items-center justify-between mb-2">
                              {projectsData[0].title.split('—')[0]}
                              <span className="text-neutral-500 group-hover:translate-x-1 transition-transform">→</span>
                            </h3>
                            <p className="text-neutral-400 text-xs leading-relaxed line-clamp-2">
                              {projectsData[0].overview}
                            </p>
                          </div>
                          <div className="flex gap-2 mt-6">
                            <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-neutral-900 text-neutral-400 border border-neutral-800">Next.js</span>
                            <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-neutral-900 text-neutral-400 border border-neutral-800">Tailwind</span>
                          </div>
                        </motion.div>

                        <motion.div
                          whileHover={{ y: -6 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          onClick={() => {
                            window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
                            setSelectedProject(projectsData[1]);
                          }}
                          className="group relative rounded-3xl p-6 bg-neutral-900/30 border border-neutral-800/85 hover:border-neutral-600 transition-all duration-500 cursor-pointer shadow-xl flex flex-col justify-between"
                        >
                          <div>
                            <div className="aspect-video w-full bg-neutral-950 rounded-2xl mb-6 overflow-hidden border border-neutral-800 relative">
                              <img
                                src={projectsData[1].image}
                                alt={projectsData[1].title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                              <div className="absolute bottom-3 left-3 text-[11px] font-mono px-3 py-1 bg-black/70 backdrop-blur-md rounded-full border border-white/10 text-neutral-300">
                                Case Study →
                              </div>
                            </div>
                            <h3 className="text-lg font-medium text-white group-hover:text-neutral-200 transition-colors flex items-center justify-between mb-2">
                              {projectsData[1].title}
                              <span className="text-neutral-500 group-hover:translate-x-1 transition-transform">→</span>
                            </h3>
                            <p className="text-neutral-400 text-xs leading-relaxed line-clamp-2">
                              {projectsData[1].overview}
                            </p>
                          </div>
                          <div className="flex gap-2 mt-6">
                            <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-neutral-900 text-neutral-400 border border-neutral-800">JavaScript</span>
                            <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-neutral-900 text-neutral-400 border border-neutral-800">CLI UI</span>
                          </div>
                        </motion.div>

                        <div className="relative rounded-3xl p-6 bg-neutral-950/40 border border-neutral-800/40 border-dashed flex flex-col items-center justify-center text-center min-h-[320px]">
                          <div className="w-12 h-12 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center mb-4 text-neutral-500 font-mono">
                            03
                          </div>
                          <h3 className="text-base font-medium text-neutral-400 mb-1">Coming Soon</h3>
                          <p className="text-xs text-neutral-600 max-w-[200px]">
                            New exciting fullstack project is currently under development. Stay tuned!
                          </p>
                        </div>

                      </div>
                    </section>

                    <section>
                      <h2 className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-8 flex items-center gap-3">
                        <span>MORE PROJECTS</span>
                        <div className="h-[1px] bg-neutral-800 flex-grow" />
                      </h2>
                      <div className="space-y-4">
                        <div className="p-6 rounded-2xl bg-neutral-950/40 border border-neutral-900 flex items-center justify-between text-neutral-500">
                          <div className="flex items-center gap-4">
                            <span className="text-xs font-mono text-neutral-600">04</span>
                            <span className="text-sm font-medium text-neutral-400">Next Project In Pipeline</span>
                          </div>
                          <span className="text-xs font-mono px-3 py-1 rounded-full bg-neutral-900/50 border border-neutral-800/50 text-neutral-600">Coming Soon</span>
                        </div>
                      </div>
                    </section>

                  </motion.div>
                ) : (
                  <motion.div
                    key="info"
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -25 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <header className="mb-16">
                      <span className="text-[11px] font-mono tracking-widest text-neutral-400 uppercase mb-3 block">About Me</span>
                      <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-8 leading-[1.1] text-white">
                        I'm an 18-year-old developer passionate about crafting clean <span className="font-serif italic font-normal text-neutral-400">digital experiences.</span>
                      </h1>
                    </header>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-sm text-neutral-400 leading-relaxed mb-20">
                      <div className="space-y-6 bg-neutral-950/40 p-8 rounded-3xl border border-neutral-900 shadow-xl backdrop-blur-md">
                        <h3 className="text-white font-medium text-lg flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-neutral-400" />
                          Background & Academic Journey
                        </h3>
                        <p>
                          I am currently pursuing higher education as an 18-year-old student in the <strong>Software Engineering Technology (TRPL)</strong> program at <strong>Universitas Negeri Gorontalo (UNG)</strong>. Here, I am deepening my understanding of modern software architecture, large-scale system development, and current industry programming standards.
                        </p>
                        <p>
                          Before entering university, I built a strong technical foundation by studying at <strong>SMKN 1 Luwuk</strong> in the <strong>Computer and Network Engineering (TKJ)</strong> major. That experience gave me a solid grasp of computer networking, hardware troubleshooting, and system security, which has been highly valuable in supporting my software development career.
                        </p>
                      </div>
                      <div className="space-y-6 bg-neutral-950/40 p-8 rounded-3xl border border-neutral-900 shadow-xl backdrop-blur-md">
                        <h3 className="text-white font-medium text-lg flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-neutral-500" />
                          Passion & Future Aspirations
                        </h3>
                        <p>
                          My journey in technology is driven by a strong curiosity about how digital systems and games work behind the scenes. What started as a hobby of playing games grew into a deep interest in programming, code architecture, and solving complex problems through debugging.
                        </p>
                        <p>
                          Going forward, my main focus is to keep sharpening my technical skills, expand my fullstack project portfolio, and realize my long-term goal of contributing professionally in the global technology industry as a capable creator and <strong>Game Developer</strong>.
                        </p>
                      </div>
                    </div>

                    <div className="mb-20 relative">
                      <h3 className="text-white font-medium text-base mb-12 flex items-center gap-3">
                        <span>Journey & Timeline</span>
                        <div className="h-[1px] bg-neutral-800 flex-grow" />
                      </h3>

                      <div className="relative pl-12 md:pl-16 space-y-16">
                        <div className="absolute left-4 md:left-6 top-3 bottom-3 w-8 pointer-events-none overflow-visible">
                          <svg className="w-full h-full" viewBox="0 0 30 700" fill="none" preserveAspectRatio="none">
                            <path
                              d="M 15 0 C 35 100, -5 200, 15 350 C 35 500, -5 600, 15 700"
                              stroke="rgba(255, 255, 255, 0.2)"
                              strokeWidth="2"
                              strokeDasharray="4 4"
                            />
                          </svg>
                        </div>

                        <div className="relative group">
                          <div className="absolute -left-[35px] md:-left-[43px] top-1.5 w-4 h-4 rounded-full bg-white border-4 border-[#050505] shadow-[0_0_15px_rgba(255,255,255,0.4)] flex items-center justify-center text-[10px]" />
                          <div className="p-6 rounded-3xl bg-neutral-950/60 border border-neutral-900 backdrop-blur-md shadow-xl">
                            <div className="flex items-center gap-3 mb-2">
                              <span className="text-xs font-mono text-neutral-200 px-3 py-1 rounded-full bg-neutral-800 border border-neutral-700">Present (2026)</span>
                            </div>
                            <h4 className="text-white font-medium text-lg mt-1">Software Engineering Technology Student</h4>
                            <p className="text-xs font-mono text-neutral-500 mb-3">Universitas Negeri Gorontalo (UNG)</p>
                            <p className="text-sm text-neutral-400 leading-relaxed">
                              Actively studying in the TRPL program, deepening my understanding of software engineering, system logic, and modern web development.
                            </p>
                          </div>
                        </div>

                        <div className="relative group">
                          <div className="absolute -left-[35px] md:-left-[43px] top-1.5 w-4 h-4 rounded-full bg-neutral-500 border-4 border-[#050505] flex items-center justify-center text-[10px]" />
                          <div className="p-6 rounded-3xl bg-neutral-950/60 border border-neutral-900 backdrop-blur-md shadow-xl">
                            <div className="flex items-center gap-3 mb-2">
                              <span className="text-xs font-mono text-neutral-300 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800">Alumni</span>
                            </div>
                            <h4 className="text-white font-medium text-lg mt-1">Computer & Network Engineering (TKJ)</h4>
                            <p className="text-xs font-mono text-neutral-500 mb-3">SMKN 1 Luwuk</p>
                            <p className="text-sm text-neutral-400 leading-relaxed">
                              Completed vocational education with a focus on computer networking, hardware, and basic system troubleshooting.
                            </p>
                          </div>
                        </div>

                        <div className="relative group">
                          <div className="absolute -left-[35px] md:-left-[43px] top-1.5 w-4 h-4 rounded-full bg-neutral-700 border-4 border-[#050505] flex items-center justify-center text-[10px]" />
                          <div className="p-6 rounded-3xl bg-neutral-950/60 border border-neutral-900 backdrop-blur-md space-y-4 shadow-xl">
                            <div className="flex items-center gap-3">
                              <span className="text-xs font-mono text-neutral-300 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800">Origin Story</span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                              <div className="p-4 rounded-2xl bg-neutral-900/50 border border-neutral-800/60">
                                <h5 className="text-white font-medium text-sm mb-1">Starting from a Hobby</h5>
                                <p className="text-xs text-neutral-400 leading-relaxed">It began with a habit of playing games, which eventually turned into curiosity about how games and digital systems work behind the scenes.</p>
                              </div>
                              <div className="p-4 rounded-2xl bg-neutral-900/50 border border-neutral-800/60">
                                <h5 className="text-white font-medium text-sm mb-1">Learning to Code</h5>
                                <p className="text-xs text-neutral-400 leading-relaxed">From that curiosity, I seriously began learning programming from scratch—starting with web fundamentals, JavaScript, and Python—to build a strong logical foundation.</p>
                              </div>
                              <div className="p-4 rounded-2xl bg-neutral-900/50 border border-neutral-800/60">
                                <h5 className="text-white font-medium text-sm mb-1">Process & Challenges</h5>
                                <p className="text-xs text-neutral-400 leading-relaxed">Dealing with countless errors and bugs while coding has become a daily routine. Through debugging, my analytical and problem-solving skills continue to improve.</p>
                              </div>
                              <div className="p-4 rounded-2xl bg-neutral-900/50 border border-neutral-800/60">
                                <h5 className="text-white font-medium text-sm mb-1">Main Goals</h5>
                                <p className="text-xs text-neutral-400 leading-relaxed">My current focus is clear: keep improving my technical skills and system development abilities to achieve my ultimate goal of becoming a skilled Game Developer.</p>
                              </div>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>

                    <div className="mb-20">
                      <h3 className="text-white font-medium text-base mb-8 flex items-center gap-3">
                        <span>Tech Stack & Tools</span>
                        <div className="h-[1px] bg-neutral-800 flex-grow" />
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        <div className="p-6 rounded-3xl bg-neutral-950/60 border border-neutral-900 shadow-lg">
                          <h4 className="text-neutral-300 font-medium text-xs uppercase tracking-wider mb-4 font-mono">Frontend & Web</h4>
                          <div className="flex flex-wrap gap-2">
                            {["JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "HTML/CSS"].map((tech, i) => (
                              <span key={i} className="text-xs font-mono px-3 py-1.5 rounded-full bg-neutral-900 text-neutral-300 border border-neutral-800">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="p-6 rounded-3xl bg-neutral-950/60 border border-neutral-900 shadow-lg">
                          <h4 className="text-neutral-300 font-medium text-xs uppercase tracking-wider mb-4 font-mono">Backend & Tools</h4>
                          <div className="flex flex-wrap gap-2">
                            {["Python", "Flask", "Git & GitHub", "Vercel", "VS Code", "Linux Basics"].map((tech, i) => (
                              <span key={i} className="text-xs font-mono px-3 py-1.5 rounded-full bg-neutral-900 text-neutral-300 border border-neutral-800">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="p-6 rounded-3xl bg-neutral-950/60 border border-neutral-900 shadow-lg">
                          <h4 className="text-neutral-300 font-medium text-xs uppercase tracking-wider mb-4 font-mono">Multimedia & Editing</h4>
                          <div className="flex flex-wrap gap-2">
                            {["CapCut", "Alight Motion", "Picsart", "ibis Paint X"].map((tech, i) => (
                              <span key={i} className="text-xs font-mono px-3 py-1.5 rounded-full bg-neutral-900 text-neutral-300 border border-neutral-800">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* SOCIAL LINKS SECTION */}
                    <div className="mb-20">
                      <h3 className="text-white font-medium text-base mb-8 flex items-center gap-3">
                        <span>Connect</span>
                        <div className="h-[1px] bg-neutral-800 flex-grow" />
                      </h3>
                      <div className="grid grid-cols-1 gap-3 max-w-[340px] mx-auto sm:max-w-4xl sm:grid-cols-3 sm:gap-5">
                        <a href="https://github.com/V3nixx" target="_blank" rel="noreferrer" className="group flex items-center justify-center gap-3 p-4 rounded-xl bg-neutral-950 border border-neutral-800 hover:border-neutral-600 transition-all duration-300 hover:-translate-y-0.5 sm:p-5">
                          <svg className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                          </svg>
                          <span className="text-xs font-mono text-neutral-300 group-hover:text-white transition-colors sm:text-sm">GitHub</span>
                        </a>
                        <a href="https://www.instagram.com/tegarjo_/" target="_blank" rel="noreferrer" className="group flex items-center justify-center gap-3 p-4 rounded-xl bg-neutral-950 border border-neutral-800 hover:border-neutral-600 transition-all duration-300 hover:-translate-y-0.5 sm:p-5">
                          <svg className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2.163c3.204 0 3.584.011 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.011 3.584-.07 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.011-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.011-3.584.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.015-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 100-8 4 4 0 000 8zm4.965-10.322a1.44 1.44 0 112.881 0 1.44 1.44 0 01-2.881 0z" />
                          </svg>
                          <span className="text-xs font-mono text-neutral-300 group-hover:text-white transition-colors sm:text-sm">Instagram</span>
                        </a>
                        <a href="https://www.linkedin.com/in/abdul-tegar-588429377/" target="_blank" rel="noreferrer" className="group flex items-center justify-center gap-3 p-4 rounded-xl bg-neutral-950 border border-neutral-800 hover:border-neutral-600 transition-all duration-300 hover:-translate-y-0.5 sm:p-5">
                          <svg className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.731-2.004 1.438-.103.249-.129.597-.129.946v5.421h-3.554s.05-8.795 0-9.733h3.554v1.378c-.009.015-.022.029-.033.042h.033v-.042c.43-.664 1.199-1.61 2.922-1.61 2.135 0 3.735 1.39 3.735 4.38v5.585zM5.337 8.855c-1.144 0-1.915-.758-1.915-1.708 0-.951.771-1.71 1.96-1.71 1.188 0 1.915.759 1.937 1.71 0 .95-.749 1.708-1.982 1.708zm1.581 11.597H3.715V9.019h3.203v11.433zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                          </svg>
                          <span className="text-xs font-mono text-neutral-300 group-hover:text-white transition-colors sm:text-sm">LinkedIn</span>
                        </a>
                      </div>
                    </div>

                    {/* CONTACT METHODS SECTION */}
                    <div className="mb-20">
                      <h3 className="text-white font-medium text-base mb-8 flex items-center gap-3">
                        <span>Get In Touch</span>
                        <div className="h-[1px] bg-neutral-800 flex-grow" />
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-6 rounded-lg bg-neutral-950 border border-neutral-800 hover:border-neutral-600 transition-all">
                          <div className="flex items-start gap-3 mb-4">
                            <svg className="w-5 h-5 text-neutral-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            <div>
                              <h4 className="text-white font-medium text-sm">Email</h4>
                              <p className="text-xs text-neutral-400">vnixdev@gmail.com</p>
                            </div>
                          </div>
                          <button
                            onClick={handleCopyEmail}
                            className="w-full px-3 py-2 rounded-md bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-mono text-neutral-300 hover:text-white transition-all active:scale-95"
                          >
                            {copied ? "Copied ✓" : "Copy"}
                          </button>
                        </div>
                        <div className="p-6 rounded-lg bg-neutral-950 border border-neutral-800 hover:border-neutral-600 transition-all">
                          <div className="flex items-start gap-3 mb-4">
                            <svg className="w-5 h-5 text-neutral-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-5.031 1.378c-2.87 1.693-4.773 5.17-4.773 9.172 0 5.144 4.165 9.339 9.303 9.339.842 0 1.659-.063 2.476-.19l.817.508c.545.317 1.278.316 1.846.079l2.041-1.226c.333-.2.73-.226 1.1-.066.46.189.879.508 1.216.879.168.188.414.643.463 1.268.052.625-.79 1.956-1.212 2.368-.263.263-.547.451-.95.511-.556.075-1.102-.154-1.495-.471-.394.317-.939.546-1.495.471-.403-.06-.687-.248-.95-.511-.422-.412-1.264-1.743-1.212-2.368.049-.625.295-1.08.463-1.268.337-.371.756-.69 1.216-.879.37-.16.767-.134 1.1.066l2.041 1.226c.568.237 1.301.238 1.846-.079l.817-.508c.817.127 1.634.19 2.476.19 5.138 0 9.303-4.195 9.303-9.339 0-4.002-1.903-7.479-4.773-9.172a9.868 9.868 0 00-5.031-1.378z" />
                            </svg>
                            <div>
                              <h4 className="text-white font-medium text-sm">WhatsApp</h4>
                              <p className="text-xs text-neutral-400">Direct message</p>
                            </div>
                          </div>
                          <a
                            href="https://wa.me/087735475991"
                            target="_blank"
                            rel="noreferrer"
                            className="w-full px-3 py-2 rounded-md bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-mono text-neutral-300 hover:text-white transition-all block text-center active:scale-95"
                          >
                            Chat
                          </a>
                        </div>
                      </div>
                    </div>


                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* FOOTER */}
          <footer className="max-w-7xl mx-auto px-6 w-full pt-16 pb-16 mt-auto relative z-10 text-neutral-400 font-sans border-t border-neutral-900/80">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-500">
              <p>© {new Date().getFullYear()} Abdul Tegar. All Rights Reserved.</p>
              <div className="flex items-center gap-6">
                <a href="https://github.com/V3nixx" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub ↗</a>
                <button onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })} className="hover:text-white transition-colors">
                  Back to top ↑
                </button>
              </div>
            </div>
          </footer>
        </motion.main>
      )}
    </AnimatePresence>
  );
}