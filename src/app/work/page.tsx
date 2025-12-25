'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { setupAnimations } from '@/animations'
import MarqueeText from '@/components/marquee-text'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  highlights: string[]
  techStack: string[]
  image: string
  liveUrl?: string
  githubUrl?: string
  featured: boolean
}

const projects: Project[] = [
  {
    id: 'syncsavvy',
    title: 'SyncSavvy',
    subtitle: 'Cloud Storage Platform',
    description:
      'A secure and user-friendly cloud storage application designed for seamless file management.',
    highlights: [
      'User authentication and authorization',
      'File upload, preview, share, and search',
      'Clean and responsive UI',
    ],
    techStack: ['Next.js', 'TailwindCSS', 'Shadcn/UI', 'Appwrite'],
    image: '/imgi_4_03.jpg',
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 'mail-ai',
    title: 'Mail-AI',
    subtitle: 'Smart Email Assistant',
    description:
      'An AI-powered email manager that improves productivity through smart summaries and assisted writing.',
    highlights: [
      'AI-generated email summaries',
      'Multi-account email support',
      'Fast and intuitive user experience',
    ],
    techStack: ['Next.js', 'TailwindCSS', 'Clerk', 'AI APIs'],
    image: '/imgi_5_04.jpg',
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 'portfolio',
    title: 'Portfolio',
    subtitle: 'Personal Website',
    description:
      'A personal portfolio website built to showcase my work, skills, and approach to development.',
    highlights: [
      'Smooth animations and transitions',
      'Clean, modern UI',
      'Performance-optimized build',
    ],
    techStack: ['Next.js', 'TailwindCSS', 'GSAP', 'Framer Motion'],
    image: '/Raju.png',
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
]

function Work() {
  const progressRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const introRef = useRef<HTMLDivElement>(null)
  const projectsRef = useRef<HTMLDivElement>(null)
  const approachRef = useRef<HTMLDivElement>(null)
  const skillsRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const [activeProject, setActiveProject] = useState<string | null>(null)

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
          { y: 150, opacity: 0, rotateX: -45 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 1.4,
            stagger: 0.12,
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

      // PROJECT CARDS
      if (projectsRef.current) {
        const projectCards = projectsRef.current.querySelectorAll('.project-card')
        projectCards.forEach((card, index) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 120, scale: 0.95 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 1.2,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
              },
              delay: index * 0.15,
            }
          )
        })
      }

      // APPROACH SECTION
      if (approachRef.current) {
        const approachItems = approachRef.current.querySelectorAll('.approach-item')
        gsap.fromTo(
          approachItems,
          { opacity: 0, x: -40 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: approachRef.current,
              start: 'top 70%',
            },
          }
        )
      }

      // SKILLS SECTION
      if (skillsRef.current) {
        const skillItems = skillsRef.current.querySelectorAll('.skill-item')
        gsap.fromTo(
          skillItems,
          { opacity: 0, scale: 0.8 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: skillsRef.current,
              start: 'top 75%',
            },
          }
        )
      }

      // CTA SECTION
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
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
          <h1 className='hero-line text-5xl md:text-7xl lg:text-[9rem] font-bold primary-text leading-none tracking-tighter'>
            SELECTED
          </h1>
          <h1 className='hero-line text-5xl md:text-7xl lg:text-[9rem] font-bold primary-text leading-none tracking-tighter'>
            WORK &
          </h1>
          <h1 className='hero-line text-5xl md:text-7xl lg:text-[9rem] font-bold primary-text leading-none tracking-tighter'>
            PROJECTS
          </h1>
          <p className='hero-sub mt-12 text-lg md:text-xl opacity-60 max-w-2xl mx-auto leading-relaxed'>
            A collection of projects built with focus on clarity, performance, and real-world
            usability.
          </p>
        </div>

        {/* Project count */}
        <div className='absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4'>
          <span className='text-6xl md:text-8xl font-bold primary-orange opacity-20'>
            0{projects.length}
          </span>
          <span className='text-xs tracking-widest opacity-50'>PROJECTS</span>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section ref={introRef} className='py-32 px-6 md:px-12 lg:px-36'>
        <div className='max-w-5xl'>
          <span className='intro-item text-xs primary-orange tracking-[0.3em] uppercase mb-8 block'>
            01 — Featured Work
          </span>
          <p className='intro-item text-2xl md:text-3xl lg:text-4xl leading-relaxed mb-6'>
            Here's a collection of projects I've worked on—each built with a focus on clarity,
            performance, and real-world usability.
          </p>
          <p className='intro-item text-xl opacity-60 leading-relaxed'>
            These projects reflect my approach to problem-solving, clean architecture, and
            thoughtful user experience.
          </p>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section ref={projectsRef} className='py-20 px-6 md:px-12 lg:px-24'>
        <div className='max-w-7xl mx-auto space-y-32'>
          {projects.map((project, index) => (
            <div
              key={project.id}
              className='project-card group'
              onMouseEnter={() => setActiveProject(project.id)}
              onMouseLeave={() => setActiveProject(null)}
            >
              <div
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
              >
                {/* PROJECT IMAGE */}
                <div
                  className={`relative aspect-[4/3] overflow-hidden ${index % 2 === 1 ? 'lg:order-2' : ''}`}
                >
                  <div className='absolute inset-0 bg-[var(--primary)]/10 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500' />
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className='object-cover transition-transform duration-700 group-hover:scale-105'
                  />
                  {/* Project number overlay */}
                  <div className='absolute top-6 left-6 z-20'>
                    <span className='text-7xl md:text-9xl font-bold text-white/10'>
                      0{index + 1}
                    </span>
                  </div>
                </div>

                {/* PROJECT INFO */}
                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div>
                    <span className='text-xs primary-orange tracking-[0.3em] uppercase mb-3 block'>
                      {project.subtitle}
                    </span>
                    <h3 className='text-4xl md:text-5xl lg:text-6xl font-bold group-hover:text-[var(--primary)] transition-colors duration-300'>
                      {project.title}
                    </h3>
                  </div>

                  <p className='text-lg md:text-xl opacity-70 leading-relaxed'>
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <div className='space-y-3'>
                    <span className='text-xs uppercase tracking-wider opacity-40'>Highlights</span>
                    <ul className='space-y-2'>
                      {project.highlights.map((highlight) => (
                        <li key={highlight} className='flex items-center gap-3 opacity-80'>
                          <span className='w-1.5 h-1.5 bg-[var(--primary)] rounded-full' />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack */}
                  <div className='flex flex-wrap gap-2 pt-4'>
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className='px-4 py-2 text-sm border border-current/20 opacity-70'
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className='flex gap-6 pt-4'>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='group/link flex items-center gap-2 text-lg font-medium hover:text-[var(--primary)] transition-colors'
                      >
                        <span>Live Demo</span>
                        <span className='group-hover/link:translate-x-1 transition-transform'>
                          →
                        </span>
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='group/link flex items-center gap-2 text-lg font-medium hover:text-[var(--primary)] transition-colors'
                      >
                        <span>GitHub</span>
                        <span className='group-hover/link:translate-x-1 transition-transform'>
                          →
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MARQUEE DIVIDER */}
      <section className='py-20'>
        <MarqueeText text='CODE • BUILD • SHIP • REPEAT •' direction='left' />
      </section>

      {/* HOW I APPROACH PROJECTS */}
      <section className='py-32 px-6 md:px-12 lg:px-36 bg-color-secondary'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24'>
            <div>
              <span className='text-xs tracking-[0.3em] uppercase dark-text opacity-60 mb-8 block'>
                02 — My Approach
              </span>
              <h2 className='text-4xl md:text-5xl lg:text-6xl font-bold leading-tight dark-text mb-8'>
                How I Approach Projects
              </h2>
              <p className='text-lg dark-text opacity-60'>
                Every project starts with understanding the problem and the end user.
              </p>
            </div>

            <div ref={approachRef} className='space-y-6 lg:pt-16'>
              {[
                { icon: '✍️', text: 'Writing clean, maintainable code' },
                { icon: '🧩', text: 'Building scalable and reusable components' },
                { icon: '⚡', text: 'Optimizing performance and accessibility' },
                { icon: '🎯', text: 'Delivering practical, real-world solutions' },
              ].map((item) => (
                <div
                  key={item.text}
                  className='approach-item flex items-center gap-6 p-6 bg-white/50 hover:bg-white transition-all duration-300 group'
                >
                  <span className='text-3xl group-hover:scale-110 transition-transform duration-300'>
                    {item.icon}
                  </span>
                  <p className='text-lg md:text-xl dark-text font-medium'>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHAT THESE PROJECTS REPRESENT */}
      <section className='py-32 px-6 md:px-12 lg:px-36'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center mb-20'>
            <span className='text-xs primary-orange tracking-[0.3em] uppercase mb-8 block'>
              03 — What These Represent
            </span>
            <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold max-w-3xl mx-auto leading-tight'>
              These projects demonstrate my ability to...
            </h2>
          </div>

          <div ref={skillsRef} className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
            {[
              {
                icon: '🔄',
                title: 'Full Stack',
                desc: 'Work across the entire stack',
              },
              {
                icon: '💡',
                title: 'Ideation',
                desc: 'Translate ideas into working products',
              },
              {
                icon: '📚',
                title: 'Learning',
                desc: 'Learn and apply new technologies quickly',
              },
              {
                icon: '🚀',
                title: 'Production',
                desc: 'Build production-ready applications',
              },
            ].map((skill) => (
              <div
                key={skill.title}
                className='skill-item text-center p-8 border border-current/10 hover:border-[var(--primary)]/30 hover:bg-[var(--primary)]/5 transition-all duration-500 group'
              >
                <span className='text-5xl mb-6 block group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300'>
                  {skill.icon}
                </span>
                <h3 className='text-xl font-bold mb-2'>{skill.title}</h3>
                <p className='text-sm opacity-60'>{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className='min-h-[70vh] flex flex-col items-center justify-center px-6 md:px-12 lg:px-36 py-32 relative'>
        {/* Background decoration */}
        <div className='absolute inset-0 overflow-hidden'>
          <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--primary)]/5 rounded-full blur-3xl' />
        </div>

        <div ref={ctaRef} className='text-center max-w-4xl relative z-10'>
          <span className='text-xs primary-orange tracking-[0.3em] uppercase mb-8 block'>
            Interested in Working Together?
          </span>

          <h2 className='text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8'>
            Let's create something amazing together.
          </h2>

          <p className='text-xl md:text-2xl opacity-60 mb-12 leading-relaxed max-w-2xl mx-auto'>
            Interested in working together or learning more about a project?
          </p>

          <div className='flex flex-col sm:flex-row gap-4 justify-center'>
            <Link
              href='/contact'
              className='group inline-flex items-center justify-center gap-4 px-10 py-5 bg-[var(--primary)] text-white text-lg font-medium hover:shadow-xl hover:shadow-[var(--primary)]/20 transition-all duration-300'
            >
              <span>Get in Touch</span>
              <span className='group-hover:translate-x-2 transition-transform duration-300'>→</span>
            </Link>
            <Link
              href='/services'
              className='group inline-flex items-center justify-center gap-4 px-10 py-5 border border-current/30 text-lg font-medium hover:border-[var(--primary)] hover:text-[var(--primary)] transition-all duration-300'
            >
              <span>View Services</span>
              <span className='group-hover:translate-x-2 transition-transform duration-300'>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER MARQUEE */}
      <section className='py-10'>
        <MarqueeText text='MORE PROJECTS COMING SOON •' direction='right' />
      </section>
    </div>
  )
}

export default Work