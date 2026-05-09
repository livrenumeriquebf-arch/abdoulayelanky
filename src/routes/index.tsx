import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import {
  Mail, Phone, MapPin, Linkedin, ExternalLink, ChevronUp,
  Heart, Globe, Users, BookOpen, Shield, Smartphone, Activity,
  Award, GraduationCap, Briefcase, Star, Menu, X, Sun, Moon,
  MessageCircle, ArrowRight, CheckCircle
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Portfolio,
})

/* ── helpers ── */
function useScrollReveal(ref: React.RefObject<Element | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) obs.disconnect() },
      { threshold: 0.15 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [ref])
}

function useAnimateOnView(selector: string, className: string) {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add(className)
        })
      },
      { threshold: 0.2 }
    )
    document.querySelectorAll(selector).forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [selector, className])
}

/* ── CircularProgress ── */
function CircularProgress({ pct, label, color = '#0A66C2' }: { pct: number; label: string; color?: string }) {
  const ref = useRef<SVGCircleElement>(null)
  const circleRef = useRef<HTMLDivElement>(null)
  const r = 40
  const circ = 2 * Math.PI * r
  const offset = circ - (pct / 100) * circ

  useEffect(() => {
    const el = circleRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          ref.current?.classList.add('animated')
          obs.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={circleRef} className="flex flex-col items-center gap-2">
      <div className="relative">
        <svg width="100" height="100" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={r} fill="none" stroke="#e5e7eb" strokeWidth="8" className="dark:stroke-gray-700" />
          <circle
            ref={ref}
            cx="50" cy="50" r={r}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={circ}
            transform="rotate(-90 50 50)"
            className="circle-progress"
            style={{ '--target-offset': offset } as React.CSSProperties}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-sm font-bold" style={{ color }}>
          {pct}%
        </span>
      </div>
      <span className="text-sm font-medium text-center text-gray-700 dark:text-gray-300">{label}</span>
    </div>
  )
}

/* ── ProgressBar ── */
function ProgressBar({ pct, label, color = '#0A66C2' }: { pct: number; label: string; color?: string }) {
  const barRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          barRef.current?.classList.add('animated')
          obs.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={containerRef} className="space-y-1">
      <div className="flex justify-between text-sm">
        <span className="font-medium text-gray-700 dark:text-gray-300">{label}</span>
        <span className="font-semibold" style={{ color }}>{pct}%</span>
      </div>
      <div className="h-2.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          ref={barRef}
          className="h-full rounded-full progress-bar"
          style={{ '--target-width': `${pct}%`, backgroundColor: color } as React.CSSProperties}
        />
      </div>
    </div>
  )
}

/* ── TimelineItem ── */
function TimelineItem({
  year, title, org, orgUrl, dateRange, icon: Icon, delay = 0
}: {
  year?: string; title: string; org?: string; orgUrl?: string;
  dateRange?: string; icon?: React.ElementType; delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold: 0.15 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const IconComp = Icon ?? Award

  return (
    <div
      ref={ref}
      className="relative pl-10 pb-8 last:pb-0"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(24px)',
        transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
      }}
    >
      {/* vertical line */}
      <div className="absolute left-3 top-6 bottom-0 w-px bg-gradient-to-b from-blue-500 to-green-400 opacity-40" />
      {/* dot */}
      <div className="absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center"
        style={{ background: 'linear-gradient(135deg, #0A66C2, #22C55E)' }}>
        <IconComp size={12} className="text-white" />
      </div>
      <div className="timeline-card bg-white dark:bg-gray-800/70 rounded-xl p-4 border border-gray-100 dark:border-gray-700/50 shadow-sm">
        {(year || dateRange) && (
          <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full mb-2"
            style={{ background: 'rgba(10,102,194,0.1)', color: '#0A66C2' }}>
            {dateRange || year}
          </span>
        )}
        <p className="font-semibold text-gray-900 dark:text-white text-sm leading-snug">{title}</p>
        {org && (
          orgUrl
            ? <a href={orgUrl} target="_blank" rel="noopener noreferrer"
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline mt-0.5 flex items-center gap-1">
                {org} <ExternalLink size={10} />
              </a>
            : <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{org}</p>
        )}
      </div>
    </div>
  )
}

/* ── MindmapNode ── */
function MindmapNode({ label, color, icon: Icon, style }: {
  label: string; color: string; icon?: React.ElementType; style?: React.CSSProperties
}) {
  const IconComp = Icon ?? Star
  return (
    <div
      className="mindmap-node absolute flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-xl text-white text-xs font-semibold text-center shadow-lg cursor-default"
      style={{ background: color, minWidth: 90, transform: 'translate(-50%,-50%)', ...style }}
    >
      <IconComp size={14} />
      <span style={{ fontSize: 10 }}>{label}</span>
    </div>
  )
}

/* ── ExpertiseCard ── */
function ExpertiseCard({ icon: Icon, title, desc, color }: {
  icon: React.ElementType; title: string; desc: string; color: string
}) {
  return (
    <div className="expertise-card bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm">
      <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
        style={{ background: `${color}20` }}>
        <Icon size={22} style={{ color }} />
      </div>
      <h3 className="font-bold text-gray-900 dark:text-white mb-1.5">{title}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{desc}</p>
    </div>
  )
}

/* ══════════════════ MAIN COMPONENT ══════════════════ */
export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [showTop, setShowTop] = useState(false)

  /* dark mode */
  useEffect(() => {
    const saved = localStorage.getItem('theme')
    if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setDarkMode(true)
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    localStorage.setItem('theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  /* scroll */
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useAnimateOnView('.progress-bar', 'animated')
  useAnimateOnView('.circle-progress', 'animated')

  const navLinks = [
    { href: '#mission', label: 'Mission' },
    { href: '#parcours', label: 'Parcours' },
    { href: '#qualites', label: 'Qualités' },
    { href: '#langues', label: 'Langues' },
    { href: '#expertise', label: 'Expertise' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <div className={`min-h-screen bg-background text-foreground transition-colors duration-300`}>

      {/* ═══════════ NAVBAR ═══════════ */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10 dark:border-gray-700/40">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="#hero" className="font-bold text-lg" style={{ color: '#0A66C2' }}>AL</a>

          {/* desktop links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href}
                className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => setDarkMode(!darkMode)}
              className="w-9 h-9 rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button className="md:hidden w-9 h-9 rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-700"
              onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {/* mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-700 px-4 py-3 space-y-3">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href}
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 py-1.5"
                onClick={() => setMenuOpen(false)}>
                {l.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* ═══════════ HERO ═══════════ */}
      <section id="hero" className="hero-bg min-h-screen flex flex-col items-center justify-center text-white px-4 pt-20 pb-16 relative overflow-hidden">
        {/* background particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <div key={i}
              className="absolute rounded-full opacity-10"
              style={{
                width: `${20 + (i * 17) % 60}px`,
                height: `${20 + (i * 17) % 60}px`,
                background: i % 2 === 0 ? '#22C55E' : '#60a5fa',
                left: `${(i * 13 + 5) % 95}%`,
                top: `${(i * 19 + 10) % 85}%`,
                animation: `orbit ${4 + (i % 4)}s linear infinite`,
                animationDelay: `${i * 0.5}s`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto gap-6">
          {/* portrait */}
          <div className="relative w-44 h-44">
            {/* halo */}
            <div className="halo-ring absolute inset-0 rounded-full" />
            {/* ring */}
            <div className="absolute inset-0 rounded-full border-4 border-blue-400 rounded-full" />
            {/* orbit dot */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="orbit-dot w-3.5 h-3.5 bg-white rounded-full shadow-lg shadow-white/50" />
            </div>
            {/* photo */}
            <img
              src="/headshot-on-white.jpg"
              alt="Abdoulaye Lankoandé"
              className="w-full h-full rounded-full object-cover object-top border-4 border-white/20"
            />
          </div>

          {/* name */}
          <div className="reveal reveal-delay-1">
            <h1 className="text-4xl md:text-6xl font-black tracking-tight uppercase">
              Abdoulaye Lankoandé
            </h1>
          </div>

          {/* title */}
          <div className="reveal reveal-delay-2">
            <p className="text-base md:text-lg text-blue-200 max-w-2xl leading-relaxed font-medium">
              Spécialiste en engagement des jeunes et amélioration de l'accès aux services&nbsp;|&nbsp;
              Expérience en santé communautaire &amp; communication sociale&nbsp;|&nbsp;
              Approche terrain orientée impact et relation usager
            </p>
          </div>

          {/* CTA buttons */}
          <div className="reveal reveal-delay-3 flex flex-wrap items-center justify-center gap-3 mt-2">
            <a href="#contact"
              className="px-6 py-3 rounded-full font-semibold text-sm flex items-center gap-2 transition-all hover:scale-105 hover:shadow-xl"
              style={{ background: '#0A66C2', color: 'white' }}>
              <Mail size={16} /> Me contacter
            </a>
            <a href="#parcours"
              className="px-6 py-3 rounded-full font-semibold text-sm flex items-center gap-2 transition-all hover:scale-105"
              style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.3)', color: 'white' }}>
              <ArrowRight size={16} /> Voir mon parcours
            </a>
            <a href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer"
              className="px-6 py-3 rounded-full font-semibold text-sm flex items-center gap-2 transition-all hover:scale-105"
              style={{ background: '#0e76a8', color: 'white' }}>
              <Linkedin size={16} /> LinkedIn
            </a>
          </div>

          {/* scroll indicator */}
          <div className="reveal reveal-delay-4 mt-4 opacity-60">
            <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center p-1 mx-auto">
              <div className="w-1 h-2 bg-white rounded-full"
                style={{ animation: 'fade-up 1.5s ease infinite alternate' }} />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ MISSION ═══════════ */}
      <section id="mission" className="py-20 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#16A34A' }}>À propos</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-black gradient-text">Mes engagements et ambitions</h2>
          </div>

          <div className="grid md:grid-cols-5 gap-10 items-center">
            <div className="md:col-span-3 space-y-5">
              {[
                "Je m'engage à faire tomber les barrières qui empêchent les adolescents et les jeunes d'accéder aux services de santé dont ils ont besoin.",
                "À l'interface entre santé communautaire, communication sociale et accompagnement direct, j'ai contribué à informer, orienter et soutenir de nombreux jeunes confrontés à des obstacles liés à l'accès, à la stigmatisation ou au manque d'information.",
                "Ces expériences m'ont permis de développer une compréhension fine des comportements, des besoins réels des jeunes et des dynamiques communautaires qui influencent leur recours aux services de santé.",
                "Aujourd'hui, je m'intéresse particulièrement aux approches innovantes qui combinent engagement communautaire, solutions digitales et coordination d'acteurs pour renforcer les écosystèmes de santé."
              ].map((text, i) => (
                <p key={i} className="text-gray-600 dark:text-gray-300 leading-relaxed flex gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#0A66C2' }} />
                  {text}
                </p>
              ))}
            </div>

            <div className="md:col-span-2">
              <div className="rounded-2xl p-6 text-white relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #1E3A8A, #0A66C2)' }}>
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10"
                  style={{ background: '#22C55E', transform: 'translate(30%,-30%)' }} />
                <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                  <Star size={18} className="text-yellow-300" /> Mon objectif
                </h3>
                <p className="text-blue-100 text-sm leading-relaxed">
                  Contribuer à des initiatives à fort impact capables d'améliorer durablement l'accès et l'utilisation
                  des services de santé pour les jeunes.
                </p>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {[
                    { n: '5+', l: 'Années\nd\'expérience' },
                    { n: '∞', l: 'Jeunes\nsoutenus' },
                    { n: '6', l: 'Langues\nmaîtrisées' },
                    { n: '10+', l: 'Certifications\nobtenues' },
                  ].map((s) => (
                    <div key={s.n} className="text-center p-2 rounded-xl bg-white/10">
                      <div className="text-2xl font-black text-white">{s.n}</div>
                      <div className="text-xs text-blue-200 whitespace-pre-line leading-tight">{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ TIMELINE ═══════════ */}
      <section id="parcours" className="py-20 px-4 bg-gray-50 dark:bg-gray-900/60">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#16A34A' }}>Formations & Certifications</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-black gradient-text">Parcours Académique</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-x-12">
            {/* left column */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <GraduationCap size={20} style={{ color: '#0A66C2' }} />
                <h3 className="font-bold text-gray-800 dark:text-gray-200">Diplôme</h3>
              </div>
              <TimelineItem
                icon={GraduationCap}
                title="Licence en Droit Professionnel et Privé"
                org="Université Libre du Burkina"
                orgUrl="https://universitelibreduburkina.org/"
                delay={0}
              />
            </div>

            {/* right column — certifications */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Award size={20} style={{ color: '#16A34A' }} />
                <h3 className="font-bold text-gray-800 dark:text-gray-200">Certifications récentes</h3>
              </div>
              <TimelineItem
                icon={Shield}
                title="Formation sur la Sécurité Personnelle en environnement volatile et Gestion de sécurité ONG"
                org="MSI Burkina Faso"
                orgUrl="https://www.mariestopes.bf/"
                dateRange="12 juillet 2024"
                delay={0.05}
              />
              <TimelineItem
                icon={Heart}
                title="Téléconseillers en techniques d'écoute, d'orientation et de référencement en DSSR"
                org="Société des Gynécologues et Obstétriciens du Burkina"
                orgUrl="https://sogob.org/"
                dateRange="24–26 juin 2024"
                delay={0.1}
              />
              <TimelineItem
                icon={Activity}
                title="Formation des téléconseillers en Écoute, Orientation et Référencement en DSSR"
                org="Direction de la Santé de la Famille"
                orgUrl="https://www.dsfburkina.org/qui-sommes-nous/"
                dateRange="2024"
                delay={0.15}
              />
            </div>
          </div>

          {/* full width — other certifications */}
          <div className="mt-10">
            <div className="flex items-center gap-2 mb-6">
              <Briefcase size={20} style={{ color: '#0A66C2' }} />
              <h3 className="font-bold text-gray-800 dark:text-gray-200">Expériences professionnelles & formations</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-x-12">
              <div>
                <TimelineItem
                  icon={Phone}
                  title="Prestation de service en qualité de téléconseiller"
                  org="Marie Stopes Burkina Faso"
                  orgUrl="https://www.mariestopes.bf/"
                  dateRange="Depuis 2019"
                  delay={0.1}
                />
                <TimelineItem
                  icon={Briefcase}
                  title="Stage au centre de contact"
                  org="Marie Stopes Burkina Faso"
                  orgUrl="https://www.mariestopes.bf/"
                  dateRange="Avr. – Oct. 2019"
                  delay={0.15}
                />
                <TimelineItem
                  icon={BookOpen}
                  title="Formation Microsoft Word, Excel, PowerPoint 2016 (niveau avancé)"
                  dateRange="Juin – Août 2018"
                  delay={0.2}
                />
              </div>
              <div>
                <TimelineItem
                  icon={Users}
                  title="Formation sur la gestion de projet"
                  org="Association SOS Burkina"
                  orgUrl="https://web.facebook.com/burkinasos/"
                  dateRange="20 juin 2021"
                  delay={0.1}
                />
                <TimelineItem
                  icon={Globe}
                  title="Formation sur l'incubation des jeunes entrepreneurs en agroécologie"
                  org="Association Béo-Néere"
                  orgUrl="https://beoneere-agroecologie.bf/"
                  dateRange="30 mai – 05 juin 2021"
                  delay={0.15}
                />
                <TimelineItem
                  icon={Activity}
                  title="Formation en élevage avicole et piscicole"
                  org="Ferme Onésime BF"
                  dateRange="20–21 mars 2021"
                  delay={0.2}
                />
                <TimelineItem
                  icon={Star}
                  title="Formation sur la technique de recherche d'emploi et d'auto-emploi"
                  org="InnovAfrik"
                  orgUrl="https://innovafrika.com/"
                  dateRange="21 avril 2016"
                  delay={0.25}
                />
                <TimelineItem
                  icon={CheckCircle}
                  title="Séminaire : Les secrets indispensables du succès"
                  dateRange="13 février 2016"
                  delay={0.3}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ MINDMAP — QUALITÉS ═══════════ */}
      <section id="qualites" className="py-20 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#16A34A' }}>Softskills</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-black gradient-text">Mes qualités</h2>
          </div>

          {/* mindmap — CSS radial layout */}
          <div className="relative w-full" style={{ paddingBottom: '60%', minHeight: 360 }}>
            {/* centre */}
            <div className="absolute flex items-center justify-center rounded-2xl text-white font-black text-center text-sm px-4 py-3 shadow-2xl z-10"
              style={{
                left: '50%', top: '50%',
                transform: 'translate(-50%,-50%)',
                background: 'linear-gradient(135deg, #1E3A8A, #0A66C2)',
                width: 130,
              }}>
              Abdoulaye<br />Lankoandé
            </div>

            {/* SVG lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 60" preserveAspectRatio="none">
              {[
                [50,30, 15,8], [50,30, 85,8], [50,30, 5,35], [50,30, 95,35],
                [50,30, 20,54], [50,30, 80,54], [50,30, 50,4], [50,30, 50,56],
                [50,30, 35,18], [50,30, 65,18],
              ].map(([x1,y1,x2,y2],i) => (
                <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                  stroke="url(#lineGrad)" strokeWidth="0.3" strokeDasharray="0.8 0.6" opacity={0.6} />
              ))}
              <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0A66C2" />
                  <stop offset="100%" stopColor="#22C55E" />
                </linearGradient>
              </defs>
            </svg>

            {/* nodes */}
            {[
              { label: 'Engagement\nhumanitaire', color: '#0A66C2', pos: { left:'15%', top:'8%' }, icon: Heart },
              { label: 'Communication\nSBCC', color: '#1E3A8A', pos: { left:'50%', top:'2%' }, icon: MessageCircle },
              { label: 'Sens de\nl\'écoute', color: '#16A34A', pos: { left:'85%', top:'8%' }, icon: Users },
              { label: 'Santé\ncommunautaire', color: '#0e76a8', pos: { left:'5%', top:'42%' }, icon: Activity },
              { label: 'Empathie', color: '#22C55E', pos: { left:'95%', top:'42%' }, icon: Heart },
              { label: 'SSR / PF', color: '#0A66C2', pos: { left:'20%', top:'72%' }, icon: Shield },
              { label: 'Professionnalisme\n& éthique', color: '#1E3A8A', pos: { left:'80%', top:'72%' }, icon: Star },
              { label: 'Travail en\néquipe', color: '#16A34A', pos: { left:'50%', top:'76%' }, icon: Users },
              { label: 'Gestion\ndu stress', color: '#0e76a8', pos: { left:'35%', top:'22%' }, icon: CheckCircle },
              { label: 'Santé\nmentale', color: '#22C55E', pos: { left:'65%', top:'22%' }, icon: Activity },
            ].map((node, i) => (
              <MindmapNode key={i} label={node.label} color={node.color} icon={node.icon}
                style={{ left: node.pos.left, top: node.pos.top }} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ LANGUES ═══════════ */}
      <section id="langues" className="py-20 px-4 bg-gray-50 dark:bg-gray-900/60">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#16A34A' }}>Communication</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-black gradient-text">Compétences linguistiques</h2>
          </div>

          {/* circular — native languages */}
          <div className="mb-10">
            <h3 className="text-center text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-8">
              Langues maternelles
            </h3>
            <div className="flex flex-wrap justify-center gap-8">
              <CircularProgress pct={100} label="Mooré" color="#0A66C2" />
              <CircularProgress pct={100} label="Gulmancema" color="#1E3A8A" />
              <CircularProgress pct={95} label="Français" color="#16A34A" />
            </div>
          </div>

          {/* bar — other languages */}
          <div>
            <h3 className="text-center text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-8">
              Autres langues
            </h3>
            <div className="max-w-xl mx-auto space-y-4">
              <ProgressBar pct={45} label="Dioula" color="#0A66C2" />
              <ProgressBar pct={40} label="Fulfuldé" color="#1E3A8A" />
              <ProgressBar pct={45} label="Anglais" color="#16A34A" />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ EXPERTISE ═══════════ */}
      <section id="expertise" className="py-20 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#16A34A' }}>Compétences</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-black gradient-text">Domaines d'expertise</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <ExpertiseCard icon={Users} title="Youth Engagement"
              desc="Mobilisation et accompagnement des adolescents et jeunes pour un accès effectif aux services."
              color="#0A66C2" />
            <ExpertiseCard icon={MessageCircle} title="SBCC"
              desc="Communication pour le changement social et comportemental — messages adaptés aux communautés."
              color="#1E3A8A" />
            <ExpertiseCard icon={Heart} title="Santé Communautaire"
              desc="Approche terrain centrée sur les besoins réels des communautés et les dynamiques locales."
              color="#16A34A" />
            <ExpertiseCard icon={Shield} title="SSR / PF"
              desc="Santé sexuelle et reproductive, planification familiale — conseil et orientation."
              color="#22C55E" />
            <ExpertiseCard icon={Activity} title="Santé mentale"
              desc="Écoute active, orientation et soutien psychosocial pour les jeunes en situation de détresse."
              color="#0e76a8" />
            <ExpertiseCard icon={Phone} title="Téléconseil"
              desc="Conseil à distance par téléphone — écoute, orientation et référencement en DSSR."
              color="#0A66C2" />
            <ExpertiseCard icon={Smartphone} title="Santé numérique"
              desc="Utilisation des outils digitaux pour améliorer l'accès à l'information et aux services de santé."
              color="#1E3A8A" />
            <ExpertiseCard icon={Globe} title="Systèmes de santé"
              desc="Compréhension des écosystèmes de santé et coordination multi-acteurs pour un impact durable."
              color="#16A34A" />
          </div>
        </div>
      </section>

      {/* ═══════════ CONTACT ═══════════ */}
      <section id="contact" className="py-20 px-4"
        style={{ background: 'linear-gradient(135deg, #0A1628 0%, #1E3A8A 60%, #0A66C2 100%)' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-green-400">Travaillons ensemble</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-black text-white">Prendre contact</h2>
            <p className="mt-3 text-blue-200 max-w-lg mx-auto text-sm">
              Disponible pour toute collaboration, projet ou opportunité autour de la santé communautaire et de l'engagement des jeunes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* contact info */}
            <div className="space-y-4">
              {[
                { icon: Mail, label: 'Email', value: 'lankoandeabdoulayebf@gmail.com', href: 'mailto:lankoandeabdoulayebf@gmail.com' },
                { icon: Phone, label: 'Téléphone', value: '+226 70 15 39 36', href: 'tel:+22670153936' },
                { icon: MapPin, label: 'Localisation', value: 'Saaba, Ouagadougou, Burkina Faso', href: null },
                { icon: Linkedin, label: 'LinkedIn', value: 'Profil LinkedIn', href: 'https://www.linkedin.com/feed/' },
              ].map((item) => (
                <div key={item.label}
                  className="flex items-center gap-4 p-4 rounded-xl glass text-white hover:bg-white/15 transition-colors">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(10,102,194,0.5)' }}>
                    <item.icon size={18} />
                  </div>
                  <div>
                    <div className="text-xs text-blue-300 font-medium">{item.label}</div>
                    {item.href
                      ? <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined}
                          rel="noopener noreferrer"
                          className="text-white font-semibold text-sm hover:underline">{item.value}</a>
                      : <p className="text-white font-semibold text-sm">{item.value}</p>
                    }
                  </div>
                </div>
              ))}
            </div>

            {/* contact form */}
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <input
                type="text" placeholder="Votre nom" required
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-blue-300 focus:outline-none focus:border-blue-400 transition-colors text-sm"
              />
              <input
                type="email" placeholder="Votre email" required
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-blue-300 focus:outline-none focus:border-blue-400 transition-colors text-sm"
              />
              <input
                type="text" placeholder="Sujet"
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-blue-300 focus:outline-none focus:border-blue-400 transition-colors text-sm"
              />
              <textarea
                rows={4} placeholder="Votre message..." required
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-blue-300 focus:outline-none focus:border-blue-400 transition-colors text-sm resize-none"
              />
              <button type="submit"
                className="w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all hover:scale-[1.02] hover:shadow-xl"
                style={{ background: 'linear-gradient(135deg, #0A66C2, #16A34A)', color: 'white' }}>
                <Mail size={16} /> Envoyer le message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ═══════════ FOOTER ═══════════ */}
      <footer className="py-10 px-4 bg-gray-950 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="text-gray-400 italic text-base leading-relaxed">
            "Améliorer l'accès des jeunes à la santé aujourd'hui, c'est construire des communautés plus fortes demain."
          </p>
          <div className="mt-6 flex items-center justify-center gap-4">
            <a href="mailto:lankoandeabdoulayebf@gmail.com"
              className="w-9 h-9 rounded-full flex items-center justify-center bg-gray-800 hover:bg-blue-600 transition-colors text-gray-400 hover:text-white">
              <Mail size={16} />
            </a>
            <a href="tel:+22670153936"
              className="w-9 h-9 rounded-full flex items-center justify-center bg-gray-800 hover:bg-blue-600 transition-colors text-gray-400 hover:text-white">
              <Phone size={16} />
            </a>
            <a href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer"
              className="w-9 h-9 rounded-full flex items-center justify-center bg-gray-800 hover:bg-blue-600 transition-colors text-gray-400 hover:text-white">
              <Linkedin size={16} />
            </a>
          </div>
          <p className="mt-6 text-gray-600 text-xs">
            © {new Date().getFullYear()} Abdoulaye Lankoandé — Tous droits réservés
          </p>
        </div>
      </footer>

      {/* ═══════════ FLOATING BUTTONS ═══════════ */}
      {/* WhatsApp */}
      <a
        href="https://wa.me/22670153936"
        target="_blank" rel="noopener noreferrer"
        className="wa-btn fixed bottom-6 left-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
        style={{ background: '#25D366' }}
        aria-label="WhatsApp"
      >
        <MessageCircle size={26} className="text-white" />
      </a>

      {/* Back to top */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110"
          style={{ background: 'linear-gradient(135deg, #0A66C2, #16A34A)' }}
          aria-label="Retour en haut"
        >
          <ChevronUp size={22} className="text-white" />
        </button>
      )}
    </div>
  )
}
