import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function useTimelineAnimation(sectionRef) {
  useLayoutEffect(() => {
    const section = sectionRef.current

    if (!section) return

    const mm = gsap.matchMedia()

    let refreshFrame

    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const elements = section.querySelectorAll(
          '.timeline-section-label, .timeline-heading, .timeline-item'
        )

        elements.forEach((element) => {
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
                toggleActions: 'play none none reverse',
                invalidateOnRefresh: true
              }
            }
          )
        })

        refreshFrame = requestAnimationFrame(() => {
          ScrollTrigger.refresh()
        })
      },
      section
    )

    return () => {
      cancelAnimationFrame(refreshFrame)
      mm.revert()
    }
  }, [sectionRef])
}