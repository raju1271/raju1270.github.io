
'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { setupAnimations } from '@/animations'
import MarqueeText from '@/components/marquee-text'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

function About() {
  const progressRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const introRef = useRef<HTMLDivElement>(null)
  const journeyRef = useRef<HTMLDivElement>(null)
  const servicesRef = useRef<HTMLDivElement>(null)
  const philosophyRef = useRef<HTMLDivElement>(null)
  const stackRef = useRef<HTMLDivElement>(null)
  const learningRef = useRef<HTMLDivElement>(null)
  const personalRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const image2Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      setupAnimations({
        progress: progressRef.current,
      })

      // HERO TEXT REVEAL
      if (heroRef.current) {
        const heroChars = heroRef.current.querySelectorAll('.hero-char')
        gsap.fromTo(
          heroChars,
          { y: 120, opacity: 0, rotateX: -90 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 1.2,
            stagger: 0.05,
            ease: 'power4.out',
            delay: 0.3,
          }
        )
      }

      // INTRO SECTION ANIMATION
      if (introRef.current) {
        const introLines = introRef.current.querySelectorAll('.intro-line')
        gsap.fromTo(
          introLines,
          { opacity: 0, y: 60, clipPath: 'inset(100% 0 0 0)' },
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0% 0 0 0)',
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: introRef.current,
              start: 'top 75%',
              end: 'top 25%',
            },
          }
        )
      }

      // PARALLAX IMAGE
      if (imageRef.current) {
        gsap.to(imageRef.current, {
          y: 100,
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        })
      }

      if (image2Ref.current) {
        gsap.to(image2Ref.current, {
          y: -80,
          scrollTrigger: {
            trigger: image2Ref.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        })
      }

      // JOURNEY SECTION - HORIZONTAL TEXT REVEAL
      if (journeyRef.current) {
        const journeyParagraphs = journeyRef.current.querySelectorAll('.journey-text')
        journeyParagraphs.forEach((para) => {
          gsap.fromTo(
            para,
            { opacity: 0.1 },
            {
              opacity: 1,
              scrollTrigger: {
                trigger: para,
                start: 'top 80%',
                end: 'top 30%',
                scrub: true,
              },
            }
          )
        })
      }

      // SERVICES SECTION - STAGGER CARDS
      if (servicesRef.current) {
        const serviceItems = servicesRef.current.querySelectorAll('.service-item')
        gsap.fromTo(
          serviceItems,
          { opacity: 0, y: 80, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: servicesRef.current,
              start: 'top 70%',
            },
          }
        )
      }

      // PHILOSOPHY SECTION - REVEAL
      if (philosophyRef.current) {
        const philoItems = philosophyRef.current.querySelectorAll('.philo-item')
        gsap.fromTo(
          philoItems,
          { opacity: 0, x: -50 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: philosophyRef.current,
              start: 'top 70%',
            },
          }
        )
      }

      // STACK SECTION - FLOATING ANIMATION
      if (stackRef.current) {
        const stackItems = stackRef.current.querySelectorAll('.stack-item')
        gsap.fromTo(
          stackItems,
          { opacity: 0, y: 40, rotate: -5 },
          {
            opacity: 1,
            y: 0,
            rotate: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: stackRef.current,
              start: 'top 75%',
            },
          }
        )
      }

      // LEARNING SECTION
      if (learningRef.current) {
        gsap.fromTo(
          learningRef.current.querySelectorAll('.learning-text'),
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: learningRef.current,
              start: 'top 70%',
            },
          }
        )
      }

      // PERSONAL SECTION
      if (personalRef.current) {
        gsap.fromTo(
          personalRef.current.querySelectorAll('.personal-text'),
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.15,
            scrollTrigger: {
              trigger: personalRef.current,
              start: 'top 70%',
            },
          }
        )
      }

      // CTA SECTION - SCALE UP
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { opacity: 0, scale: 0.9 },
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

  // Split text into characters for animation
  const splitText = (text: string) => {
    return text.split('').map((char, i) => (
      <span
        key={i}
        className='hero-char inline-block'
        style={{ display: char === ' ' ? 'inline' : 'inline-block' }}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    ))
  }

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
        <div ref={heroRef} className='text-center overflow-hidden'>
          <h1 className='text-6xl md:text-8xl lg:text-[12rem] font-bold primary-text leading-none tracking-tighter'>
            {splitText('ABOUT')}
          </h1>
          <div className='mt-4 md:mt-8'>
            <span className='text-sm md:text-base primary-orange tracking-[0.3em] uppercase'>
              Developer • Designer • Creator
            </span>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className='absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2'>
          <span className='text-xs tracking-widest opacity-50'>SCROLL</span>
          <div className='w-px h-16 bg-gradient-to-b from-current to-transparent opacity-30' />
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className='min-h-screen flex items-center px-6 md:px-12 lg:px-36 py-20 relative'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center w-full'>
          {/* IMAGE */}
          <div
            ref={imageRef}
            className='relative aspect-[3/4] w-full max-w-md mx-auto lg:mx-0 overflow-hidden'
            style={{ willChange: 'transform' }}
          >
            <Image
              src='/Raju.png'
              alt='profile'
              fill
              quality={100}
              className='object-cover grayscale hover:grayscale-0 transition-all duration-700'
            />
            <div className='absolute inset-0 bg-gradient-to-t from-black/50 to-transparent' />
          </div>

          {/* INTRO TEXT */}
          <div ref={introRef} className='space-y-8'>
            <span className='intro-line text-xs primary-orange tracking-[0.3em] uppercase block'>
              01 — Introduction
            </span>
            <h2 className='intro-line text-3xl md:text-4xl lg:text-5xl font-bold leading-tight'>
              I'm a software developer focused on building modern, scalable web applications.
            </h2>
            <p className='intro-line text-lg md:text-xl opacity-80 leading-relaxed'>
              I enjoy turning ideas into clean, functional digital experiences that balance
              performance, usability, and design.
            </p>
            <p className='intro-line text-lg md:text-xl opacity-60 leading-relaxed'>
              I'm driven by curiosity, continuous learning, and creating software that truly
              matters.
            </p>
          </div>
        </div>
      </section>

      {/* MARQUEE DIVIDER */}
      <section className='py-20'>
        <MarqueeText text='CODE • CREATE • INNOVATE • REPEAT •' direction='left' />
      </section>

      {/* JOURNEY SECTION */}
      <section
        ref={journeyRef}
        className='min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-36 py-32'
      >
        <span className='text-xs primary-orange tracking-[0.3em] uppercase mb-12 block'>
          02 — My Journey
        </span>

        <div className='max-w-5xl'>
          <p className='journey-text text-2xl md:text-4xl lg:text-5xl font-medium leading-snug mb-12'>
            My journey into development started with curiosity about how the web works — and quickly
            turned into a passion for building.
          </p>

          <p className='journey-text text-2xl md:text-4xl lg:text-5xl font-medium leading-snug mb-12 opacity-70'>
            From learning core programming concepts to working with modern frameworks like MERN and
            Next.js, I've been steadily sharpening my skills through real projects and hands-on
            experience.
          </p>

          <p className='journey-text text-xl md:text-2xl lg:text-3xl leading-relaxed opacity-50'>
            Today, I focus on writing clean, maintainable code, understanding users deeply, and
            growing into a developer who builds thoughtful, scalable products.
          </p>
        </div>
      </section>

      {/* SERVICES/WHAT I DO SECTION */}
      <section className='min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-36 py-32 bg-color-secondary'>
        <div className='max-w-7xl mx-auto w-full'>
          <div className='flex flex-col lg:flex-row justify-between gap-12 mb-20'>
            <span className='text-xs tracking-[0.3em] uppercase dark-text'>03 — What I Do</span>
            <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold dark-text max-w-2xl leading-tight'>
              I specialize in building full-stack web applications with a strong emphasis on
              frontend experience and solid backend architecture.
            </h2>
          </div>

          <div ref={servicesRef} className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {[
              {
                number: '01',
                title: 'UI Design',
                desc: 'Designing responsive user interfaces that are intuitive and visually engaging.',
              },
              {
                number: '02',
                title: 'API Development',
                desc: 'Developing scalable APIs that power seamless data flow and functionality.',
              },
              {
                number: '03',
                title: 'Authentication',
                desc: 'Integrating secure authentication systems and robust database solutions.',
              },
              {
                number: '04',
                title: 'Animations',
                desc: 'Adding smooth animations and micro-interactions for delightful experiences.',
              },
              {
                number: '05',
                title: 'Deployment',
                desc: 'Deploying production-ready applications with optimal performance.',
              },
              {
                number: '06',
                title: 'Full-Stack',
                desc: 'End-to-end development from concept to deployment and beyond.',
              },
            ].map((service) => (
              <div
                key={service.number}
                className='service-item p-8 border border-black/10 hover:bg-black/5 transition-all duration-500 group'
              >
                <span className='text-xs opacity-40 mb-4 block'>{service.number}</span>
                <h3 className='text-2xl font-bold dark-text mb-4 group-hover:translate-x-2 transition-transform duration-300'>
                  {service.title}
                </h3>
                <p className='dark-text opacity-70 leading-relaxed'>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHILOSOPHY SECTION */}
      <section className='min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-36 py-32 relative'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24'>
          <div>
            <span className='text-xs primary-orange tracking-[0.3em] uppercase mb-8 block'>
              04 — Philosophy
            </span>
            <h2 className='text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8'>
              Great software is built at the intersection of clarity, simplicity, and purpose.
            </h2>
            <p className='text-lg opacity-60'>
              I prefer simple, well-structured solutions over unnecessary complexity.
            </p>
          </div>

          <div ref={philosophyRef} className='space-y-8 lg:pt-20'>
            {[
              { title: 'Clean Code', desc: 'Clean and readable code that scales' },
              { title: 'Performance', desc: 'Performance and accessibility first' },
              { title: 'Thoughtful UI', desc: 'Thoughtful UI and smooth interactions' },
              { title: 'Growth', desc: 'Continuous improvement through learning' },
            ].map((item, i) => (
              <div
                key={i}
                className='philo-item flex items-start gap-6 p-6 border-l-2 border-current hover:border-[var(--primary)] hover:pl-8 transition-all duration-300'
              >
                <span className='text-xs primary-orange mt-1'>0{i + 1}</span>
                <div>
                  <h3 className='text-xl font-bold mb-2'>{item.title}</h3>
                  <p className='opacity-60'>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECH STACK SECTION */}
      <section className='py-32 px-6 md:px-12 lg:px-36 relative overflow-hidden'>
        <div className='max-w-7xl mx-auto'>
          <div className='flex flex-col lg:flex-row justify-between gap-12 mb-16'>
            <span className='text-xs primary-orange tracking-[0.3em] uppercase'>
              05 — Tech Stack
            </span>
            <div className='max-w-2xl'>
              <p className='text-xl md:text-2xl leading-relaxed opacity-80'>
                My primary tools include MERN, Next.js, TypeScript, TailwindCSS, GSAP, and modern
                backend technologies.
              </p>
              <p className='text-lg mt-4 opacity-50'>
                I'm comfortable working across the stack and continuously exploring better tools and
                patterns.
              </p>
            </div>
          </div>

          <div ref={stackRef} className='flex flex-wrap gap-4'>
            {[
              'Next.js',
              'React',
              'Node.js',
              'Express',
              'MongoDB',
              'TypeScript',
              'TailwindCSS',
              'GSAP',
              'Framer Motion',
              'MySQL',
              'Git',
              'Figma',
            ].map((tech) => (
              <span
                key={tech}
                className='stack-item px-6 py-3 border border-current/20 text-lg hover:bg-[var(--primary)] hover:text-white hover:border-transparent transition-all duration-300 cursor-default'
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* IMAGE DIVIDER */}
      <section className='relative h-[60vh] overflow-hidden'>
        <div
          ref={image2Ref}
          className='absolute inset-0 scale-110'
          style={{ willChange: 'transform' }}
        >
          <Image
            src='/imgi_5_04.jpg'
            alt='Creative work'
            fill
            className='object-cover'
          />
          <div className='absolute inset-0 bg-black/60' />
        </div>
        <div className='relative z-10 h-full flex items-center justify-center'>
          <h2 className='text-5xl md:text-7xl lg:text-8xl font-bold text-center px-6'>
            ALWAYS LEARNING
          </h2>
        </div>
      </section>

      {/* LEARNING SECTION */}
      <section ref={learningRef} className='py-32 px-6 md:px-12 lg:px-36'>
        <div className='max-w-5xl mx-auto'>
          <span className='learning-text text-xs primary-orange tracking-[0.3em] uppercase mb-8 block'>
            06 — Currently Exploring
          </span>

          <p className='learning-text text-2xl md:text-3xl lg:text-4xl leading-relaxed mb-8'>
            Currently, I'm focused on deepening my understanding of system design, performance
            optimization, and scalable architecture.
          </p>

          <p className='learning-text text-xl md:text-2xl opacity-60 leading-relaxed'>
            I'm also exploring advanced animations, smooth scrolling experiences, and modern UI
            patterns to create more engaging products.
          </p>
        </div>
      </section>

      {/* PERSONAL TOUCH SECTION */}
      <section ref={personalRef} className='py-32 px-6 md:px-12 lg:px-36 bg-color-secondary'>
        <div className='max-w-5xl mx-auto'>
          <span className='personal-text text-xs tracking-[0.3em] uppercase dark-text mb-8 block'>
            07 — Beyond Code
          </span>

          <p className='personal-text text-2xl md:text-3xl lg:text-4xl leading-relaxed dark-text mb-8'>
            Outside of coding, I enjoy exploring new technologies, improving my design sense, and
            learning from real-world products.
          </p>

          <p className='personal-text text-xl md:text-2xl dark-text opacity-60 leading-relaxed'>
            I believe consistency, curiosity, and discipline are key to long-term growth in tech.
          </p>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className='min-h-screen flex flex-col items-center justify-center px-6 md:px-12 lg:px-36 py-32'>
        <div ref={ctaRef} className='text-center max-w-4xl'>
          <span className='text-xs primary-orange tracking-[0.3em] uppercase mb-8 block'>
            Let's Connect
          </span>

          <h2 className='text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8'>
            I'm always excited to collaborate, learn, and take on new challenges.
          </h2>

          <p className='text-xl md:text-2xl opacity-60 mb-12 leading-relaxed'>
            If you're building something meaningful or looking for a developer who cares about
            quality and growth — let's connect.
          </p>

          <Link
            href='/contact'
            className='group inline-flex items-center gap-4 text-xl md:text-2xl primary-orange hover:opacity-80 transition-opacity'
          >
            <span className='underline underline-offset-8'>Get in Touch</span>
            <span className='group-hover:translate-x-2 transition-transform duration-300'>↗</span>
          </Link>
        </div>
      </section>

      {/* FOOTER MARQUEE */}
      <section className='py-10'>
        <MarqueeText text="Let's Work Together •" direction='right' />
      </section>
    </div>
  )
}

export default About