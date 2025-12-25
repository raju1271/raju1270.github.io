'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { setupAnimations } from '@/animations'
import MarqueeText from '@/components/marquee-text'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

function Services() {
  const progressRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const introRef = useRef<HTMLDivElement>(null)
  const servicesRef = useRef<HTMLDivElement>(null)
  const approachRef = useRef<HTMLDivElement>(null)
  const clientsRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      setupAnimations({
        progress: progressRef.current,
      })

      // HERO TEXT REVEAL
      if (heroRef.current) {
        const heroLines = heroRef.current.querySelectorAll('.hero-line')
        gsap.fromTo(
          heroLines,
          { y: 120, opacity: 0, skewY: 5 },
          {
            y: 0,
            opacity: 1,
            skewY: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: 'power4.out',
            delay: 0.3,
          }
        )

        const heroSub = heroRef.current.querySelector('.hero-sub')
        gsap.fromTo(
          heroSub,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1, delay: 1.2, ease: 'power3.out' }
        )
      }

      // INTRO SECTION
      if (introRef.current) {
        const introItems = introRef.current.querySelectorAll('.intro-item')
        gsap.fromTo(
          introItems,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: introRef.current,
              start: 'top 75%',
            },
          }
        )
      }

      // SERVICES CARDS - STAGGER WITH SCALE
      if (servicesRef.current) {
        const serviceCards = servicesRef.current.querySelectorAll('.service-card')
        serviceCards.forEach((card, index) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 100, scale: 0.9 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
              },
              delay: index * 0.1,
            }
          )
        })
      }

      // APPROACH SECTION
      if (approachRef.current) {
        const approachItems = approachRef.current.querySelectorAll('.approach-item')
        gsap.fromTo(
          approachItems,
          { opacity: 0, x: -50 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: approachRef.current,
              start: 'top 70%',
            },
          }
        )
      }

      // CLIENTS SECTION
      if (clientsRef.current) {
        const clientItems = clientsRef.current.querySelectorAll('.client-item')
        gsap.fromTo(
          clientItems,
          { opacity: 0, y: 40, rotate: -3 },
          {
            opacity: 1,
            y: 0,
            rotate: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: clientsRef.current,
              start: 'top 75%',
            },
          }
        )
      }

      // CTA SECTION
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { opacity: 0, scale: 0.95 },
          {
            opacity: 1,
            scale: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ctaRef.current,
              start: 'top 80%',
            },
          }
        )
      }
    }, containerRef)

    const mm = gsap.matchMedia()
    mm.add('(min-width: 1px)', () => {
      ScrollTrigger.refresh()
    })

    return () => {
      ctx.revert()
      mm.revert()
    }
  }, [])

  const services = [
    {
      number: '01',
      title: 'Web Application Development',
      description:
        'Building modern, responsive, and scalable web applications using the latest technologies.',
      includes: [
        'Full-stack development (MERN, Next.js)',
        'Responsive and mobile-first UI',
        'Clean, maintainable code',
        'Performance-focused builds',
      ],
      icon: '🚀',
    },
    {
      number: '02',
      title: 'Frontend Development & UI Engineering',
      description: 'Creating fast, intuitive, and visually polished user interfaces.',
      includes: [
        'React / Next.js UI development',
        'TailwindCSS & component-based design',
        'Smooth animations (GSAP, Framer Motion)',
        'Accessibility & cross-browser support',
      ],
      icon: '🎨',
    },
    {
      number: '03',
      title: 'Backend Development & APIs',
      description: 'Designing reliable backend systems that scale.',
      includes: [
        'REST API development',
        'Authentication & authorization',
        'Database design & integration',
        'Server-side logic and validation',
      ],
      icon: '⚙️',
    },
    {
      number: '04',
      title: 'Website Performance & Optimization',
      description: 'Improving speed, stability, and user experience.',
      includes: [
        'Performance audits',
        'Code optimization',
        'SEO-friendly structure',
        'Best practices for production readiness',
      ],
      icon: '⚡',
    },
    {
      number: '05',
      title: 'Deployment & DevOps Basics',
      description: 'Helping you take your project live with confidence.',
      includes: [
        'Deployment on Vercel / Render',
        'CI/CD basics',
        'Environment setup',
        'Version control with Git/GitHub',
      ],
      icon: '🛠️',
    },
  ]

  const approachItems = [
    { title: 'Simple', desc: 'Not complicated — clarity over cleverness' },
    { title: 'Scalable', desc: 'Not fragile — built to grow with you' },
    { title: 'User-Focused', desc: 'Not feature-heavy — solving real problems' },
  ]

  const clientTypes = [
    { icon: '🌱', title: 'Early-stage startups', desc: 'Building MVPs and first products' },
    { icon: '💡', title: 'Indie founders', desc: 'Turning ideas into reality' },
    { icon: '👥', title: 'Small teams', desc: 'Extending development capacity' },
    { icon: '🧑‍💻', title: 'Individuals', desc: 'Personal or product websites' },
  ]

  return (
    <div ref={containerRef} className='overflow-x-hidden'>
      {/* PROGRESS BAR */}
      <div className='fixed top-0 left-0 right-0 h-full w-0.5 z-50'>
        <div
          ref={progressRef}
          className='h-full primary-bg origin-top'
          style={{ transform: 'scaleY(0)', willChange: 'transform' }}
        />
      </div>

      {/* HERO SECTION */}
      <section className='min-h-screen flex flex-col justify-center items-center relative px-6 md:px-12 lg:px-24'>
        <div ref={heroRef} className='text-center overflow-hidden max-w-6xl'>
          <span className='hero-line block text-xs md:text-sm primary-orange tracking-[0.4em] uppercase mb-8'>
            Freelance Developer • Available for Projects
          </span>
          <h1 className='hero-line text-5xl md:text-7xl lg:text-[8rem] font-bold primary-text leading-none tracking-tighter'>
            WHAT I CAN
          </h1>
          <h1 className='hero-line text-5xl md:text-7xl lg:text-[8rem] font-bold primary-text leading-none tracking-tighter'>
            HELP YOU
          </h1>
          <h1 className='hero-line text-5xl md:text-7xl lg:text-[8rem] font-bold primary-text leading-none tracking-tighter'>
            BUILD
          </h1>
          <p className='hero-sub mt-12 text-lg md:text-xl opacity-60 max-w-2xl mx-auto leading-relaxed'>
            Turning ideas into reliable, scalable, and well-crafted digital products.
          </p>
        </div>

        {/* Scroll indicator */}
        <div className='absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2'>
          <span className='text-xs tracking-widest opacity-50'>SCROLL</span>
          <div className='w-px h-16 bg-gradient-to-b from-current to-transparent opacity-30' />
        </div>
      </section>

      {/* INTRO SECTION */}
      <section ref={introRef} className='py-32 px-6 md:px-12 lg:px-36'>
        <div className='max-w-5xl'>
          <span className='intro-item text-xs primary-orange tracking-[0.3em] uppercase mb-8 block'>
            01 — My Services
          </span>
          <p className='intro-item text-2xl md:text-3xl lg:text-4xl leading-relaxed mb-6'>
            I help individuals, startups, and teams turn ideas into reliable, scalable, and
            well-crafted digital products.
          </p>
          <p className='intro-item text-xl opacity-60 leading-relaxed'>
            My approach combines clean code, thoughtful design, and a strong focus on performance
            and usability.
          </p>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section ref={servicesRef} className='py-32 px-6 md:px-12 lg:px-24'>
        <div className='max-w-7xl mx-auto'>
          <div className='flex flex-col lg:flex-row justify-between gap-8 mb-20'>
            <span className='text-xs primary-orange tracking-[0.3em] uppercase'>
              02 — Services Offered
            </span>
            <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold max-w-2xl leading-tight'>
              End-to-end development services tailored to your needs
            </h2>
          </div>

          <div className='space-y-8'>
            {services.map((service) => (
              <div
                key={service.number}
                className='service-card group relative p-8 md:p-12 border border-current/10 hover:border-[var(--primary)]/50 transition-all duration-500 overflow-hidden'
              >
                {/* Background gradient on hover */}
                <div className='absolute inset-0 bg-gradient-to-r from-[var(--primary)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500' />

                <div className='relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start'>
                  {/* Number & Icon */}
                  <div className='lg:col-span-2 flex items-center gap-4'>
                    <span className='text-5xl group-hover:scale-110 transition-transform duration-300'>
                      {service.icon}
                    </span>
                    <span className='text-xs opacity-30 font-mono'>{service.number}</span>
                  </div>

                  {/* Title & Description */}
                  <div className='lg:col-span-5'>
                    <h3 className='text-2xl md:text-3xl font-bold mb-4 group-hover:text-[var(--primary)] transition-colors duration-300'>
                      {service.title}
                    </h3>
                    <p className='text-lg opacity-70 leading-relaxed'>{service.description}</p>
                  </div>

                  {/* Includes List */}
                  <div className='lg:col-span-5'>
                    <span className='text-xs uppercase tracking-wider opacity-40 mb-4 block'>
                      Includes
                    </span>
                    <ul className='space-y-3'>
                      {service.includes.map((item) => (
                        <li
                          key={item}
                          className='flex items-center gap-3 text-sm md:text-base opacity-80'
                        >
                          <span className='w-1.5 h-1.5 bg-[var(--primary)] rounded-full flex-shrink-0' />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Hover arrow */}
                <div className='absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0'>
                  <span className='text-2xl primary-orange'>↗</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE DIVIDER */}
      <section className='py-16'>
        <MarqueeText text='FREELANCE • COLLABORATE • BUILD •' direction='left' />
      </section>

      {/* APPROACH SECTION */}
      <section className='py-32 px-6 md:px-12 lg:px-36 bg-color-secondary'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24'>
            <div>
              <span className='text-xs tracking-[0.3em] uppercase dark-text opacity-60 mb-8 block'>
                03 — My Approach
              </span>
              <h2 className='text-4xl md:text-5xl lg:text-6xl font-bold leading-tight dark-text mb-8'>
                I believe great software is...
              </h2>
              <p className='text-lg dark-text opacity-60'>
                I focus on understanding the problem first, then delivering clean and practical
                solutions.
              </p>
            </div>

            <div ref={approachRef} className='space-y-6 lg:pt-16'>
              {approachItems.map((item, i) => (
                <div
                  key={item.title}
                  className='approach-item flex items-start gap-6 p-6 bg-white/50 hover:bg-white transition-all duration-300 group'
                >
                  <span className='text-4xl md:text-5xl font-bold dark-text opacity-20 group-hover:opacity-40 transition-opacity'>
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className='text-2xl md:text-3xl font-bold dark-text mb-2'>{item.title}</h3>
                    <p className='dark-text opacity-60'>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHO I WORK WITH SECTION */}
      <section className='py-32 px-6 md:px-12 lg:px-36'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center mb-20'>
            <span className='text-xs primary-orange tracking-[0.3em] uppercase mb-8 block'>
              04 — Who I Work With
            </span>
            <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold max-w-3xl mx-auto leading-tight'>
              I partner with ambitious people building meaningful products
            </h2>
          </div>

          <div
            ref={clientsRef}
            className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'
          >
            {clientTypes.map((client) => (
              <div
                key={client.title}
                className='client-item text-center p-8 border border-current/10 hover:border-[var(--primary)]/30 hover:bg-[var(--primary)]/5 transition-all duration-500 group'
              >
                <span className='text-5xl mb-6 block group-hover:scale-110 transition-transform duration-300'>
                  {client.icon}
                </span>
                <h3 className='text-xl font-bold mb-2'>{client.title}</h3>
                <p className='text-sm opacity-60'>{client.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS SECTION (BONUS) */}
      <section className='py-32 px-6 md:px-12 lg:px-36 relative overflow-hidden'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center mb-20'>
            <span className='text-xs primary-orange tracking-[0.3em] uppercase mb-8 block'>
              05 — How I Work
            </span>
            <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold max-w-3xl mx-auto leading-tight'>
              A simple, transparent process
            </h2>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
            {[
              {
                step: '01',
                title: 'Discovery',
                desc: 'Understanding your goals, requirements, and vision for the project.',
              },
              {
                step: '02',
                title: 'Planning',
                desc: 'Breaking down the project into clear milestones and deliverables.',
              },
              {
                step: '03',
                title: 'Development',
                desc: 'Building with clean code, regular updates, and continuous feedback.',
              },
              {
                step: '04',
                title: 'Launch',
                desc: 'Deploying your project and ensuring everything runs smoothly.',
              },
            ].map((process) => (
              <div key={process.step} className='relative group'>
                <div className='absolute -top-4 -left-4 text-8xl font-bold opacity-5 group-hover:opacity-10 transition-opacity'>
                  {process.step}
                </div>
                <div className='relative pt-8'>
                  <span className='text-xs primary-orange font-mono mb-4 block'>
                    {process.step}
                  </span>
                  <h3 className='text-xl font-bold mb-3'>{process.title}</h3>
                  <p className='opacity-60 leading-relaxed'>{process.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className='min-h-[80vh] flex flex-col items-center justify-center px-6 md:px-12 lg:px-36 py-32 relative'>
        {/* Background decoration */}
        <div className='absolute inset-0 overflow-hidden'>
          <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--primary)]/5 rounded-full blur-3xl' />
        </div>

        <div ref={ctaRef} className='text-center max-w-4xl relative z-10'>
          <span className='text-xs primary-orange tracking-[0.3em] uppercase mb-8 block'>
            Ready to Start?
          </span>

          <h2 className='text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8'>
            Have an idea or project in mind?
          </h2>

          <p className='text-xl md:text-2xl opacity-60 mb-12 leading-relaxed max-w-2xl mx-auto'>
            Let's talk and see how we can bring it to life together.
          </p>

          <Link
            href='/contact'
            className='group inline-flex items-center gap-4 px-10 py-5 bg-[var(--primary)] text-white text-lg md:text-xl font-medium hover:shadow-xl hover:shadow-[var(--primary)]/20 transition-all duration-300'
          >
            <span>Get in Touch</span>
            <span className='group-hover:translate-x-2 transition-transform duration-300'>→</span>
          </Link>

          <p className='mt-8 text-sm opacity-40'>
            Usually respond within 24-48 hours
          </p>
        </div>
      </section>

      {/* FOOTER MARQUEE */}
      <section className='py-10'>
        <MarqueeText text="LET'S BUILD TOGETHER •" direction='right' />
      </section>
    </div>
  )
}

export default Services
