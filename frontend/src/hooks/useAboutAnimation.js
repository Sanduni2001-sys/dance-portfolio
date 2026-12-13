import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function useAboutAnimation(sectionRef) {
  useLayoutEffect(() => {
    const section = sectionRef.current

    if (!section) return

    const mm = gsap.matchMedia()

    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const elements = [
          '.about-section-label',
          '.about-visual',
          '.about-subtitle',
          '.about-title',
          '.about-description',
          '.about-stat',
          '.about-button'
        ]

        elements.forEach((selector) => {
          section.querySelectorAll(selector).forEach((element) => {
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
        })
      },
      section
    )

    return () => mm.revert()
  }, [sectionRef])
}