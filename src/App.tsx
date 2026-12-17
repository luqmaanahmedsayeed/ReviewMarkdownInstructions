import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

const projects = [
  { id: 'common-ground', number: '01', name: 'Common Ground', category: 'Hospitality Identity & Digital Experience', tags: ['Identity', 'Digital'], alt: 'Golden pasta lifted above a ceramic bowl against torn vermilion paper', intro: 'Common Ground explores how a contemporary hospitality identity can make ordinary moments of gathering feel meaningful.', idea: 'Set the table, not the stage.', blurb: 'A warm, open invitation to pull up a chair.', color: 'bg-red', crop: 'aspect-[1.08] rounded-t-[34%]' },
  { id: 'playform', number: '02', name: 'Playform', category: 'Sports Culture & Digital Campaign', tags: ['Digital', 'Motion', 'Campaigns'], alt: 'A skateboarder mid-air above concrete and a vermilion diagonal', intro: 'Playform is a street-sports campaign concept about the pleasure of moving on your own terms.', idea: 'Make room for the unplanned.', blurb: 'Movement without a rulebook.', color: 'bg-gold', crop: 'aspect-[1.3] [clip-path:polygon(0_0,100%_0,100%_100%,0_88%)]' },
  { id: 'noon-objects', number: '03', name: 'Noon Objects', category: 'Product Design & E-commerce', tags: ['Identity', 'Digital'], alt: 'Sculptural sand-colored ceramic vessel on deep blue', intro: 'Noon Objects is a design-led retail concept celebrating useful things and thoughtful material choices.', idea: 'Make the ordinary worth a second look.', blurb: 'Everyday objects, seen in a different light.', color: 'bg-blue', crop: 'aspect-[.94] [clip-path:polygon(0_0,100%_0,100%_100%,0_90%)]' },
]
const filters = ['All', 'Identity', 'Digital', 'Motion', 'Campaigns']
const services = [
  ['Brand Strategy & Identity', 'Find the idea worth owning, then give it a voice and a visual system that can grow with you.', 'Positioning · Naming · Visual identity'],
  ['Digital Experiences', 'Build useful, surprising digital places where the character of the brand is felt in every detail.', 'Websites · E-commerce · Interfaces'],
  ['Creative Development', 'Make the technically ambitious feel effortless, from an editorial site to a custom interactive world.', 'Prototyping · Front-end · Creative code'],
  ['Motion & Interaction', 'Give an identity a recognizable way to move. Make feedback feel immediate, legible and alive.', 'Motion systems · Microinteractions · Prototypes'],
  ['Campaigns & Art Direction', 'Create an image-led idea with enough character to travel between screens, print and public space.', 'Campaign concepts · Image direction · Editorial'],
]
const steps = [
  ['Discover', 'Understand the business, audience, opportunity and problem.', 'Ask sharper questions before reaching for the sketchbook.'],
  ['Define', 'Establish the strategy, direction and experience architecture.', 'Decide what matters, who it matters to, and what we can leave out.'],
  ['Create', 'Develop the identity, interface, visual system and interactions.', 'See ideas at real size, in motion, and on the devices people use.'],
  ['Deliver', 'Refine, test, document and prepare the experience for launch.', 'Hand over a system that can be used, understood and evolved.'],
]
const nav = [['Work', '/work'], ['Capabilities', '/#capabilities'], ['Studio', '/studio'], ['Contact', '/contact']]
const path = window.location.pathname.replace(/\/+$/, '') || '/'
const wrap = 'px-gutter'
const section = 'px-gutter py-18 md:py-26 lg:py-32'
const h2 = 'font-display text-[clamp(3.15rem,7.5vw,8rem)] leading-[.89] font-bold tracking-[-.075em]'
const input = 'w-full min-h-11 border border-ink/35 bg-paper/55 px-3 py-2 text-ink placeholder:text-ink/70 aria-invalid:border-red'
const underline = 'underline underline-offset-5 decoration-1 hover:decoration-2'
const redType = 'text-ink [text-shadow:1px_1px_0_var(--color-red),2px_2px_0_var(--color-red)] md:[text-shadow:2px_2px_0_var(--color-red),4px_4px_0_var(--color-red)]'

function Icon({ type = 'right' }: { type?: 'right' | 'up' | 'diagonal' | 'down' | 'back' }) {
  const paths = { right: 'M3 8h10m-4-4 4 4-4 4', up: 'M8 13V3m-4 4 4-4 4 4', diagonal: 'M4 12l8-8M5 4h7v7', down: 'M8 3v10m-4-4 4 4 4-4', back: 'M13 8H3m4 4-4-4 4-4' }
  return <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 16 16" fill="none"><path d={paths[type]} stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" /></svg>
}
function Star({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 100 100" className={className}><path d="M50 4v92M4 50h92M17 17l66 66m0-66L17 83" stroke="currentColor" strokeWidth="11" /></svg>
}
function Scribble({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 210 30" fill="none"><path d="M3 9c57-7 134-6 202 4-43-1-83 1-113 6 34-2 75 0 107 8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
}
function PaperArrow({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 100 115" fill="none"><path d="M81 5C95 54 61 91 13 98m17-16-19 17 22 9" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
}
function Note({ children, className = '' }: { children: ReactNode, className?: string }) {
  return <span className={`font-mono text-xs leading-normal uppercase tracking-[.13em] ${className}`}>{children}</span>
}
function Button({ href, children, kind = 'ink', arrow = 'right' }: { href: string, children: ReactNode, kind?: 'ink' | 'light' | 'outline', arrow?: 'right' | 'diagonal' }) {
  const skin = kind === 'light' ? 'bg-paper text-ink hover:bg-gold' : kind === 'outline' ? 'border border-current hover:bg-gold hover:text-ink' : 'bg-ink text-paper hover:bg-blue'
  return <a href={href} className={`inline-flex min-h-11 items-center justify-center gap-3 rounded-full px-5 py-2 text-sm font-semibold transition-colors ${skin}`}>{children}<Icon type={arrow} /></a>
}
function Art({ name, alt, className = '', eager = false }: { name: string, alt: string, className?: string, eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed ? <div role={alt ? 'img' : undefined} aria-label={alt || undefined} className={`grid place-items-center overflow-hidden bg-blue text-gold ${className}`}><Star className="size-[32%] max-w-36" /></div> : <img src={`/art/${name}.webp`} alt={alt} className={`object-cover ${className}`} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
}
function Logo() {
  return <a href="/" className="inline-flex min-h-11 shrink-0 items-center text-[1.45rem] font-extrabold tracking-[-.09em]" aria-label="Odd Form home">ODD FORM<span className="ml-0.5 self-center -translate-y-1.5 text-xs tracking-normal">®</span></a>
}
function Header() {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const first = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    if (!open) return
    first.current?.focus()
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); trigger.current?.focus() }
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])
  const current = (href: string) => href === '/work' && path.startsWith('/work') || href === path
  return <header id="top" className="sticky top-0 z-40 border-b border-ink/20 bg-paper bg-[url('/art/paper.png')]">
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:bg-gold focus:p-3">Skip to content</a>
    <div className={`${wrap} relative flex h-[4.35rem] items-center justify-between gap-5 md:h-[5rem]`}>
      <Logo />
      <nav aria-label="Main" className="hidden items-center gap-6 md:flex lg:gap-9">
        {nav.map(([label, href]) => <a className={`inline-flex min-h-11 items-center text-sm font-semibold hover:underline hover:underline-offset-5 ${current(href) ? 'underline underline-offset-5' : ''}`} key={href} href={href} aria-current={current(href) ? 'page' : undefined}>{label}</a>)}
      </nav>
      <div className="hidden md:block"><Button href="/contact">Let’s talk</Button></div>
      <button ref={trigger} type="button" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)} className="min-h-11 min-w-22 rounded-full bg-ink px-4 text-sm font-semibold text-paper md:hidden">{open ? 'Close ×' : 'Menu +'}</button>
      <nav id="mobile-nav" aria-label="Mobile" inert={!open} className={`absolute inset-x-0 top-full grid origin-top gap-1 border-y border-ink bg-paper bg-[url('/art/paper.png')] px-gutter py-5 transition-[opacity,transform,visibility] duration-200 ease-print md:hidden ${open ? 'visible scale-y-100 opacity-100' : 'invisible scale-y-95 opacity-0'}`}>
        {nav.map(([label, href], i) => <a ref={i === 0 ? first : undefined} key={href} onClick={() => setOpen(false)} href={href} aria-current={current(href) ? 'page' : undefined} className={`flex min-h-12 items-center justify-between border-b border-ink/20 font-display text-2xl font-bold ${current(href) ? 'underline' : ''}`}>{label}<Icon type="diagonal" /></a>)}
      </nav>
    </div>
  </header>
}
function Footer() {
  return <footer className={`${wrap} border-t border-ink bg-paper bg-[url('/art/paper.png')] py-10`} id="footer">
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto]">
      <div><Logo /><p className="mt-2 max-w-65 text-sm">An independent creative technology studio.</p></div>
      <nav aria-label="Footer" className="flex flex-wrap items-start gap-x-5">{nav.map(([label, href]) => <a key={href} href={href} className={`inline-flex min-h-11 items-center text-sm ${underline}`}>{label}</a>)}<a className={`inline-flex min-h-11 items-center text-sm ${underline}`} href="/brief">Creative brief</a></nav>
      <div><a className={`inline-flex min-h-11 items-center text-sm ${underline}`} href="mailto:hello@oddform.example">hello@oddform.example</a><p className="text-sm">Fictional email address</p><a className={`inline-flex min-h-11 items-center text-sm ${underline}`} href="/studio#field-notes">Studio notes ↗</a></div>
    </div>
    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink/30 pt-3"><Note>© {new Date().getFullYear()} ODD FORM® / Independent by design</Note><a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0 }); document.querySelector<HTMLAnchorElement>('header a[aria-label="Odd Form home"]')?.focus({ preventScroll: true }) }} className={`inline-flex min-h-11 items-center gap-2 text-sm font-semibold ${underline}`}>Back to top <Icon type="up" /></a></div>
  </footer>
}

function ProjectCard({ project, index }: { project: typeof projects[number], index: number }) {
  return <article style={{ animationDelay: `${index * 55}ms` }} className={`min-w-0 animate-print ${index === 1 ? 'md:mt-17' : index === 2 ? 'md:mt-5' : ''}`}>
    <a href={`/work/${project.id}`} className="group block">
      <div className={`relative overflow-hidden ${project.crop} ${project.color}`}>
        <Art name={project.id} alt={project.alt} className={`size-full transition-transform duration-500 ease-print group-hover:scale-[1.04] ${project.id === 'playform' ? 'object-top' : ''}`} />
      </div>
      <div className="relative mt-3 flex justify-between gap-3 border-t border-ink pt-3">
        <div><Note>/{project.number} · Concept project</Note><h3 className="mt-2 font-display text-[clamp(1.9rem,3vw,3.15rem)] leading-none font-bold tracking-[-.06em]">{project.name}</h3><p className="mt-2 text-sm font-semibold">{project.category}</p><p className="mt-1 text-sm">{project.blurb}</p></div>
        <span className="mt-1 grid size-11 shrink-0 place-items-center rounded-full border border-ink transition-colors group-hover:bg-ink group-hover:text-paper"><Icon type="diagonal" /></span>
      </div>
    </a>
  </article>
}
function ProjectGrid({ items }: { items: typeof projects }) {
  return <div className={`grid gap-x-6 gap-y-12 md:gap-x-8 ${items.length === 1 ? 'max-w-[30rem]' : items.length === 2 ? 'max-w-[63rem] sm:grid-cols-2' : 'sm:grid-cols-2 md:grid-cols-3'}`}>{items.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div>
}
function Capabilities() {
  return <section id="capabilities" className={`${section} grid gap-10 border-y border-ink bg-blue text-paper lg:grid-cols-[.9fr_1.1fr] lg:gap-16`}>
    <div><Note>03 / Capabilities</Note><h2 className={`${h2} mt-7`}>Think clear.<br /><em className="text-gold">Make bold.</em></h2><p className="mt-6 max-w-72">Five disciplines. One connected way to make ideas real.</p></div>
    <div>{services.map(([name, detail, scope], index) => <details key={name} name="services" open={index === 0 || undefined} className="group border-b border-paper/55 first:border-t">
      <summary className="flex min-h-16 list-none items-center gap-4 py-3 [&::-webkit-details-marker]:hidden"><Note className="shrink-0">0{index + 1}</Note><span className="flex-1 font-display text-[clamp(1.35rem,3vw,2.35rem)] leading-tight tracking-[-.035em]">{name}</span><span className="text-2xl transition-transform group-open:rotate-45" aria-hidden="true">+</span></summary>
      <div className="animate-print pb-5 pl-8"><p className="max-w-lg">{detail}</p><p className="mt-2 text-sm font-medium text-gold">{scope}</p></div>
    </details>)}</div>
  </section>
}
function Process() {
  const [active, setActive] = useState(0)
  return <section id="process" className={`${section} grid gap-10 lg:grid-cols-[1.03fr_.97fr] lg:gap-20`}>
    <div><Note>04 / Process</Note><h2 className={`${h2} mt-7`}>From what if<br />to <em className="text-blue">what’s next.</em></h2><div className="relative mt-8 hidden aspect-[2.2] overflow-hidden bg-gold text-ink lg:block"><div className="absolute inset-0 bg-[url('/art/paper.png')]" /><span className="absolute start-6 top-5 font-mono text-xs uppercase">A question is a starting point.</span><span className="absolute right-8 bottom-0 rotate-12 font-display text-[clamp(8rem,18vw,18rem)] leading-[.75] tracking-[-.13em]" aria-hidden="true">?!</span></div></div>
    <div className="self-end">{steps.map(([name, short, detail], index) => <div className="border-b border-ink first:border-t" key={name}>
      <button type="button" aria-expanded={active === index} aria-controls={`process-${index}`} onClick={() => setActive(active === index ? -1 : index)} className="flex min-h-16 w-full items-center gap-4 py-3 text-left hover:text-blue"><span className={`grid size-10 shrink-0 place-items-center rounded-full border border-ink ${active === index ? 'bg-gold' : ''}`}><Note>0{index + 1}</Note></span><span className="flex-1 font-display text-3xl font-bold tracking-[-.06em]">{name}</span><Icon type={active === index ? 'up' : 'down'} /></button>
      <div id={`process-${index}`} hidden={active !== index} className="animate-print pb-5 pl-14"><p className="font-semibold">{short}</p><p className="mt-1 text-sm">{detail}</p></div>
    </div>)}</div>
  </section>
}
function Closing() {
  return <section className={`${section} relative isolate overflow-hidden border-t border-ink bg-gold bg-[url('/art/paper.png')]`}>
    <Star className="pointer-events-none absolute -right-12 -bottom-22 -z-10 w-[min(42vw,30rem)] rotate-12 text-ink" />
    <Note>06 / An open invitation</Note><h2 className={`${h2} mt-7`}>Got something<br /><em>good brewing?</em></h2><p className="mt-6 max-w-55 sm:max-w-none">Tell us the idea. We’ll help you make something of it.</p><div className="mt-6"><Button href="/contact">Let’s talk</Button></div>
  </section>
}
function Home() {
  return <>
    <section className="relative isolate overflow-hidden border-b border-ink/35 lg:min-h-[min(780px,calc(100svh-5rem))]">
      <div className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[59%] md:block">
        <Art name="hero" eager alt="" className="size-full object-right-top mix-blend-multiply" />
        <div className="absolute inset-y-0 left-0 w-[21%] bg-paper [mask-image:linear-gradient(90deg,#000,transparent)]" />
      </div>
      <div className={`${wrap} relative pt-12 md:pt-20 lg:pt-[clamp(4.5rem,10vh,8.5rem)]`}>
        <div className="mb-6 flex items-center gap-3 md:mb-8"><span className="size-2 rounded-full bg-blue" /><Note className="animate-type">Independent creative technology studio</Note></div>
        <h1 className="font-display text-[clamp(2.95rem,14.7vw,6.5rem)] leading-[.82] font-extrabold tracking-[-.082em] md:text-[clamp(4.5rem,8.35vw,9.75rem)]">
          <span className="block">GOOD IDEAS</span><span className="block">DON’T SIT</span><span className="relative inline-block pr-[.12em] pb-[.06em] text-blue italic">STILL.<Scribble className="absolute -bottom-[.12em] left-[9%] w-[97%] -rotate-3 text-ink" /></span>
        </h1>
        <p className="mt-8 max-w-[24rem] text-[clamp(1rem,1.45vw,1.25rem)] leading-snug font-medium md:max-w-[min(38vw,25rem)]">We build identities, digital experiences and interactive worlds for brands ready to be remembered.</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2"><Button href="/work">Explore our work</Button><a href="/contact" className={`inline-flex min-h-11 items-center gap-1 text-sm font-semibold ${underline}`}>Start a project <Icon type="diagonal" /></a></div>
      </div>
      <div className="relative mt-5 h-[100vw] max-h-[34rem] overflow-hidden md:hidden">
        <Art name="hero" eager alt="" className="size-full object-[right_36%] mix-blend-multiply" />
      </div>
      <div aria-hidden="true" className="absolute right-[4.5%] bottom-[18%] hidden -rotate-9 rounded-[42%_49%_38%_42%] bg-paper px-5 py-4 font-display text-[clamp(1rem,1.7vw,1.7rem)] leading-[.95] font-bold italic shadow-none lg:block">Make it<br />feel like<br />something.</div>
      <a href="#intro" className={`${wrap} relative mt-5 flex min-h-13 w-fit items-center gap-2 text-sm font-medium md:mt-10 md:mb-4 lg:mt-12`}><Icon type="down" /> Scroll to explore</a>
      <Note className="absolute right-gutter bottom-4 hidden bg-paper px-2.5 py-1.5 md:block">FIG. 01 / IN MOTION</Note>
    </section>
    <section id="intro" className="grid items-stretch border-b border-ink/30 md:grid-cols-[.85fr_1.15fr]">
      <div className={`${wrap} py-16 md:pr-4 md:py-22 lg:py-28`}><Note>01 / The studio</Note><h2 className={`${h2} mt-6`}>We make<br /><em className="text-blue">things move.</em></h2><p className="mt-7 max-w-85">From the first strategic question to the final interaction, we combine clarity, curiosity and craft to create digital experiences with a point of view.</p><a href="/studio" className={`mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold ${underline}`}>Meet the studio <Icon /></a></div>
      <Art name="studio" alt="Brutalist architecture cut from gray print with a gold sun and blue paper" className="min-h-64 w-full mix-blend-multiply md:h-full" />
    </section>
    <section className={section} id="selected-work">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-6 md:mb-15"><div><Note>02 / The portfolio</Note><h2 className={`${h2} mt-6`}>Selected <em className="text-blue">work.</em></h2></div><Button href="/work" kind="outline">View the work index</Button></div>
      <ProjectGrid items={projects} />
    </section>
    <Capabilities /><Process />
    <section className="relative isolate grid overflow-hidden border-y border-ink bg-ink text-paper md:grid-cols-[1.1fr_.9fr]">
      <div className={`${wrap} relative z-10 py-16 md:py-24 md:pr-0`}><Note>05 / A small manifesto</Note><h2 className={`${h2} mt-7`}>We believe<br />the internet<br />can feel a little<br />more <em className="text-gold">human.</em></h2><p className="mt-7 max-w-[34rem]">Not everything needs to look the same. Not every interaction needs to feel predictable. We believe in thoughtful ideas, brave design and digital experiences that leave something behind.</p></div>
      <Art name="manifesto" alt="" className="h-88 w-full object-[center_38%] md:absolute md:inset-y-0 md:right-0 md:h-full md:w-[47%] md:[clip-path:polygon(19%_0,100%_0,100%_100%,0_100%)]" />
    </section>
    <Closing />
  </>
}
function Work() {
  const [filter, setFilter] = useState('All')
  const filtered = projects.filter((item) => filter === 'All' || item.tags.includes(filter))
  return <><section className={`${section} relative overflow-hidden pt-12 md:pt-15 lg:pt-16`}>
    <div className="flex flex-wrap items-end justify-between gap-8">
      <div><Note>02 / Work index</Note><h1 className={`${h2} mt-6`}>Selected<br /><em className="text-blue">Experiments.</em></h1><Scribble className="ml-[14%] mt-3 w-28 -rotate-10 md:w-42" /></div>
      <div className="relative pb-1"><Star className="absolute -top-11 left-1 hidden size-8 -rotate-12 md:block" /><div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">{filters.map((label) => <button key={label} type="button" aria-pressed={filter === label} onClick={() => setFilter(label)} className={`min-h-11 rounded-full border border-ink px-4 text-sm font-semibold transition-colors ${filter === label ? 'bg-ink text-paper' : 'hover:bg-gold'}`}>{label}</button>)}</div></div>
    </div>
    <div className="mt-8 grid gap-7 lg:grid-cols-[.21fr_1fr] lg:gap-9">
      <div className="border-t border-ink pt-4 lg:mt-14"><p className="max-w-44 text-lg leading-tight font-semibold">Creative projects for a curious world.</p><p className="mt-4 text-sm" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'concept project' : 'concept projects'}</p></div>
      <ProjectGrid items={filtered} />
    </div>
  </section><Closing /></>
}
function CaseStudy({ project }: { project: typeof projects[number] }) {
  const common = project.id === 'common-ground'
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  const play = project.id === 'playform'
  const [scene, setScene] = useState(0)
  return <>
    <section className={`${wrap} relative isolate overflow-hidden border-b border-ink/35 pt-5 pb-12 md:pb-17 lg:pb-22`}>
      <a href="/work" className={`relative inline-flex min-h-11 items-center gap-2 text-sm font-semibold ${underline}`}><Icon type="back" /> Back to work</a>
      <div className="mt-6 grid items-center gap-8 md:grid-cols-[.85fr_1.15fr] lg:gap-13">
        <div><Note>{project.number} / Concept project</Note><h1 className={`${h2} mt-4 !text-[clamp(3.45rem,8.8vw,9.25rem)]`}>{project.name}</h1><p className="mt-5 text-lg font-semibold">{project.category}</p><p className="mt-6 max-w-[26rem]">{project.intro}</p><a href="#project-story" className={`mt-5 inline-flex min-h-11 items-center gap-3 text-sm font-semibold ${underline}`}>{common ? 'The creative challenge' : 'The concept'}<Icon type="down" /></a></div>
        <div className="relative isolate lg:mr-6"><div className={`absolute inset-0 -z-10 -rotate-5 ${project.color}`} /><Art name={project.id} alt={project.alt} eager className="aspect-[1.15] w-full [clip-path:polygon(0_4%,83%_0,100%_91%,8%_100%)]" />{common && <span aria-hidden="true" className="absolute -right-3 top-0 rotate-7 bg-paper px-3 py-2 font-display text-lg leading-none font-bold italic sm:text-2xl">Good food.<br />Better company.</span>}</div>
      </div>
    </section>
    <section id="project-story" className={`${section} grid gap-8 md:grid-cols-[.37fr_1fr] lg:gap-16`}>
      <aside className="self-start md:sticky md:top-28"><Note>{project.number} / Creative direction</Note><p className="mt-2 text-sm">{project.category}</p></aside>
      <div><h2 className={`${h2} !text-[clamp(2.8rem,6vw,6.7rem)]`}>{project.idea}</h2><div className="mt-8 grid gap-8 sm:grid-cols-2">
        <div><h3 className="text-lg font-bold">The challenge</h3><p className="mt-2">{common ? 'Hospitality can look polished online and still feel impersonal. How could the identity welcome someone before they’ve even walked through the door?' : play ? 'Sports campaigns often tell people what excellence should look like. Playform asks what changes when the camera follows the people who skate for the fun of it.' : 'Product grids tend to flatten everything into specifications. Noon asks how an online shop might give everyday objects the presence they have in a real room.'}</p></div>
        <div><h3 className="text-lg font-bold">The direction</h3><p className="mt-2">{common ? 'Build the language around an invitation. Shared plates, conversational copy and oversized type make the experience generous without getting formal.' : play ? 'Use concrete textures, abrupt diagonal crops and a bright signal red. Let cuts follow changes in direction rather than a rigid beat.' : 'Treat the catalogue like a daylight study. Isolate silhouettes against ultramarine and let texture, scale and material do the selling.'}</p></div>
      </div></div>
    </section>
    {common ? <>
      <figure className="relative isolate bg-ink"><Art name="table" alt="Friends share dinner in the light of tall industrial windows" className="max-h-[44rem] min-h-66 w-full" /><figcaption className="absolute bottom-4 left-gutter bg-paper px-3 py-2"><Note>Fig. 01 / A place at the table</Note></figcaption></figure>
      <section className={`${section} grid gap-10 md:grid-cols-[1.06fr_.94fr]`}><div><Note>02 / Identity system</Note><h2 className={`${h2} mt-6 !text-[clamp(2.85rem,6vw,6.1rem)]`}>Warmth, in <em className="text-blue">print.</em></h2><p className="mt-6 max-w-lg">A generous serif gives the wordmark the warmth of a handwritten invitation. The small, square-set sans keeps menus useful. Vermilion announces; warm paper makes space; ink grounds the plate.</p></div><div className="flex min-h-60 flex-col overflow-hidden border border-ink"><div className="grid flex-1 place-items-center bg-red px-4 py-8 text-center font-display text-[clamp(2.4rem,5vw,5rem)] leading-none font-bold tracking-[-.07em]">Common Ground</div><div className="grid grid-cols-3 border-t border-ink">{[['Vermilion','bg-red'],['Warm paper','bg-paper'],['Ink','bg-ink text-paper']].map(([label, skin]) => <span key={label} className={`${skin} px-2 py-4 text-center text-sm font-semibold`}>{label}</span>)}</div></div></section>
      <section className={`${section} grid gap-10 bg-blue text-paper lg:grid-cols-[.64fr_1.36fr]`}><div><Note>03 / Interface & motion</Note><h2 className={`${h2} mt-6 !text-[clamp(2.85rem,6vw,6.1rem)]`}>An open <em className="text-gold">invitation.</em></h2><p className="mt-6 max-w-90">Try the two states of the concept site. The same frame shifts from a welcome to the evening menu, so atmosphere never gets in the way of finding the food.</p></div>
        <div className="border border-ink bg-paper p-3 text-ink sm:p-5"><div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink"><span className="font-display text-lg font-bold">Common Ground</span><div role="group" aria-label="Interface preview state" className="flex gap-3">{['Welcome', 'Menu'].map((label, i) => <button key={label} className={`min-h-11 px-2 text-sm font-semibold ${scene === i ? 'underline underline-offset-4' : ''}`} aria-pressed={scene === i} onClick={() => setScene(i)}>{label}</button>)}</div></div>
          <div key={scene} className="grid min-h-58 animate-print items-center gap-4 p-4 sm:grid-cols-2 sm:p-7">{scene === 0 ? <><p className="font-display text-4xl leading-none font-bold tracking-tight">Good food.<br />Better company.</p><Art name="common-ground" alt={project.alt} className="aspect-[1.4] w-full" /></> : <><p className="font-display text-4xl leading-none font-bold tracking-tight">Tonight’s table.</p><ul className="space-y-3 text-sm">{['01 / Bread, cultured butter', '02 / Tagliatelle, wild greens', '03 / Olive oil cake'].map(dish => <li className="border-b border-ink/30 pb-2" key={dish}>{dish}</li>)}</ul></>}</div>
        </div>
      </section>
    </> : <section className={`${section} ${play ? 'bg-red text-ink' : 'bg-blue text-paper'} grid items-center gap-9 sm:grid-cols-2`}><div><Note>02 / Design language</Note><h2 className={`${h2} mt-6 !text-[clamp(2.8rem,6vw,6.2rem)]`}>{play ? 'A cut with momentum.' : 'Light is a material.'}</h2><p className="mt-6 max-w-md">{play ? 'Stills document the moment before landing. In motion, the poster system would hold on that instant, then cut sharply to the next rider, passing the energy between people.' : 'Each product entry pairs a strong silhouette with close material studies. The system alternates blue and warm paper to give viewers a sense of walking around a real object.'}</p></div><Art name={project.id} alt={project.alt} className="aspect-[1.3] w-full" /></section>}
    <section className={`${section} grid items-end gap-8 sm:grid-cols-[1fr_auto]`}><div><Note>{common ? '04 / Closing notes' : '03 / Closing notes'}</Note><h2 className={`${h2} mt-5 !text-[clamp(2.65rem,5.5vw,5.7rem)]`}>{common ? 'Always room for one more.' : play ? 'The street sets the pace.' : 'Look a little longer.'}</h2><p className="mt-4 max-w-xl">A fictional concept by ODD FORM®, developed to explore how a clear idea carries across formats.</p></div><Button href={`/work/${next.id}`} kind="outline" arrow="diagonal">Next: {next.name}</Button></section>
  </>
}
function Studio() {
  return <>
    <section className={`${wrap} grid items-center gap-8 overflow-hidden border-b border-ink/35 py-14 md:grid-cols-[.9fr_1.1fr] md:pr-0 lg:py-0`}>
      <div className="relative z-10 lg:py-20"><Note>04 / The studio</Note><h1 className={`${h2} mt-6 !text-[clamp(3.7rem,8vw,9rem)]`}>A little <em className="text-blue">odd.</em><br />A lot<br />intentional.</h1><p className="mt-6 max-w-83">We’re ODD FORM® — an independent creative technology studio working where strategy, graphic design and the web meet.</p><a href="#field-notes" className={`mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold ${underline}`}>How we work <Icon type="down" /></a></div>
      <div className="relative h-full min-h-64"><Art name="studio" alt="A hand-drawn person with a laptop sits in a collage of concrete and torn colored paper" eager className="h-full w-full mix-blend-multiply" /><span aria-hidden="true" className="absolute right-[8%] top-[11%] rotate-7 bg-paper px-4 py-3 font-display text-xl leading-tight font-bold italic sm:text-[clamp(1.4rem,2.6vw,2.8rem)]">Bold ideas.<br />Thoughtful design.</span></div>
    </section>
    <section id="field-notes" className={section}><Note>Field notes / 01–03</Note><h2 className={`${h2} mt-6`}>What we <em className="text-blue">bring.</em></h2><div className="mt-10 grid gap-7 md:grid-cols-3">{[['Clarity before spectacle', 'We start with the question an experience needs to answer. The concept has to work before the collage goes on.'], ['Make it feel human', 'The web can be technically precise and still leave room for surprise, a joke, or the imperfection of a mark made by hand.'], ['Build with the medium', 'Our multidisciplinary approach brings strategy, design and development to the same table early. The prototype is part of the thinking, not just a handoff.']].map(([title, copy], i) => <div key={title} className="border-t border-ink pt-4"><Note>0{i + 1}</Note><h3 className="mt-3 font-display text-3xl leading-none font-bold tracking-[-.055em]">{title}</h3><p className="mt-3 max-w-sm">{copy}</p></div>)}</div></section>
    <Capabilities /><Process /><Closing />
  </>
}
const fields = [
  { id: 'name', label: 'Name', hint: 'Your name', required: true, auto: 'name' },
  { id: 'email', label: 'Email', hint: 'you@company.com', required: true, auto: 'email' },
  { id: 'company', label: 'Company', hint: 'Your company', auto: 'organization' },
  { id: 'type', label: 'Project type', hint: 'Select type', options: ['Brand identity', 'Website', 'Digital experience', 'Motion and interaction', 'Creative campaign', 'Something else'] },
  { id: 'budget', label: 'Estimated budget', hint: 'Select budget', options: ['Under ₹50,000', '₹50,000–₹1,00,000', '₹1,00,000–₹3,00,000', '₹3,00,000+', 'Not sure yet'] },
  { id: 'description', label: 'Project description', hint: 'Tell us about your idea…', required: true },
]
function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState('')
  const success = useRef<HTMLHeadingElement>(null)
  const first = useRef<HTMLFormElement>(null)
  useEffect(() => { if (sent) success.current?.focus() }, [sent])
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const next: Record<string, string> = {}
    const name = String(data.get('name') || '').trim()
    const email = form.elements.namedItem('email') as HTMLInputElement
    if (!name) next.name = 'Enter your name.'
    if (!email.value.trim() || !email.validity.valid) next.email = 'Enter a valid email address.'
    if (!String(data.get('description') || '').trim()) next.description = 'Tell us a little about your project.'
    setErrors(next)
    const errorKeys = Object.keys(next)
    if (errorKeys.length) {
      const field = form.elements.namedItem(errorKeys[0]) as HTMLElement
      requestAnimationFrame(() => field.focus())
    } else setSent(name)
  }
  return <section className={`${section} relative isolate grid min-h-[calc(100svh-5rem)] items-start gap-12 overflow-hidden lg:grid-cols-[.93fr_1.07fr] lg:gap-18 lg:pt-20`}>
    <div className="relative">
      <Note>05 / Project enquiries</Note><Star className="absolute top-3 right-[19%] -z-10 hidden size-15 rotate-13 text-ink xl:block" /><h1 className={`${h2} mt-6 !text-[clamp(3.3rem,7.7vw,8.7rem)]`}>Let’s make<br />something<br /><em className={redType}>matter.</em></h1><Scribble className="ml-[8%] mt-2 w-32 -rotate-4 md:w-51" /><p className="mt-6 max-w-[23rem] text-lg leading-snug">Have a new idea, a challenging brief, or a project that needs a fresh perspective? Start here.</p>
      <div aria-hidden="true" className="relative mt-10 hidden h-32 lg:block"><div className="absolute -left-[24%] top-6 h-66 w-[69%] -rotate-12 bg-red bg-[url('/art/paper.png')] [clip-path:polygon(0_13%,100%_0,89%_100%,0_92%)]" /><span className="absolute left-[48%] top-2 -rotate-13 rounded-[50%] border-2 border-ink px-5 py-3 font-display text-2xl leading-none font-bold italic">Drop us<br />a message!</span><PaperArrow className="absolute left-[72%] top-9 h-23 w-19 -scale-x-100 rotate-16" /></div>
    </div>
    <div className="relative border border-ink/35 bg-paper bg-[url('/art/paper.png')] p-5 sm:p-8">
      <div aria-hidden="true" className="absolute -top-8 -right-20 -z-10 hidden h-[105%] w-47 rotate-9 bg-blue xl:block" />
      {sent ? <div className="grid min-h-[24rem] content-center gap-4" role="status"><Note>Preview / Complete</Note><h2 ref={success} tabIndex={-1} className="font-display text-4xl leading-none font-bold tracking-[-.06em]">Thanks, {sent}.</h2><p>The form passed validation. This is a demo, so nothing was sent or saved.</p><button className="mt-2 min-h-11 w-fit rounded-full bg-ink px-5 text-sm font-semibold text-paper hover:bg-blue" onClick={() => { setSent(''); requestAnimationFrame(() => first.current?.querySelector('input')?.focus()) }}>Start a new enquiry</button></div> :
        <form ref={first} noValidate onSubmit={submit} className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
          {fields.map(({id, label, hint, required, auto, options}) => {
            const props = { id, name: id, required, className: input, 'aria-invalid': Boolean(errors[id]), 'aria-describedby': errors[id] ? `${id}-error` : undefined }
            return <div key={id} className={options ? '' : 'sm:col-span-2'}><label htmlFor={id} className="mb-1.5 block text-sm font-semibold">{label}{required ? ' *' : ''}</label>
              {options ? <select {...props} defaultValue=""><option value="">{hint}</option>{options.map(opt => <option key={opt}>{opt}</option>)}</select> : id === 'description' ? <textarea {...props} placeholder={hint} rows={3} className={`${input} min-h-25 resize-y`} /> : <input {...props} type={id === 'email' ? 'email' : 'text'} autoComplete={auto} placeholder={hint} />}
              {errors[id] && <p id={`${id}-error`} role="alert" className="mt-1 text-sm font-semibold">! {errors[id]}</p>}
            </div>
          })}
          <button type="submit" className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-paper hover:bg-blue sm:col-span-2">Send message <Icon /></button>
          <p className="text-sm sm:col-span-2">Demo form only. No messages are sent or stored.</p>
        </form>}
    </div>
  </section>
}
function Brief() {
  const decisions = [
    ['Thesis', 'Print that won’t sit still.', 'Digital craft feels more human when it shows the hand that made it.'],
    ['Hero', 'A set headline against a ragged portrait.', 'The words hold their ground while the subject pulls the eye up and right.'],
    ['Type', 'Fraunces for the voice; Geist for the instructions.', 'A difference in personality makes cues and statements easier to distinguish.'],
    ['Colour', 'Warm paper first, ultramarine for meaning, gold for punctuation.', 'The page can go quiet without losing its identity.'],
    ['Photography', 'A portrait, a shared meal, a skater and a vessel.', 'Every subject shows a different kind of character.'],
    ['Graphic vocabulary', 'Cut edges, a restless underline and a printer’s star.', 'The marks signal a change in register rather than filling gaps.'],
    ['Rhythm', 'Packed image plates alternate with open, ruled reading space.', 'Work, services and process each ask for a different pace.'],
    ['Motion', 'Quick ink-set entrances and transitions tied to controls.', 'Nothing essential waits for an animation to finish.'],
    ['Mobile', 'Stack the type, image and actions into separate reading beats.', 'The portrait can be recropped without competing with the copy.'],
  ]
  return <section className={section}><Note>Cover / Creative brief</Note><h1 className={`${h2} mt-6`}>Print that won’t<br /><em className="text-blue">sit still.</em></h1><p className="mt-8 max-w-2xl text-lg">Build the studio’s website like an independent print journal that discovered the browser. The headline should make you look; the work should make you curious; the contact page should make it easy to start. The cut edge marks the shift between the composed and the unexpected. Paper, clear navigation and generous margins hold everything together.</p><div className="mt-12 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">{decisions.map(([what, choice, why]) => <article key={what} className="border-t border-ink pt-4"><Note>{what}</Note><h2 className="mt-2 font-display text-2xl font-bold leading-tight tracking-tight">{choice}</h2><p className="mt-2">{why}</p></article>)}</div><div className="mt-10"><Button href="/">Back to the studio site</Button></div></section>
}
export default function App() {
  const project = projects.find(p => path === `/work/${p.id}`)
  const page = project ? <CaseStudy project={project} /> : path === '/work' ? <Work /> : path === '/studio' ? <Studio /> : path === '/contact' ? <Contact /> : path === '/brief' ? <Brief /> : path === '/' ? <Home /> : <section className={section}><h1 className={h2}>Off the page.</h1><p className="my-6">We couldn’t find that page.</p><Button href="/">Back to home</Button></section>
  useEffect(() => {
    const title = project?.name || ({ '/work': 'Work', '/studio': 'Studio', '/contact': 'Contact', '/brief': 'Creative Brief' } as Record<string, string>)[path]
    document.title = title ? `${title} — ODD FORM®` : 'ODD FORM® — Independent Creative Technology Studio'
    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1))
      if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant' }))
    }
  }, [project])
  return <><Header /><main id="main" tabIndex={-1}>{page}</main><Footer /></>
}
