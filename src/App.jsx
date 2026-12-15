import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Buildings,
  CheckCircle,
  EnvelopeSimple,
  GraduationCap,
  Handshake,
  List,
  MagnifyingGlass,
  Pause,
  Play,
  Quotes,
  Sparkle,
  Target,
  UsersThree,
  X,
} from '@phosphor-icons/react'
import { Link, Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import {
  futureOfferings,
  interns,
  navItems,
  offerings,
  partnerInstitutions,
  researchProjects,
} from './data'

const transition = { duration: 0.65, ease: [0.16, 1, 0.3, 1] }

function Reveal({ children, className = '', delay = 0 }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ ...transition, delay }}
    >
      {children}
    </motion.div>
  )
}

function ButtonLink({ to, href, children, variant = 'primary', icon = true }) {
  const className = `button button-${variant}`
  const content = (
    <>
      <span>{children}</span>
      {icon && <ArrowRight aria-hidden="true" weight="bold" />}
    </>
  )

  if (href) {
    return (
      <a className={className} href={href} target="_blank" rel="noreferrer">
        {content}
      </a>
    )
  }

  return (
    <Link className={className} to={to}>
      {content}
    </Link>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => setMenuOpen(false), [location.pathname])

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Scholarship Auditions home">
          <img src="/images/brand-mark.webp" alt="" />
          <span>Scholarship Auditions</span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => (isActive ? 'active' : undefined)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="icon-button menu-button"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X /> : <List />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'}>
                {item.label}
                <ArrowRight />
              </NavLink>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-lead shell">
        <div>
          <h2>Opportunity starts with a conversation.</h2>
        </div>
        <ButtonLink to="/contact.html">Contact our team</ButtonLink>
      </div>
      <div className="footer-main shell">
        <div className="footer-brand">
          <Link className="brand" to="/">
            <img src="/images/brand-mark.webp" alt="" />
            <span>Scholarship Auditions</span>
          </Link>
          <p>Connecting performing arts students to the people, knowledge, and opportunities that help talent move forward.</p>
        </div>
        <div>
          <h3>Explore</h3>
          {navItems.slice(1).map((item) => (
            <Link key={item.to} to={item.to}>{item.label}</Link>
          ))}
        </div>
        <div>
          <h3>Our network</h3>
          {offerings.filter((item) => item.href).slice(0, 4).map((item) => (
            <a href={item.href} key={item.title} target="_blank" rel="noreferrer">{item.title}</a>
          ))}
        </div>
      </div>
      <div className="footer-bottom shell">
        <span>© {new Date().getFullYear()} Scholarship Auditions. All rights reserved.</span>
        <span>Built for students, families, educators, and recruiters.</span>
      </div>
    </footer>
  )
}

function PageMeta({ title }) {
  const location = useLocation()
  useEffect(() => {
    document.title = `${title} | Scholarship Auditions`
    if (location.hash) {
      window.requestAnimationFrame(() => {
        document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'auto', block: 'start' })
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [title, location.hash, location.pathname])
  return null
}

function InteriorHero({ kicker, title, description, image, imageAlt = '' }) {
  return (
    <section className={`interior-hero ${image ? 'interior-hero-with-image' : ''}`}>
      <div className="shell interior-hero-grid">
        <motion.div
          className="interior-hero-copy"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transition}
        >
          <p className="eyebrow">{kicker}</p>
          <h1>{title}</h1>
          <p>{description}</p>
        </motion.div>
        {image && (
          <motion.div
            className="interior-hero-image"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...transition, delay: 0.08 }}
          >
            <img src={image} alt={imageAlt} />
          </motion.div>
        )}
      </div>
    </section>
  )
}

function AudienceBand() {
  const audience = [
    {
      title: 'Students and families',
      text: 'Clearer pathways through applications, auditions, scholarships, and college decisions.',
      image: '/images/audience-students.webp',
    },
    {
      title: 'Music educators',
      text: 'Research and practical resources that strengthen how teachers guide emerging artists.',
      image: '/images/audience-educators.webp',
    },
    {
      title: 'Collegiate recruiters',
      text: 'Better ways to discover, inform, and responsibly connect with prospective students.',
      image: '/images/audience-recruiters.webp',
    },
  ]

  return (
    <section className="audience-band" aria-label="Who we serve">
      <div className="shell audience-grid">
        {audience.map((item, index) => (
          <Reveal className="audience-item" delay={index * 0.06} key={item.title}>
            <img src={item.image} alt="" />
            <div>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function PortfolioGrid({ limit }) {
  const items = limit ? offerings.slice(0, limit) : offerings
  return (
    <div className="portfolio-grid">
      {items.map((item, index) => {
        const Wrapper = item.href ? 'a' : 'article'
        const props = item.href
          ? { href: item.href, target: '_blank', rel: 'noreferrer' }
          : {}
        return (
          <Reveal className={`portfolio-cell portfolio-cell-${index + 1}`} delay={(index % 4) * 0.05} key={item.title}>
            <Wrapper {...props}>
              <div className="portfolio-image-wrap">
                <img src={item.image} alt={`${item.title} logo`} />
              </div>
              <div className="portfolio-copy">
                <div>
                  <span className="status-text">{item.status}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                {item.href && <ArrowUpRight aria-hidden="true" />}
              </div>
            </Wrapper>
          </Reveal>
        )
      })}
    </div>
  )
}

function InternRail() {
  return (
    <div className="intern-rail" aria-label="Featured interns">
      {interns.map((intern) => (
        <article className="intern-card" key={intern.name}>
          <img src={intern.image} alt={`${intern.name}, Scholarship Auditions intern`} loading="lazy" />
          <div>
            <h3>{intern.name}</h3>
            <p>{intern.school}</p>
          </div>
        </article>
      ))}
    </div>
  )
}

const heroSlides = [
  { image: '/images/hero-slide-1.webp', title: 'Dream Big With Us!' },
  { image: '/images/hero-slide-2.webp', title: 'Connecting Dreams' },
  { image: '/images/hero-slide-3.webp', title: 'Unleashing Opportunities' },
  { image: '/images/hero-slide-4.webp', title: "It's All About You!" },
]

function HeroCarousel() {
  const reduceMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [typedTitle, setTypedTitle] = useState('')
  const [isPlaying, setIsPlaying] = useState(true)
  const [isInteracting, setIsInteracting] = useState(false)
  const activeSlide = heroSlides[activeIndex]

  useEffect(() => {
    if (reduceMotion) {
      setTypedTitle(activeSlide.title)
      return undefined
    }

    let characterIndex = 0
    setTypedTitle('')
    const typingTimer = window.setInterval(() => {
      characterIndex += 1
      setTypedTitle(activeSlide.title.slice(0, characterIndex))
      if (characterIndex >= activeSlide.title.length) window.clearInterval(typingTimer)
    }, 54)

    return () => window.clearInterval(typingTimer)
  }, [activeSlide.title, reduceMotion])

  useEffect(() => {
    if (reduceMotion || !isPlaying || isInteracting) return undefined

    const rotationTimer = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % heroSlides.length)
    }, 7000)

    return () => window.clearTimeout(rotationTimer)
  }, [activeIndex, isInteracting, isPlaying, reduceMotion])

  const showSlide = (index) => {
    setActiveIndex((index + heroSlides.length) % heroSlides.length)
    setIsPlaying(false)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      showSlide(activeIndex - 1)
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      showSlide(activeIndex + 1)
    }
  }

  return (
    <section
      className="home-hero"
      aria-label="Scholarship Auditions highlights"
      aria-roledescription="carousel"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => setIsInteracting(false)}
      onFocusCapture={() => setIsInteracting(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsInteracting(false)
      }}
    >
      <div className="hero-slides" aria-hidden="true">
        {heroSlides.map((slide, index) => (
          <div className={`hero-media ${index === activeIndex ? 'is-active' : ''}`} key={slide.image}>
            <img
              src={slide.image}
              alt=""
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : 'auto'}
            />
          </div>
        ))}
      </div>
      <div className="hero-scrim" />
      <div className="shell hero-content">
        <motion.div
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transition}
        >
          <p className="eyebrow">Scholarship Auditions</p>
          <h1>
            <span className="sr-only">{activeSlide.title}</span>
            <span className="typed-headline" aria-hidden="true">
              {typedTitle}
              {!reduceMotion && typedTitle.length < activeSlide.title.length && <span className="typing-cursor" />}
            </span>
          </h1>
          <p>Resources, research, and connections for performing arts students pursuing college opportunities.</p>
          <div className="button-row">
            <ButtonLink to="/about.html#offerings">Explore offerings</ButtonLink>
            <Link className="text-link" to="/about.html">
              Our story <ArrowRight weight="bold" />
            </Link>
          </div>
          <div className="hero-controls" aria-label="Carousel controls">
            <button
              type="button"
              onClick={() => showSlide(activeIndex - 1)}
              aria-label={`Previous slide: ${heroSlides[(activeIndex - 1 + heroSlides.length) % heroSlides.length].title}`}
            >
              <ArrowLeft weight="bold" aria-hidden="true" />
            </button>
            {!reduceMotion && (
              <button
                type="button"
                onClick={() => setIsPlaying((current) => !current)}
                aria-label={isPlaying ? 'Pause automatic rotation' : 'Resume automatic rotation'}
              >
                {isPlaying ? <Pause weight="fill" aria-hidden="true" /> : <Play weight="fill" aria-hidden="true" />}
              </button>
            )}
            <button
              type="button"
              onClick={() => showSlide(activeIndex + 1)}
              aria-label={`Next slide: ${heroSlides[(activeIndex + 1) % heroSlides.length].title}`}
            >
              <ArrowRight weight="bold" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function HomePage() {
  return (
    <>
      <PageMeta title="Dream Big" />
      <main>
        <HeroCarousel />

        <AudienceBand />

        <section className="mission-section section-space">
          <div className="shell mission-grid">
            <Reveal className="mission-statement">
              <h2>We turn possibility into practical next steps.</h2>
            </Reveal>
            <div className="mission-paths">
              {[
                ['Discover', 'Find programs, careers, and opportunities that fit the student.'],
                ['Prepare', 'Build knowledge and confidence before the application and audition.'],
                ['Connect', 'Bring students, teachers, families, and recruiters into the same conversation.'],
                ['Advance', 'Make scholarships, recognition, and professional experience more attainable.'],
              ].map(([title, copy], index) => (
                <Reveal className="mission-path" delay={index * 0.05} key={title}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div><h3>{title}</h3><p>{copy}</p></div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="portfolio-section section-space" id="network">
          <div className="shell">
            <Reveal className="section-intro">
              <h2>A network built around the whole journey.</h2>
              <p>Each offering addresses a distinct need across performance, education, recognition, recruiting, and career discovery.</p>
            </Reveal>
            <PortfolioGrid limit={6} />
            <Reveal className="portfolio-view-all">
              <ButtonLink to="/about.html#offerings" variant="secondary">View all offerings</ButtonLink>
            </Reveal>
          </div>
        </section>

        <section className="internship-preview section-space">
          <div className="shell">
            <div className="internship-heading">
              <Reveal>
                <h2>Real work. Real mentorship. Stronger beginnings.</h2>
                <p>Our collegiate internship program gives emerging professionals meaningful projects, collaboration, and room to grow.</p>
                <ButtonLink to="/internship-program.html" variant="secondary">Meet the program</ButtonLink>
              </Reveal>
              <Reveal className="impact-numbers" delay={0.08}>
                <div><strong>174</strong><span>interns</span></div>
                <div><strong>65</strong><span>institutions</span></div>
                <div><strong>2018</strong><span>program launch</span></div>
              </Reveal>
            </div>
            <InternRail />
          </div>
        </section>

        <section className="research-preview section-space">
          <div className="shell research-preview-grid">
            <Reveal className="research-image">
              <img src="/images/research.webp" alt="Scholarship Auditions research team collaborating" loading="lazy" />
            </Reveal>
            <Reveal className="research-copy" delay={0.08}>
              <h2>Better decisions start with better evidence.</h2>
              <p>Our team studies the collegiate music journey, translates findings into practical resources, and champions new best practices.</p>
              <ButtonLink to="/research-influencers.html" variant="secondary">Explore the research</ButtonLink>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  )
}

function AboutPage() {
  const milestones = [
    ['Listen first', 'We began by studying the information gaps facing college-bound musicians and their families.'],
    ['Build the bridge', 'Scholarship Auditions connected talented students with institutions and scholarship possibilities beyond geography.'],
    ['Make it friendlier', 'The primary matching platform grew into Accoladi, with a clearer experience for students and recruiters.'],
    ['Serve the full community', 'A network of focused websites now supports discovery, recognition, careers, teaching, and performance.'],
  ]
  return (
    <>
      <PageMeta title="About" />
      <main>
        <InteriorHero
          kicker="About Scholarship Auditions"
          title="A clearer path to opportunity."
          description="We create resources that help talent move from curiosity to preparation, connection, recognition, and college access."
          image="/images/hero-original.webp"
          imageAlt="Marching musicians performing under stadium lights"
        />
        <section className="section-space">
          <div className="shell story-grid">
            <Reveal className="story-lead">
              <h2>Our journey started with one persistent question.</h2>
              <p>How can more performing arts students see a college future, understand the process, and find the people ready to support them?</p>
            </Reveal>
            <div className="timeline-list">
              {milestones.map(([title, copy], index) => (
                <Reveal className="timeline-item" delay={index * 0.05} key={title}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div><h3>{title}</h3><p>{copy}</p></div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <AudienceBand />
        <section className="section-space network-full" id="offerings">
          <div className="shell">
            <Reveal className="section-intro">
              <h2>Specialized resources. Shared purpose.</h2>
              <p>Our websites meet students and educators at different moments, then connect those moments into a stronger journey.</p>
            </Reveal>
            <PortfolioGrid />
            <Reveal className="future-heading">
              <h2>Ideas in development</h2>
              <p>New concepts continue to expand the ways we serve performing arts communities.</p>
            </Reveal>
            <div className="future-grid">
              {futureOfferings.map((item) => (
                <article key={item.title}>
                  <img src={item.image} alt={`${item.title} concept logo`} loading="lazy" />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span>In development</span>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

function FounderPage() {
  return (
    <>
      <PageMeta title="Founder" />
      <main>
        <InteriorHero
          kicker="From dreams to degrees"
          title="One promise. A lifelong mission."
          description="A promise to twelve students in 1983 became a lifelong commitment to opening doors for performing artists."
          image="/images/founder.webp"
          imageAlt="Dr. Randall Bayne, founder of Scholarship Auditions"
        />
        <section className="founder-story section-space">
          <div className="shell founder-story-grid">
            <aside className="founder-quote">
              <Quotes aria-hidden="true" weight="fill" />
              <blockquote>College became possible when twelve students were given preparation, transportation, mentorship, and a reason to believe.</blockquote>
            </aside>
            <div className="longform-copy">
              <Reveal>
                <h2>Twelve students. Seventeen auditions. One promise kept.</h2>
                <p>In the summer of 1983, a young Randall Bayne began work as a band director at a rural high school in coastal South Carolina. He quickly met twelve seniors whose dreams were vivid, but whose plans did not yet include college.</p>
                <p>Dr. Bayne made those possibilities tangible. He took the students into the community, helped them connect goals to real next steps, and promised that disciplined preparation could lead them to college through music scholarships.</p>
              </Reveal>
              <Reveal>
                <h2>Preparation changed the horizon.</h2>
                <p>For three months, the group mastered the components of a college audition, completed applications, and traveled together for weekend auditions. In seven weeks, the twelve students auditioned at seventeen colleges and universities.</p>
                <p>Every student earned a college placement supported by scholarships and grants. Every student later graduated. Their careers in education, administration, the military, churches, and school music programs became proof that access and guidance can reshape a life.</p>
              </Reveal>
              <Reveal>
                <h2>The mission continues.</h2>
                <p>That experience formed the vision behind Scholarship Auditions: level the playing field, uncover available funding, and help performing arts students transform aspiration into accomplishment.</p>
                <ButtonLink to="/about.html" variant="secondary">See our mission</ButtonLink>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

function InternshipPage() {
  const [showAll, setShowAll] = useState(false)
  const visibleInstitutions = showAll ? partnerInstitutions : partnerInstitutions.slice(0, 12)
  return (
    <>
      <PageMeta title="Internship Program" />
      <main>
        <InteriorHero
          kicker="Collegiate internship program"
          title="Real work. Real growth."
          description="Emerging professionals contribute to real projects, learn from seasoned collaborators, and leave with stronger stories to tell."
          image="/images/hero4.webp"
          imageAlt="Vocalists performing with a live ensemble"
        />
        <section className="impact-section section-space">
          <div className="shell impact-layout">
            <Reveal className="impact-copy">
              <h2>From four local interns to a global learning community.</h2>
              <p>The program began in fall 2018 with students from Nashville universities. It grew semester by semester through hands-on work, clear goals, and collaborative mentorship.</p>
            </Reveal>
            <Reveal className="impact-numbers impact-numbers-large" delay={0.08}>
              <div><strong>174</strong><span>interns</span></div>
              <div><strong>65</strong><span>partner institutions</span></div>
              <div><strong>Global</strong><span>participation</span></div>
            </Reveal>
          </div>
        </section>
        <section className="intern-gallery section-space">
          <div className="shell">
            <Reveal className="section-intro">
              <h2>Meet a few of the people who helped shape the work.</h2>
              <p>Interns have contributed across research, writing, design, video, marketing, technology, and program development.</p>
            </Reveal>
            <InternRail />
          </div>
        </section>
        <section className="testimonial-section section-space">
          <div className="shell testimonial-grid">
            <Reveal className="testimonial-feature">
              <Quotes weight="fill" aria-hidden="true" />
              <blockquote>“This was an excellent place to learn and flourish as a professional and as a developing young man.”</blockquote>
              <p>Anthony Cash<br /><span>Holy Cross University, 2021 Summer Internship</span></p>
            </Reveal>
            <Reveal className="testimonial-secondary" delay={0.08}>
              <blockquote>“Unlike other internships there was no busy work involved…”</blockquote>
              <p>Bailey Wrenne<br /><span>Middle Tennessee State University, 2021 Summer Internship</span></p>
            </Reveal>
          </div>
        </section>
        <section className="exit-interview section-space">
          <div className="shell exit-interview-grid">
            <Reveal className="exit-interview-video">
              <iframe
                src="https://www.youtube-nocookie.com/embed/PFKf0yDUKqQ"
                title="Scholarship Auditions internship exit interview"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </Reveal>
            <Reveal className="exit-interview-copy" delay={0.08}>
              <h2>Reflection strengthens every new class.</h2>
              <p>During the closing week, each intern completes an exit interview. Their written and video reflections document the experience and help the team improve the program for future students.</p>
            </Reveal>
          </div>
        </section>
        <section className="institutions-section section-space">
          <div className="shell">
            <Reveal className="section-intro">
              <h2>A network of learning partners.</h2>
              <p>Students from colleges and universities across the United States and abroad have participated in the program.</p>
            </Reveal>
            <div className="institution-grid">
              {visibleInstitutions.map((institution) => <span key={institution}>{institution}</span>)}
            </div>
            <button className="button button-secondary institution-button" type="button" onClick={() => setShowAll((value) => !value)}>
              {showAll ? 'Show fewer' : 'View all institutions'}
              <ArrowRight weight="bold" />
            </button>
          </div>
        </section>
      </main>
    </>
  )
}

function ResearchPage() {
  const pillars = [
    { icon: MagnifyingGlass, title: 'Explore', text: 'Review scholarship pathways, recruiting practices, and the realities of the collegiate music journey.' },
    { icon: BookOpen, title: 'Translate', text: 'Turn research findings into articles, website guidance, publications, and video resources.' },
    { icon: Target, title: 'Improve', text: 'Help educators, families, students, and recruiters adopt stronger and more equitable practices.' },
    { icon: Handshake, title: 'Advocate', text: 'Champion the value of music education and performing arts in schools and communities.' },
  ]
  return (
    <>
      <PageMeta title="Research Influencers" />
      <main>
        <InteriorHero
          kicker="Research Influencers"
          title="Research for music’s future."
          description="We study the journey, speak with experts, and turn emerging knowledge into practical guidance for the people shaping student futures."
          image="/images/research.webp"
          imageAlt="Research Influencers collaborating around a table"
        />
        <section className="section-space">
          <div className="shell research-pillars">
            {pillars.map(({ icon: Icon, title, text }, index) => (
              <Reveal className="research-pillar" delay={index * 0.05} key={title}>
                <Icon aria-hidden="true" />
                <h2>{title}</h2>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>
        </section>
        <section className="research-projects section-space">
          <div className="shell research-project-layout">
            <Reveal className="project-heading">
              <h2>The professionalism of collegiate music recruiting.</h2>
              <p>A six-part course for school of music recruiters featuring Dr. Steven Moore, Associate Dean of Undergraduate Studies at the Frost School of Music.</p>
            </Reveal>
            <div className="research-lessons">
              {researchProjects.map((project, index) => (
                <Reveal className="research-lesson" delay={index * 0.04} key={project.title}>
                  <div className="research-video">
                    <iframe
                      src={project.video}
                      title={`${project.title} recruiting lesson`}
                      loading="lazy"
                      allow="autoplay; fullscreen"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  </div>
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

function ContactPage() {
  const initialForm = { name: '', email: '', subject: '', message: '' }
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [deliveryError, setDeliveryError] = useState('')

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Please enter a valid email address.'
    if (!form.subject.trim()) next.subject = 'Please add a subject.'
    if (form.message.trim().length < 20) next.message = 'Please share at least 20 characters.'
    return next
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    setDeliveryError('')
    if (Object.keys(nextErrors).length) {
      setStatus('error')
      return
    }

    setStatus('loading')
    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => controller.abort(), 15000)
    try {
      const response = await fetch('https://formsubmit.co/ajax/miriam.hendricks@scholarshipauditions.com', {
        method: 'POST',
        signal: controller.signal,
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          _subject: `Scholarship Auditions: ${form.subject.trim()}`,
          _template: 'table',
          _honey: '',
        }),
      })
      const result = await response.json().catch(() => null)
      const delivered = response.ok && (result?.success === true || result?.success === 'true')

      if (!delivered) throw new Error(result?.message || 'Delivery was not confirmed.')

      setStatus('success')
      setForm(initialForm)
    } catch (error) {
      setStatus('delivery-error')
      setDeliveryError(
        error?.name === 'AbortError'
          ? 'Delivery timed out. Your information is still here, so you can try again or email miriam.hendricks@scholarshipauditions.com.'
          : 'We could not send your message. Your information is still here, so you can try again or email miriam.hendricks@scholarshipauditions.com.',
      )
    } finally {
      window.clearTimeout(timeoutId)
    }
  }

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }))
  }

  return (
    <>
      <PageMeta title="Contact" />
      <main>
        <InteriorHero
          kicker="Contact"
          title="Let’s start a conversation."
          description="Share a question, idea, partnership opportunity, or a little more about the challenge you are trying to solve."
        />
        <section className="contact-section section-space">
          <div className="shell contact-grid">
            <Reveal className="contact-side">
              <Sparkle weight="fill" aria-hidden="true" />
              <h2>Start the conversation.</h2>
              <p>We welcome messages from students, parents, music educators, collegiate programs, researchers, and future collaborators.</p>
              <div className="contact-points">
                <span><UsersThree /> Student and family questions</span>
                <span><Buildings /> Institutional partnerships</span>
                <span><GraduationCap /> Internship inquiries</span>
                <span><EnvelopeSimple /> General feedback</span>
              </div>
            </Reveal>
            <Reveal className="form-wrap" delay={0.08}>
              {status === 'success' ? (
                <div className="form-success" role="status">
                  <CheckCircle weight="fill" />
                  <h2>Thank you for reaching out.</h2>
                  <p>Your message was delivered to the Scholarship Auditions team.</p>
                  <button className="button button-secondary" type="button" onClick={() => setStatus('idle')}>Send another message</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="form-row">
                    <label htmlFor="name">
                      <span>Name</span>
                      <input id="name" name="name" value={form.name} onChange={updateField} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} autoComplete="name" />
                      {errors.name && <small id="name-error">{errors.name}</small>}
                    </label>
                    <label htmlFor="email">
                      <span>Email</span>
                      <input id="email" name="email" type="email" value={form.email} onChange={updateField} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} autoComplete="email" />
                      {errors.email && <small id="email-error">{errors.email}</small>}
                    </label>
                  </div>
                  <label htmlFor="subject">
                    <span>Subject</span>
                    <input id="subject" name="subject" value={form.subject} onChange={updateField} aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? 'subject-error' : undefined} />
                    {errors.subject && <small id="subject-error">{errors.subject}</small>}
                  </label>
                  <label htmlFor="message">
                    <span>Message</span>
                    <textarea id="message" name="message" rows="7" value={form.message} onChange={updateField} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} />
                    {errors.message && <small id="message-error">{errors.message}</small>}
                  </label>
                  {status === 'error' && <p className="form-alert" role="alert">Please review the highlighted fields.</p>}
                  {status === 'delivery-error' && <p className="form-alert" role="alert">{deliveryError}</p>}
                  <button className="button button-primary submit-button" type="submit" disabled={status === 'loading'}>
                    {status === 'loading' ? 'Sending message' : 'Send message'}
                    <ArrowRight weight="bold" />
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </section>
      </main>
    </>
  )
}

function NotFoundPage() {
  return (
    <main className="not-found shell">
      <PageMeta title="Page Not Found" />
      <h1>This page is offstage.</h1>
      <p>The link may be outdated, or the page may have moved.</p>
      <ButtonLink to="/">Return home</ButtonLink>
    </main>
  )
}

export default function App() {
  const location = useLocation()
  const pageKey = useMemo(() => location.pathname, [location.pathname])

  return (
    <div className="app-shell">
      <a className="skip-link" href="#page-content">Skip to content</a>
      <Header />
      <div id="page-content" tabIndex="-1">
        <AnimatePresence mode="wait">
          <motion.div key={pageKey} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about.html" element={<AboutPage />} />
              <Route path="/founder.html" element={<FounderPage />} />
              <Route path="/internship-program.html" element={<InternshipPage />} />
              <Route path="/research-influencers.html" element={<ResearchPage />} />
              <Route path="/contact.html" element={<ContactPage />} />
              <Route path="/about" element={<Navigate to="/about.html" replace />} />
              <Route path="/founder" element={<Navigate to="/founder.html" replace />} />
              <Route path="/internship-program" element={<Navigate to="/internship-program.html" replace />} />
              <Route path="/research-influencers" element={<Navigate to="/research-influencers.html" replace />} />
              <Route path="/contact" element={<Navigate to="/contact.html" replace />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </div>
      <Footer />
    </div>
  )
}
