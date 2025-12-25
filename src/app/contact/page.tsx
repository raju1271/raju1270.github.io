'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef, useState } from 'react'
import { setupAnimations } from '@/animations'
import MarqueeText from '@/components/marquee-text'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

function Contact() {
  const progressRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const introRef = useRef<HTMLDivElement>(null)
  const reasonsRef = useRef<HTMLDivElement>(null)
  const detailsRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLDivElement>(null)
  const closingRef = useRef<HTMLDivElement>(null)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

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
          { y: 150, opacity: 0, rotateX: -90 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 1.2,
            stagger: 0.03,
            ease: 'power4.out',
            delay: 0.3,
          }
        )

        const heroSub = heroRef.current.querySelector('.hero-sub')
        gsap.fromTo(
          heroSub,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1, delay: 1, ease: 'power3.out' }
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

      // REASONS SECTION - STAGGER CARDS
      if (reasonsRef.current) {
        const reasonItems = reasonsRef.current.querySelectorAll('.reason-item')
        gsap.fromTo(
          reasonItems,
          { opacity: 0, x: -50, scale: 0.95 },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: reasonsRef.current,
              start: 'top 70%',
            },
          }
        )
      }

      // DETAILS SECTION
      if (detailsRef.current) {
        const detailItems = detailsRef.current.querySelectorAll('.detail-item')
        gsap.fromTo(
          detailItems,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: detailsRef.current,
              start: 'top 70%',
            },
          }
        )
      }

      // FORM SECTION
      if (formRef.current) {
        gsap.fromTo(
          formRef.current,
          { opacity: 0, y: 80 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: formRef.current,
              start: 'top 75%',
            },
          }
        )
      }

      // CLOSING SECTION
      if (closingRef.current) {
        gsap.fromTo(
          closingRef.current.querySelectorAll('.closing-text'),
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.2,
            scrollTrigger: {
              trigger: closingRef.current,
              start: 'top 75%',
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })

    // Reset submitted state after 5 seconds
    setTimeout(() => setSubmitted(false), 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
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
        <div ref={heroRef} className='text-center overflow-hidden max-w-6xl'>
          <h1 className='text-5xl md:text-7xl lg:text-[9rem] font-bold primary-text leading-none tracking-tighter mb-6'>
            {splitText("LET'S BUILD")}
          </h1>
          <h1 className='text-5xl md:text-7xl lg:text-[9rem] font-bold primary-text leading-none tracking-tighter'>
            {splitText('SOMETHING')}
          </h1>
          <h1 className='text-5xl md:text-7xl lg:text-[9rem] font-bold primary-text leading-none tracking-tighter'>
            {splitText('MEANINGFUL')}
          </h1>
          <p className='hero-sub mt-12 text-lg md:text-xl opacity-60 max-w-2xl mx-auto leading-relaxed'>
            I'm always open to discussing new ideas, collaborations, and opportunities.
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
        <div className='max-w-4xl'>
          <span className='intro-item text-xs primary-orange tracking-[0.3em] uppercase mb-8 block'>
            01 — Get in Touch
          </span>
          <p className='intro-item text-2xl md:text-3xl lg:text-4xl leading-relaxed mb-6'>
            Whether you have a project in mind, a question, or just want to connect — feel free to
            reach out.
          </p>
          <p className='intro-item text-xl opacity-60 leading-relaxed'>
            I'd love to hear from you.
          </p>
        </div>
      </section>

      {/* WHEN TO CONTACT SECTION */}
      <section className='py-32 px-6 md:px-12 lg:px-36 bg-color-secondary'>
        <div className='max-w-7xl mx-auto'>
          <div className='flex flex-col lg:flex-row justify-between gap-12 mb-16'>
            <span className='text-xs tracking-[0.3em] uppercase dark-text'>
              02 — When to Reach Out
            </span>
            <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold dark-text max-w-2xl leading-tight'>
              You can reach out if you're...
            </h2>
          </div>

          <div ref={reasonsRef} className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {[
              {
                icon: '🚀',
                title: 'Building a Web App',
                desc: 'Looking to build or improve a web application with modern technologies.',
              },
              {
                icon: '🤝',
                title: 'Exploring Collaboration',
                desc: 'Exploring collaboration or freelance opportunities for exciting projects.',
              },
              {
                icon: '💼',
                title: 'Hiring',
                desc: 'Hiring for a software development role and think I might be a good fit.',
              },
              {
                icon: '💡',
                title: 'Discussing Ideas',
                desc: 'Interested in discussing ideas, tech, or learning together.',
              },
            ].map((reason, i) => (
              <div
                key={i}
                className='reason-item p-8 md:p-10 border border-black/10 hover:bg-black/5 transition-all duration-500 group'
              >
                <span className='text-4xl mb-6 block group-hover:scale-110 transition-transform duration-300'>
                  {reason.icon}
                </span>
                <h3 className='text-xl md:text-2xl font-bold dark-text mb-3 group-hover:translate-x-2 transition-transform duration-300'>
                  {reason.title}
                </h3>
                <p className='dark-text opacity-70 leading-relaxed'>{reason.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE DIVIDER */}
      <section className='py-16'>
        <MarqueeText text="LET'S CONNECT •" direction='left' />
      </section>

      {/* CONTACT DETAILS & FORM SECTION */}
      <section className='py-32 px-6 md:px-12 lg:px-36'>
        <div className='max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24'>
          {/* LEFT - CONTACT DETAILS */}
          <div ref={detailsRef}>
            <span className='detail-item text-xs primary-orange tracking-[0.3em] uppercase mb-12 block'>
              03 — Contact Details
            </span>

            <div className='space-y-10'>
              {/* Email */}
              <div className='detail-item group'>
                <span className='text-xs opacity-50 uppercase tracking-wider mb-2 block'>
                  Email
                </span>
                <a
                  href='mailto:rajuweb7@gmail.com'
                  className='text-2xl md:text-3xl font-medium hover:text-[var(--primary)] transition-colors duration-300 flex items-center gap-3'
                >
                  rajuweb7@gmail.com
                  <span className='opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300'>
                    ↗
                  </span>
                </a>
              </div>

              {/* Location */}
              <div className='detail-item'>
                <span className='text-xs opacity-50 uppercase tracking-wider mb-2 block'>
                  Location
                </span>
                <p className='text-2xl md:text-3xl font-medium'>
                  India{' '}
                  <span className='text-lg opacity-50 font-normal'>(Remote-friendly)</span>
                </p>
              </div>

              {/* Availability */}
              <div className='detail-item'>
                <span className='text-xs opacity-50 uppercase tracking-wider mb-2 block'>
                  Availability
                </span>
                <p className='text-xl md:text-2xl'>
                  Open to full-time roles, freelance & collaborations
                </p>
                <div className='flex items-center gap-2 mt-3'>
                  <span className='w-2 h-2 bg-green-500 rounded-full animate-pulse' />
                  <span className='text-sm opacity-60'>Currently available</span>
                </div>
              </div>

              {/* Social Links */}
              <div className='detail-item pt-8 border-t border-current/10'>
                <span className='text-xs opacity-50 uppercase tracking-wider mb-6 block'>
                  Social Links
                </span>
                <div className='flex flex-wrap gap-4'>
                  <a
                    href='https://github.com/raju1270'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='group flex items-center gap-3 px-6 py-4 border border-current/20 hover:bg-[var(--primary)] hover:text-white hover:border-transparent transition-all duration-300'
                  >
                    <svg
                      className='w-5 h-5'
                      fill='currentColor'
                      viewBox='0 0 24 24'
                      aria-hidden='true'
                    >
                      <path
                        fillRule='evenodd'
                        d='M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z'
                        clipRule='evenodd'
                      />
                    </svg>
                    <span className='font-medium'>GitHub</span>
                    <span className='group-hover:translate-x-1 transition-transform duration-300'>
                      ↗
                    </span>
                  </a>

                  <a
                    href='https://linkedin.com/in/raju306'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='group flex items-center gap-3 px-6 py-4 border border-current/20 hover:bg-[var(--primary)] hover:text-white hover:border-transparent transition-all duration-300'
                  >
                    <svg
                      className='w-5 h-5'
                      fill='currentColor'
                      viewBox='0 0 24 24'
                      aria-hidden='true'
                    >
                      <path d='M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' />
                    </svg>
                    <span className='font-medium'>LinkedIn</span>
                    <span className='group-hover:translate-x-1 transition-transform duration-300'>
                      ↗
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT - CONTACT FORM */}
          <div ref={formRef}>
            <span className='text-xs primary-orange tracking-[0.3em] uppercase mb-6 block'>
              04 — Send a Message
            </span>
            <h3 className='text-2xl md:text-3xl font-bold mb-4'>Have something in mind?</h3>
            <p className='text-lg opacity-60 mb-10'>
              Fill out the form below and I'll get back to you as soon as possible.
            </p>

            {submitted ? (
              <div className='p-10 border border-green-500/30 bg-green-500/5 text-center'>
                <span className='text-4xl mb-4 block'>✓</span>
                <h4 className='text-xl font-bold mb-2'>Message Sent!</h4>
                <p className='opacity-60'>Thank you for reaching out. I'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className='space-y-8'>
                {/* Name Field */}
                <div className='group'>
                  <label
                    htmlFor='name'
                    className='text-xs uppercase tracking-wider opacity-50 mb-3 block'
                  >
                    Name
                  </label>
                  <input
                    type='text'
                    id='name'
                    name='name'
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className='w-full bg-transparent border-b-2 border-current/20 focus:border-[var(--primary)] py-4 text-lg outline-none transition-colors duration-300 placeholder:opacity-30'
                    placeholder='Your name'
                  />
                </div>

                {/* Email Field */}
                <div className='group'>
                  <label
                    htmlFor='email'
                    className='text-xs uppercase tracking-wider opacity-50 mb-3 block'
                  >
                    Email
                  </label>
                  <input
                    type='email'
                    id='email'
                    name='email'
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className='w-full bg-transparent border-b-2 border-current/20 focus:border-[var(--primary)] py-4 text-lg outline-none transition-colors duration-300 placeholder:opacity-30'
                    placeholder='your@email.com'
                  />
                </div>

                {/* Message Field */}
                <div className='group'>
                  <label
                    htmlFor='message'
                    className='text-xs uppercase tracking-wider opacity-50 mb-3 block'
                  >
                    Message
                  </label>
                  <textarea
                    id='message'
                    name='message'
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className='w-full bg-transparent border-b-2 border-current/20 focus:border-[var(--primary)] py-4 text-lg outline-none transition-colors duration-300 placeholder:opacity-30 resize-none'
                    placeholder='Tell me about your project...'
                  />
                </div>

                {/* Submit Button */}
                <button
                  type='submit'
                  disabled={isSubmitting}
                  className='group relative w-full md:w-auto px-12 py-5 bg-[var(--primary)] text-white font-medium text-lg overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-[var(--primary)]/20 disabled:opacity-50 disabled:cursor-not-allowed'
                >
                  <span
                    className={`flex items-center justify-center gap-3 transition-transform duration-300 ${isSubmitting ? 'translate-y-full opacity-0' : ''}`}
                  >
                    Start a Conversation
                    <span className='group-hover:translate-x-2 transition-transform duration-300'>
                      →
                    </span>
                  </span>
                  {isSubmitting && (
                    <span className='absolute inset-0 flex items-center justify-center'>
                      <svg
                        className='animate-spin h-5 w-5'
                        xmlns='http://www.w3.org/2000/svg'
                        fill='none'
                        viewBox='0 0 24 24'
                        aria-hidden='true'
                      >
                        <title>Loading</title>
                        <circle
                          className='opacity-25'
                          cx='12'
                          cy='12'
                          r='10'
                          stroke='currentColor'
                          strokeWidth='4'
                        />
                        <path
                          className='opacity-75'
                          fill='currentColor'
                          d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                        />
                      </svg>
                    </span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* CLOSING SECTION */}
      <section
        ref={closingRef}
        className='min-h-[60vh] flex flex-col items-center justify-center px-6 md:px-12 lg:px-36 py-32 text-center'
      >
        <p className='closing-text text-2xl md:text-3xl lg:text-4xl max-w-3xl leading-relaxed mb-6'>
          I value thoughtful conversations and meaningful work.
        </p>
        <p className='closing-text text-xl md:text-2xl opacity-50'>
          Looking forward to connecting with you.
        </p>
      </section>

      {/* FOOTER MARQUEE */}
      <section className='py-10'>
        <MarqueeText text="LET'S WORK TOGETHER •" direction='right' />
      </section>
    </div>
  )
}

export default Contact