import * as React from 'react'
import { useState, useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { ExternalLink, Mail, Sun, Moon, Computer } from 'lucide-react'
import './index.css'

// --- 1. APP ENTRY POINT ---
export default function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      return saved ? saved === 'dark' : true; // Default to dark mode
    }
    return true;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen transition-colors duration-500 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white selection:bg-blue-500/30 font-sans scroll-smooth">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-zinc-100 dark:border-zinc-900 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="group flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-black font-black text-lg transition-transform group-hover:scale-110">
              JK
            </div>
            <div className="hidden xs:block px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-500 text-[10px] font-bold uppercase tracking-widest">
              Available
            </div>
          </a>
          
          <button 
            onClick={() => setIsDark(!isDark)}
            className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:scale-105 transition-all cursor-pointer shadow-sm"
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} className="text-blue-600" />}
          </button>
        </div>
      </nav>

      {/* Main Content Layout */}
      <main className="max-w-4xl mx-auto px-6 flex flex-col items-center">
        <HomeHero />
        <ProjectsSection />
      </main>

      {/* Static Footer */}
      <footer className="py-10 text-center text-zinc-500 text-xs border-t border-zinc-100 dark:border-zinc-900 mt-20 w-full">
        <p>© 2026 Jericho L. Kamantigue • Built with React & Tailwind</p>
      </footer>
    </div>
  );
}

// --- 2. HOME HERO SECTION ---
function HomeHero() {
  const email = "jericho.kamantigue@gmail.com";
  
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/Jericho_Kamantigue_CV.pdf';
    link.setAttribute('download', 'Jericho_Kamantigue_CV.pdf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="py-20 md:py-28 flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <section className="space-y-8 flex flex-col items-center">
        <h1 className="text-6xl font-black tracking-tighter leading-none md:text-8xl">
          Full-Stack <br /> <span className="text-zinc-400 dark:text-zinc-500">Developer.</span>
        </h1>
        <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
          I am <span className="text-zinc-900 dark:text-white font-semibold">Jericho Kamantigue</span>, a Computer Science graduate specialized in building database-driven applications, automation portals, and scalable back-end systems.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <a 
            href={`mailto:${email}?subject=Collaboration Inquiry`}
            className="bg-zinc-900 dark:bg-white text-white dark:text-black px-8 py-3.5 rounded-full font-bold text-sm hover:bg-blue-600 dark:hover:bg-blue-500 dark:hover:text-white transition-all flex items-center gap-2 shadow-lg active:scale-95 inline-flex"
          >
            <Mail size={16} /> Contact Me
          </a>

          <button 
            onClick={handleDownload}
            className="border border-zinc-200 dark:border-zinc-800 px-8 py-3.5 rounded-full font-bold text-sm hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all cursor-pointer active:scale-95"
          >
            Download CV
          </button>
        </div>
      </section>
    </div>
  );
}

// --- 3. PROJECTS SECTION ---
function ProjectsSection() {
  const completedProjects = [
    { title: 'Sari-Sari Store POS', desc: 'A full-stack Point of Sale system with real-time inventory tracking, local cash transaction flow, and sales analytics panels.', tags: ['React', 'Supabase', 'TypeScript'] },
    { title: 'Teacher Portal', desc: 'An automation engine designed for educators to verify student scores and handle bulk data sheet processing effortlessly.', tags: ['Next.js', 'TanStack', 'Node.js'] }
  ];

  const upcomingProjects = [
    { title: 'Automated SF9/SF10 PDF Generator', desc: 'A lightweight micro-SaaS parsing standard school records to generate print-ready institutional report cards instantly.', tags: ['Next.js', 'Supabase', 'PDF-Lib'] },
    { title: 'Lokal-Quiz Exporter', desc: 'An interactive classroom quiz builder that exports single-file, offline-capable HTML bundles deployable via Bluetooth or USB drives.', tags: ['React', 'Tailwind', 'PWA'] }
  ];

  return (
    <div id="projects" className="space-y-20 w-full py-20 border-t border-zinc-100 dark:border-zinc-900">
      {/* Completed Deployments */}
      <div className="space-y-10">
        <div className="space-y-2 text-center md:text-left">
          <h2 className="text-4xl font-black tracking-tight">Active Deployments</h2>
          <p className="text-zinc-500">Completed systems engineered to solve immediate administrative challenges.</p>
        </div>
        <div className="grid grid-cols-1 gap-6 w-full">
          {completedProjects.map(p => (
            <div key={p.title} className="p-8 rounded-3xl bg-zinc-50 dark:bg-zinc-900/30 border border-zinc-100 dark:border-zinc-800 hover:border-blue-500/20 transition-all group">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-3 text-left">
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-black uppercase tracking-widest text-zinc-400 dark:text-zinc-500 group-hover:text-blue-500 transition-colors">{tag}</span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-bold">{p.title}</h3>
                  <p className="text-zinc-500 dark:text-zinc-400 max-w-xl leading-relaxed text-sm">{p.desc}</p>
                </div>
                <div className="flex gap-3 justify-start md:justify-end">
                  <button className="h-11 w-11 rounded-xl border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-white dark:hover:bg-zinc-800 transition-all"><Computer size={18}/></button>
                  <button className="h-11 w-11 rounded-xl border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-white dark:hover:bg-zinc-800 transition-all"><ExternalLink size={18}/></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pipeline Deliverables */}
      <div className="space-y-10">
        <div className="space-y-2 text-center md:text-left">
          <h2 className="text-4xl font-black tracking-tight text-zinc-400 dark:text-zinc-600">Development Pipeline</h2>
          <p className="text-zinc-500">Upcoming tools and offline-first concepts focusing on educational accessibility.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {upcomingProjects.map(p => (
            <div key={p.title} className="p-8 rounded-3xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-transparent flex flex-col justify-between space-y-4">
              <div className="space-y-3 text-left">
                <span className="inline-flex px-2.5 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-900 text-[10px] font-bold text-zinc-500 tracking-wider uppercase">In Design</span>
                <h3 className="text-xl font-bold">{p.title}</h3>
                <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed text-sm">{p.desc}</p>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {p.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-semibold text-zinc-400 dark:text-zinc-600">#{tag.toLowerCase()}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// --- 4. DOM INJECTION ---
const rootElement = document.getElementById('root')!
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(<React.StrictMode><App /></React.StrictMode>)
}