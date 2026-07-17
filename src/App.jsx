import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Phone,
  MapPin,
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  Award,
  ChefHat,
  Flame,
  Soup,
  Wine,
  Salad,
  Utensils,
  Menu,
  X,
  Star,
  Quote,
  Waves,
  UtensilsCrossed,
  Sparkles,
} from 'lucide-react'

function InstagramIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

gsap.registerPlugin(ScrollTrigger)

/* ----------------------------------------------------------------
   Constants / Content
---------------------------------------------------------------- */
const ORDER_URL =
  'https://app.cardapioweb.com/hikari_sushi?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQPOTM2NjE5NzQzMzkyNDU5AAGnmPdfbjo3jyrLfPdG7lmAHsaiMxE_iaZtNhv8lbLTMFFxA-b0l2--CnxwoH8_aem_yKH4UDER6duMnvFtcNAmjA&utm_id=97760_v0_s00_e0_tv3'
const WHATSAPP_URL =
  'https://wa.me/5562994375543?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20fazer%20uma%20reserva.'
const PHONE_DISPLAY = '(62) 99437-5543'
const PHONE_TEL = '+5562994375543'
const INSTAGRAM_URL = 'https://www.instagram.com/hikar.isushi/'
const ADDRESS = 'R. 600, Qd 27 · Setor Sul, Uruaçu - GO'
const MAPS_URL = 'https://share.google/fojzDR6o0VPTBYfqq'

const NAV_LINKS = [
  { label: 'Início', href: '#home' },
  { label: 'Chef', href: '#chef' },
  { label: 'Cardápio', href: '#cardapio' },
  { label: 'Como Funciona', href: '#como-funciona' },
  { label: 'Avaliações', href: '#avaliacoes' },
]

const MENU_CATEGORIES = [
  {
    icon: ChefHat,
    img: '/img/category-uramaki.png',
    title: 'Uramakis do Chef',
    text: 'Criações autorais como Ebi Thay, Sendai e Hiragana — arroz por fora, recheios elaborados e finalização no maçarico.',
  },
  {
    icon: Utensils,
    img: '/img/category-sashimi.png',
    title: 'Sashimis & Niguiris',
    text: 'Cortes tradicionais de salmão, tilápia e Saint Peter, incluindo versões maçaricadas com selagem na chama.',
  },
  {
    icon: Flame,
    img: '/img/category-hotroll.png',
    title: 'Hot Rolls & Temakis',
    text: 'Empanados crocantes por fora, recheio cremoso por dentro — do Hot Philadelphia ao Big Hot Ebi.',
  },
  {
    icon: Soup,
    img: '/img/category-quentes.png',
    title: 'Pratos Quentes',
    text: 'Yakisoba, teppanyaki de filé mignon, camarão e salmão grelhados na chapa com molho shoyu da casa.',
  },
  {
    icon: Salad,
    img: '/img/category-pokes.png',
    title: 'Pokes Havaianos',
    text: 'Tigelas coloridas com salmão fresco, sunomono, frutas e molhos especiais — leve e equilibrado.',
  },
  {
    icon: Wine,
    img: '/img/category-drinks.png',
    title: 'Drinks & Vinhos',
    text: 'Coquetéis autorais como Pitaya Purple e Dragon Kiss, além de carta de vinhos e cervejas premium.',
  },
]

/* ----------------------------------------------------------------
   Logo mark — koi / yin-yang inspired, echoes the real Hikari sign
---------------------------------------------------------------- */
function LogoMark({ size = 36 }) {
  return (
    <span
      className="relative flex items-center justify-center rounded-full bg-deep border border-primary/40"
      style={{ height: size, width: size }}
    >
      <svg viewBox="0 0 36 36" width={size * 0.66} height={size * 0.66}>
        <path
          d="M18 6 C 24 6, 27 11, 24 16 C 22 19, 18 19, 18 22 C 18 25, 21 26, 24 24"
          fill="none"
          stroke="#E0263D"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="23" cy="12" r="1.7" fill="#E0263D" />
        <path
          d="M18 30 C 12 30, 9 25, 12 20 C 14 17, 18 17, 18 14"
          fill="none"
          stroke="#F5F3EF"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.9"
        />
        <circle cx="13" cy="24" r="1.7" fill="#F5F3EF" />
      </svg>
      <span className="absolute inset-0 rounded-full ring-2 ring-primary/25" />
    </span>
  )
}

/* ----------------------------------------------------------------
   Open-now helper — Seg a Sáb 18h40-23h, Dom 18h-23h
---------------------------------------------------------------- */
function useIsOpenNow() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const check = () => {
      const now = new Date()
      const day = now.getDay() // 0 = domingo
      const hour = now.getHours() + now.getMinutes() / 60
      const opensAt = day === 0 ? 18 : 18 + 40 / 60
      setOpen(hour >= opensAt && hour < 23)
    }
    check()
    const id = setInterval(check, 60000)
    return () => clearInterval(id)
  }, [])
  return open
}

/* ----------------------------------------------------------------
   Navbar
---------------------------------------------------------------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
          scrolled ? 'glass shadow-lg shadow-primary/10' : 'bg-transparent'
        } rounded-full px-4 sm:px-6 py-2.5 w-[calc(100%-2rem)] max-w-5xl`}
      >
        <div className="flex items-center justify-between gap-6">
          <a href="#home" className="flex items-center gap-2 group">
            <LogoMark size={36} />
            <span className="font-display font-bold tracking-tight text-lg text-ink">
              Hikari Sushi
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium tracking-tight lift-on-hover text-ink/70 hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href={ORDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex magnetic-btn items-center gap-1.5 bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg shadow-primary/30 uppercase tracking-wide"
          >
            Fazer Pedido
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
          </a>

          <button
            onClick={() => setOpen(true)}
            className="lg:hidden p-2 rounded-full text-ink"
            aria-label="Abrir menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[60] transition-all duration-500 lg:hidden ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-deep/95 backdrop-blur-2xl" onClick={() => setOpen(false)} />
        <div
          className={`absolute top-0 left-0 right-0 bg-background rounded-b-5xl px-6 pt-8 pb-12 border-b border-divider transition-transform duration-500 ${
            open ? 'translate-y-0' : '-translate-y-full'
          }`}
        >
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-2">
              <LogoMark size={32} />
              <span className="font-display font-bold text-xl text-ink">Hikari Sushi</span>
            </div>
            <button onClick={() => setOpen(false)} className="p-2 rounded-full bg-divider/40">
              <X className="h-5 w-5 text-ink" />
            </button>
          </div>
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-3xl font-semibold text-ink py-3 border-b border-divider"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href={ORDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-8 magnetic-btn flex items-center justify-center gap-2 bg-primary text-white px-6 py-4 rounded-full font-semibold w-full uppercase tracking-wide"
          >
            Fazer Meu Pedido
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </>
  )
}

/* ----------------------------------------------------------------
   Hero — video background
---------------------------------------------------------------- */
function Hero() {
  const heroRef = useRef(null)
  const isOpen = useIsOpenNow()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-line-1', { y: 40, opacity: 0, duration: 1, delay: 0.3, ease: 'power3.out' })
      gsap.from('.hero-line-2', { y: 60, opacity: 0, duration: 1.2, delay: 0.5, ease: 'power3.out' })
      gsap.from('.hero-cta, .hero-meta', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        delay: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="home" ref={heroRef} className="relative min-h-[100dvh] w-full overflow-hidden bg-deep">
      {/* Background video */}
      <div className="absolute inset-0">
        <video
          className="w-full h-full object-cover brightness-[0.55]"
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=2400&q=80"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-tr from-deep/85 via-deep/45 to-primary-dark/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/20 to-transparent" />
      </div>

      {/* Floating themed particles (sakura dust) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-[18%] h-2 w-2 rounded-full bg-primary/60 animate-float" style={{ animationDelay: '0s' }} />
        <div className="absolute top-[55%] right-[10%] h-1.5 w-1.5 rounded-full bg-white/40 animate-float" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-[40%] right-[26%] h-1 w-1 rounded-full bg-primary-light/70 animate-float" style={{ animationDelay: '3s' }} />
      </div>

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex min-h-[100dvh] flex-col items-center justify-center text-center">
        <div className="px-6 sm:px-10 lg:px-16 max-w-4xl">
          <p className="hero-meta font-mono text-[11px] sm:text-xs uppercase tracking-[0.3em] text-white/70 mb-6 flex items-center justify-center gap-2">
            <span className={`h-1.5 w-1.5 rounded-full ${isOpen ? 'bg-emerald-400' : 'bg-white/40'}`} />
            {isOpen ? 'Aberto agora' : 'Todos os dias'} · 18h às 23h
          </p>

          <h1 className="font-display font-bold text-white leading-[0.95] tracking-tight">
            <span className="hero-line-1 block text-4xl sm:text-5xl md:text-6xl">
              Experiência japonesa
            </span>
            <span
              className="hero-line-2 block font-serif italic font-medium text-primary-light text-6xl sm:text-7xl md:text-8xl mt-2"
              style={{ lineHeight: '0.92' }}
            >
              de alto padrão.
            </span>
          </h1>

          <p className="hero-meta mx-auto max-w-xl text-white/75 text-base sm:text-lg mt-8 leading-relaxed">
            Qualidade e precisão em cada detalhe. Sushi autoral, peixe selecionado
            e um espaço novo em Uruaçu pensado para quem gosta do melhor.
          </p>

          <div className="hero-cta mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic-btn group inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold px-8 py-4 rounded-full shadow-2xl shadow-primary/40 uppercase tracking-wider text-sm"
            >
              Fazer Meu Pedido
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={`tel:${PHONE_TEL}`}
              className="lift-on-hover inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/20 font-medium px-7 py-4 rounded-full"
            >
              <Phone className="h-4 w-4" />
              {PHONE_DISPLAY}
            </a>
          </div>

          <div className="hero-meta mt-8 flex items-center justify-center gap-1.5 text-white/80">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-primary text-primary" />
            ))}
            <span className="ml-2 text-sm font-medium">5,0 no Google · 13 avaliações</span>
          </div>
        </div>

        <div className="absolute bottom-8 right-6 sm:right-12 hidden md:flex flex-col items-center gap-2 text-white/50">
          <span className="font-mono uppercase text-[10px] tracking-[0.3em]">Scroll</span>
          <div className="h-8 w-px bg-gradient-to-b from-white/50 to-transparent" />
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Chef Spotlight — replaces the old "Precisão em cada detalhe" section
   Reference: image1 (Art of Omakase / testimonial / Chef Spotlight)
---------------------------------------------------------------- */
function ChefSpotlight() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.chef-reveal', {
        scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="chef" ref={ref} className="relative py-28 sm:py-40 px-6 sm:px-10 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Art of the chef */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-20 sm:mb-28">
          <div className="chef-reveal relative rounded-6xl overflow-hidden aspect-[4/3] border border-divider bg-surface">
            <img
              src="/img/chef-omakase.png"
              alt="Chef preparando sushi no balcão"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep/50 via-transparent to-transparent" />
          </div>
          <div className="chef-reveal">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-light">╱ A arte do chef</span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.05] tracking-tight">
              Técnica que vem
              <span className="block font-serif italic font-medium text-primary-light mt-1">de Goiânia.</span>
            </h2>
            <p className="text-muted text-base sm:text-lg mt-6 leading-relaxed max-w-lg">
              Rubens Silva é reconhecido em Goiânia pela qualidade, técnica e excelência na
              culinária japonesa. Especializado pela Nagoya Sushi — uma das referências da
              gastronomia japonesa no Brasil — o chef chegou a Uruaçu para colocar toda essa
              bagagem à frente da cozinha do Hikari.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <span className="font-mono text-[10px] uppercase tracking-widest text-primary-light bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-full">
                Formação Nagoya Sushi
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-primary-light bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-full">
                Referência em Goiânia
              </span>
            </div>
            <a
              href={ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic-btn mt-8 inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-primary/30 uppercase tracking-wide text-sm"
            >
              Fazer Meu Pedido
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Testimonial strip */}
        <div className="chef-reveal grid lg:grid-cols-5 gap-8 items-center bg-surface border border-divider rounded-5xl p-8 sm:p-12 mb-20 sm:mb-28">
          <div className="lg:col-span-3">
            <Quote className="h-8 w-8 text-primary/40 mb-4" strokeWidth={1.5} />
            <p className="font-serif italic text-2xl sm:text-3xl text-ink leading-snug">
              "Ótima experiência, um atendimento excelente e a comida espetacular! Parabéns."
            </p>
            <p className="font-mono text-xs uppercase tracking-widest text-muted mt-5">
              — Laisa Pereira, avaliação real no Google
            </p>
          </div>
          <div className="lg:col-span-2 relative rounded-4xl overflow-hidden aspect-[3/4] bg-deep">
            <video
              className="absolute inset-0 w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              aria-label="Logo animada da Hikari Sushi — koi vermelho e preto"
            >
              <source src="/logo.mp4" type="video/mp4" />
            </video>
          </div>
        </div>

        {/* Chef portrait — real photo */}
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-center">
          <div className="chef-reveal lg:col-span-2 relative rounded-6xl overflow-hidden aspect-[3/4] border border-divider max-w-sm mx-auto lg:mx-0 bg-surface">
            <img
              src="/img/chef-rubens-instagram.jpg"
              alt="Chef Rubens Silva, sushiman do Hikari Sushi"
              className="absolute inset-0 w-full h-full object-cover grayscale"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep/70 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5">
              <p className="font-display font-bold text-white text-lg">Rubens Silva</p>
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/70">Sushiman à frente do Hikari</p>
            </div>
          </div>
          <div className="chef-reveal lg:col-span-3">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-light">╱ Quem está na cozinha</span>
            <h3 className="font-display font-bold text-3xl sm:text-4xl text-ink mt-4 leading-tight">
              Um dos sushimen mais bem avaliados de Goiânia, agora em Uruaçu.
            </h3>
            <p className="text-muted text-base sm:text-lg mt-5 leading-relaxed max-w-xl">
              Antes de chegar ao Hikari, Rubens construiu reputação em Goiânia por técnica e
              apresentação. Hoje, cada prato que sai da cozinha carrega esse padrão — do corte
              ao ponto exato do maçarico.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   CountUp
---------------------------------------------------------------- */
function CountUp({ target, duration = 1800, suffix = '' }) {
  const [count, setCount] = useState(0)
  const elemRef = useRef(null)
  const startedRef = useRef(false)

  useEffect(() => {
    const el = elemRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true
            const startTime = performance.now()
            const animate = (now) => {
              const elapsed = now - startTime
              const progress = Math.min(elapsed / duration, 1)
              const eased = 1 - Math.pow(1 - progress, 3)
              setCount(Math.floor(target * eased))
              if (progress < 1) requestAnimationFrame(animate)
              else setCount(target)
            }
            requestAnimationFrame(animate)
          }
        })
      },
      { threshold: 0.35 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])

  return (
    <span ref={elemRef} className="tabular-nums">
      {count}
      {suffix}
    </span>
  )
}

/* ----------------------------------------------------------------
   Pillars
---------------------------------------------------------------- */
function Pillars() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const pillars = [
    {
      n: '01',
      title: 'Reputação',
      target: 5,
      suffix: ',0 ★',
      label: 'nota no Google',
      desc: 'Avaliado com nota máxima por quem já viveu a experiência Hikari — ambiente, atendimento e sabor unânimes.',
    },
    {
      n: '02',
      title: 'Cardápio',
      target: 60,
      suffix: '+',
      label: 'itens no cardápio',
      desc: 'Do sushi clássico às criações autorais do chef: uramakis, sashimis, temakis, pokes e pratos quentes.',
    },
    {
      n: '03',
      title: 'Comunidade',
      target: 2665,
      suffix: '+',
      label: 'seguidores no Instagram',
      desc: 'Uma comunidade crescente acompanhando de perto cada novidade do cardápio e do novo espaço em Uruaçu.',
    },
  ]

  return (
    <section id="sobre" ref={ref} className="relative py-28 sm:py-40 px-6 sm:px-10 lg:px-16 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[44rem] rounded-full bg-primary/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 sm:mb-24 transition-all duration-1000 ease-out ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="max-w-2xl">
            <span className="inline-block font-mono text-xs uppercase tracking-[0.3em] text-primary-light mb-5">
              ╱ Os números
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-ink leading-[1.05] tracking-tight">
              Os números por trás
              <span className="block font-serif italic font-medium text-primary-light">da experiência.</span>
            </h2>
          </div>
          <p className="text-muted text-lg leading-relaxed max-w-md lg:text-right">
            Nada de marketing vazio — só o que os clientes já confirmaram nas avaliações.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-divider rounded-5xl overflow-hidden border border-divider shadow-xl shadow-primary/5">
          {pillars.map((p, i) => (
            <article
              key={i}
              style={{ transitionDelay: visible ? `${i * 150}ms` : '0ms' }}
              className={`pillar-card relative bg-surface p-9 sm:p-12 group overflow-hidden transition-all duration-1000 ease-out ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <div className="flex items-center justify-between mb-10">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                  {p.n} / {p.title}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-primary/40 group-hover:bg-primary group-hover:scale-150 transition-all duration-500" />
              </div>

              <div className="flex items-end gap-1 leading-none">
                <span className="font-display font-bold text-[4.5rem] sm:text-[6rem] leading-[0.85] text-ink tabular-nums tracking-tight">
                  <CountUp target={p.target} duration={1800 + i * 200} suffix={p.suffix} />
                </span>
              </div>

              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary-light mt-5">{p.label}</p>
              <p className="text-muted text-[15px] mt-6 leading-relaxed max-w-xs">{p.desc}</p>

              <div className="absolute bottom-0 left-9 right-9 sm:left-12 sm:right-12 h-px bg-divider overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-transparent via-primary to-transparent"
                  style={{ animation: `pillar-sweep 4s ease-in-out ${i * 0.4}s infinite` }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes pillar-sweep {
          0%   { transform: translateX(-100%); }
          50%  { transform: translateX(100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  )
}

/* ----------------------------------------------------------------
   Protocol — sticky stack
---------------------------------------------------------------- */
function Protocol() {
  const containerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card')
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return
        gsap.to(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top top+=100',
            endTrigger: cards[cards.length - 1],
            end: 'top top+=120',
            scrub: 1,
          },
          scale: 0.92,
          filter: 'blur(6px) saturate(0.7)',
          opacity: 0.5,
          ease: 'none',
        })
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  const steps = [
    {
      num: '01',
      title: 'Escolha',
      tagline: 'Você escolhe.',
      text: 'Navegue pelo cardápio digital completo, com fotos e descrições de cada prato. Combos, uramakis assinados e pratos quentes — tudo em poucos cliques.',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80',
      alt: 'Seleção de sushi fresco',
      meta: 'Passo 1 / Escolher',
    },
    {
      num: '02',
      title: 'Preparo',
      tagline: 'O chef prepara.',
      text: 'Cada pedido é preparado na hora, com peixe fresco selecionado diariamente e finalização no maçarico quando o prato pede.',
      image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=1200&q=80',
      alt: 'Chef preparando sushi',
      meta: 'Passo 2 / Preparar',
    },
    {
      num: '03',
      title: 'Retirada ou Entrega',
      tagline: 'Você aproveita.',
      text: 'Peça para viagem, receba em casa por delivery ou aproveite o espaço novo do Hikari e viva a experiência completa à mesa.',
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1200&q=80',
      alt: 'Pratos de sushi servidos',
      meta: 'Passo 3 / Aproveitar',
    },
  ]

  return (
    <section id="como-funciona" ref={containerRef} className="relative px-4 sm:px-6 py-20">
      <div className="max-w-7xl mx-auto mb-16 px-2 sm:px-10">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-light">╱ Como funciona</span>
        <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.05] tracking-tight max-w-3xl">
          Do pedido
          <span className="block font-serif italic font-medium text-primary-light">à mesa.</span>
        </h2>
      </div>

      <div className="space-y-8">
        {steps.map((step, idx) => (
          <article
            key={idx}
            className="protocol-card sticky top-24 sm:top-28 mx-auto max-w-6xl bg-gradient-to-br from-surface to-background border border-divider rounded-6xl overflow-hidden shadow-2xl shadow-primary/10"
          >
            <div className="grid lg:grid-cols-5 gap-0 min-h-[60vh] lg:min-h-[70vh]">
              <div className="lg:col-span-3 p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted">{step.meta}</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-primary-light bg-primary/15 px-2.5 py-1 rounded-full">
                    Hikari Sushi
                  </span>
                </div>

                <div className="my-12">
                  <span className="font-display font-bold text-[7rem] sm:text-[10rem] leading-none text-primary/15 -mb-4 block">
                    {step.num}
                  </span>
                  <h3 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-ink leading-[1.02] tracking-tight">
                    {step.title}
                  </h3>
                  <p className="font-serif italic text-primary-light text-2xl sm:text-3xl mt-3">{step.tagline}</p>
                </div>

                <p className="text-muted text-base sm:text-lg leading-relaxed max-w-lg">{step.text}</p>
              </div>

              <div className="lg:col-span-2 relative overflow-hidden min-h-[300px] lg:min-h-full bg-deep">
                <img src={step.image} alt={step.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-deep/70 via-transparent to-deep/20" />
                <div className="absolute top-5 left-5 flex items-center gap-2 bg-black/70 backdrop-blur-sm rounded-full pl-3 pr-4 py-1.5 shadow-lg border border-white/10">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span className="font-mono text-[10px] uppercase tracking-widest text-white">Passo {step.num}</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   ServicesGrid — menu categories, dark tiles
---------------------------------------------------------------- */
function ServicesGrid() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.svc-tile', {
        scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.06,
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="cardapio" ref={ref} className="relative py-24 px-6 sm:px-10 lg:px-16 bg-deep text-white overflow-hidden rounded-t-6xl">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-14">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-light">╱ O cardápio completo</span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl mt-4 leading-[1.05] tracking-tight">
              Tudo o que
              <span className="block font-serif italic font-medium text-primary-light">o Hikari serve.</span>
            </h2>
          </div>
          <p className="text-white/60 max-w-md text-base leading-relaxed">
            Combos, pratos quentes, drinks autorais e muito mais. Veja o cardápio completo e faça seu pedido.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 rounded-4xl overflow-hidden">
          {MENU_CATEGORIES.map((svc, i) => {
            const Icon = svc.icon
            return (
              <div key={i} className="svc-tile group relative min-h-[19rem] p-7 sm:p-9 overflow-hidden">
                <img
                  src={svc.img}
                  alt={svc.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/70 to-deep/30 group-hover:from-deep/95 group-hover:via-deep/60 transition-colors duration-500" />
                <div className="relative flex flex-col justify-between h-full">
                  <div className="flex items-start justify-between">
                    <div className="h-12 w-12 rounded-2xl bg-primary/15 border border-primary/30 backdrop-blur-sm flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-500">
                      <Icon className="h-5 w-5 text-primary-light group-hover:text-white" strokeWidth={2} />
                    </div>
                    <span className="font-mono text-[10px] text-white/50 uppercase tracking-widest">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl mb-3">{svc.title}</h3>
                    <p className="text-white/70 text-sm leading-relaxed">{svc.text}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-14">
          <a
            href={ORDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white font-semibold px-8 py-4 rounded-full shadow-xl shadow-primary/30 uppercase tracking-wider text-sm"
          >
            Ver Cardápio e Fazer Pedido
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Trust Signals — real Google review quotes
---------------------------------------------------------------- */
function TrustSignals() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const badges = [
    {
      Icon: Star,
      title: '5,0 ★ no Google',
      text: '"Recomendo, é maravilhoso tudo, ambiente, atendimento e tudo uma delícia." — avaliação real no Google.',
    },
    {
      Icon: Award,
      title: 'Chef de Goiânia',
      text: 'Um dos sushimen mais renomados de Goiânia escolheu Uruaçu para trazer o Hikari e liderar a cozinha.',
    },
    {
      Icon: ShieldCheck,
      title: 'Ambiente impecável',
      text: '"A limpeza e organização do restaurante é maravilhosa." — avaliação real no Google.',
    },
  ]

  return (
    <section id="avaliacoes" ref={ref} className="relative py-14 sm:py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-light">╱ Por que confiar</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-ink mt-3 tracking-tight">
            Mais que um jantar.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {badges.map(({ Icon, title, text }, i) => (
            <div
              key={i}
              style={{ transitionDelay: visible ? `${i * 120}ms` : '0ms' }}
              className={`bg-surface border border-divider rounded-4xl p-6 hover:border-primary/40 transition-all duration-700 ease-out shadow-sm ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <Icon className="h-6 w-6 text-primary mb-3" strokeWidth={1.8} />
              <h3 className="font-display font-bold text-lg text-ink mb-1.5">{title}</h3>
              <p className="text-muted text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href={ORDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-full shadow-xl shadow-primary/30 uppercase tracking-wider text-sm"
          >
            Fazer Meu Pedido
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Menu Highlights — replaces the old "Vamos combinar sua mesa?" section
   Reference: image2 (FEATURES icon row / MENU HIGHLIGHTS dish grid)
---------------------------------------------------------------- */
function MenuHighlights() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.highlight-feature', {
        scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
      })
      gsap.from('.highlight-dish', {
        scrollTrigger: { trigger: ref.current, start: 'top 75%', once: true },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  const features = [
    { icon: Waves, title: 'Peixe Selecionado', text: 'Seleção diária dos melhores cortes de salmão e peixes brancos.' },
    { icon: UtensilsCrossed, title: 'Técnica do Chef', text: 'Cada corte e cada selagem seguem o padrão de precisão de Rubens Silva.' },
    { icon: Sparkles, title: 'Sabores Autorais', text: 'Criações exclusivas que unem tradição japonesa e toque contemporâneo.' },
  ]

  const dishes = [
    { img: '/img/dish-uramaki.png', name: 'Uramaki Sendai', desc: 'Salmão flambado, avocado e skin crocante', price: 'R$ 64,90' },
    { img: '/img/dish-sashimi.png', name: 'Seleção de Sashimis', desc: 'Cortes tradicionais preparados na hora', price: 'a partir de R$ 37,90' },
    { img: '/img/dish-hotroll.png', name: 'Big Hot Roll', desc: 'Empanado crocante com recheio cremoso', price: 'R$ 52,90' },
  ]

  return (
    <section id="destaques" ref={ref} className="relative py-24 sm:py-32 px-6 sm:px-10 lg:px-16 bg-deep text-white overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-15" />
      <div className="absolute -top-20 -left-20 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-light">╱ O padrão Hikari</span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl mt-4 leading-[1.05] tracking-tight">
            Por que pedir
            <span className="block font-serif italic font-medium text-primary-light">no Hikari.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-20">
          {features.map((f, i) => (
            <div
              key={i}
              className="highlight-feature bg-white/[0.03] border border-white/10 rounded-4xl p-7 text-center hover:border-primary/40 transition-colors"
            >
              <f.icon className="h-7 w-7 text-primary-light mx-auto mb-4" strokeWidth={1.8} />
              <h3 className="font-display font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-white/55 text-sm leading-relaxed">{f.text}</p>
            </div>
          ))}
        </div>

        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-light">╱ Destaques do cardápio</span>
          <h3 className="font-display font-bold text-3xl sm:text-4xl mt-4 tracking-tight">Alguns dos favoritos.</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {dishes.map((d, i) => (
            <div key={i} className="highlight-dish group relative rounded-4xl overflow-hidden border border-white/10 aspect-[4/5] bg-surface">
              <img
                src={d.img}
                alt={d.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h4 className="font-display font-bold text-xl">{d.name}</h4>
                <p className="text-white/60 text-sm mt-1">{d.desc}</p>
                <p className="font-mono text-xs uppercase tracking-widest text-primary-light mt-3">{d.price}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <a
            href={ORDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white font-semibold px-8 py-4 rounded-full shadow-xl shadow-primary/30 uppercase tracking-wider text-sm"
          >
            Ver Cardápio Completo
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Footer
---------------------------------------------------------------- */
function Footer() {
  const isOpen = useIsOpenNow()

  return (
    <footer className="relative bg-deep text-white rounded-t-6xl mt-12 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-15" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[40rem] rounded-full bg-primary/20 blur-3xl" />

      <div className="relative px-6 sm:px-10 lg:px-16 pt-20 pb-10 max-w-7xl mx-auto">
        <div className="border-b border-white/10 pb-12 mb-12">
          <h2 className="font-display font-bold text-5xl sm:text-7xl md:text-8xl leading-[0.92] tracking-tight">
            Experiência japonesa
            <span className="font-serif italic font-medium text-primary-light block">de alto padrão.</span>
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mt-8 gap-6">
            <p className="text-white/50 max-w-md">Hikari Sushi — Setor Sul, Uruaçu, GO. Delivery e refeição no local.</p>
            <a
              href={ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-full self-start sm:self-auto uppercase tracking-wide text-sm"
            >
              Fazer Meu Pedido
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <LogoMark size={36} />
              <span className="font-display font-bold text-lg">Hikari Sushi</span>
            </div>
            <p className="font-serif italic text-white/70 text-lg max-w-xs">
              Qualidade e precisão em cada detalhe.
            </p>
            <p className="text-white/40 text-xs mt-6">CNPJ 47.242.271/0001-17</p>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-light mb-4">Cardápio</p>
            <ul className="space-y-2.5">
              {MENU_CATEGORIES.slice(0, 4).map((s, i) => (
                <li key={i}>
                  <a href="#cardapio" className="text-white/65 hover:text-primary-light transition text-sm">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-light mb-4">Hikari</p>
            <ul className="space-y-2.5">
              <li><a href="#chef" className="text-white/65 hover:text-primary-light transition text-sm">O Chef</a></li>
              <li><a href="#como-funciona" className="text-white/65 hover:text-primary-light transition text-sm">Como Funciona</a></li>
              <li><a href="#avaliacoes" className="text-white/65 hover:text-primary-light transition text-sm">Avaliações</a></li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-light mb-4">Contato</p>
            <ul className="space-y-3">
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/65 hover:text-primary-light transition text-sm">
                  <Phone className="h-3.5 w-3.5 shrink-0" /> {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/65 hover:text-primary-light transition text-sm">
                  <InstagramIcon className="h-3.5 w-3.5 shrink-0" /> @hikar.isushi
                </a>
              </li>
              <li>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/65 hover:text-primary-light transition text-sm">
                  <MapPin className="h-3.5 w-3.5 shrink-0" /> {ADDRESS}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              {isOpen && <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping" />}
              <span className={`relative h-2 w-2 rounded-full ${isOpen ? 'bg-emerald-400' : 'bg-white/30'}`} />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/60">
              {isOpen ? 'Aceitando pedidos agora' : 'Todos os dias · 18h às 23h'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-white/50 text-xs font-mono">
            <Link to="/privacidade" className="hover:text-primary-light transition">Privacidade</Link>
            <Link to="/termos" className="hover:text-primary-light transition">Termos</Link>
            <span>© 2026 Hikari Sushi</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ----------------------------------------------------------------
   App
---------------------------------------------------------------- */
export default function App() {
  useEffect(() => {
    const t1 = setTimeout(() => ScrollTrigger.refresh(), 200)
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 1000)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  return (
    <div className="relative">
      <div className="noise-overlay" />
      <Navbar />
      <main>
        <Hero />
        <ChefSpotlight />
        <Pillars />
        <Protocol />
        <ServicesGrid />
        <TrustSignals />
        <MenuHighlights />
      </main>
      <Footer />
    </div>
  )
}
