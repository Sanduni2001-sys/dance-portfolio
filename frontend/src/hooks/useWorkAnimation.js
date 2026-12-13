import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function useWorkAnimation(sectionRef) {
  useLayoutEffect(() => {
    const section = sectionRef.current

    if (!section) return

    const mm = gsap.matchMedia()

    mm.add(
      {
        isDesktop: '(min-width: 901px)',
        isMobile: '(max-width: 900px)',
        reduceMotion: '(prefers-reduced-motion: reduce)'
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions

        if (reduceMotion) return

        // Section heading animation

        const headingElements = [
          '.work-section-label',
          '.work-subtitle',
          '.work-title',
          '.work-intro'
        ]

        headingElements.forEach((selector) => {
          const element = section.querySelector(selector)

          if (!element) return

          gsap.fromTo(
            element,
            {
              y: 40,
              opacity: 0
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
              }
            }
          )
        })

        // Work cards animation

        const cards = section.querySelectorAll('.work-card')

        if (isDesktop) {
          gsap.fromTo(
            cards,
            {
              y: 60,
              opacity: 0
            },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              stagger: 0.18,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: section.querySelector('.work-grid'),
                start: 'top 85%',
                toggleActions: 'play none none reverse'
              }
            }
          )
        } else {
          cards.forEach((card) => {
            gsap.fromTo(
              card,
              {
                y: 40,
                opacity: 0
              },
              {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 85%',
                  toggleActions: 'play none none reverse'
                }
              }
            )
          })
        }
      },
      section
    )

    return () => mm.revert()
  }, [sectionRef])
}