import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function useHeroAnimation(
  sectionRef,
  stageRef,
  videoRef
) {
  useEffect(() => {
    const section = sectionRef.current
    const stage = stageRef.current
    const video = videoRef.current

    if (!section || !stage || !video) return

    const mm = gsap.matchMedia()

    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        video.pause()

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.5,
            invalidateOnRefresh: true,

            onUpdate: (self) => {
              stage.style.setProperty(
                '--scroll-progress',
                `${self.progress * 100}%`
              )
            }
          }
        })

        const playback = { progress: 0 }
        timeline.fromTo(
  '.hero-progress',
  {
    scaleX: 0
  },
  {
    scaleX: 1,
    duration: 1,
    ease: 'none'
  },
  0
)
        timeline.to(
  '.hero-headline',
  {
    scale: 1.08,
    opacity: 0,
    duration: 0.35,
    ease: 'power2.out'
  },
  0
)

timeline.to(
  '.hero-eyebrow',
  {
    y: -30,
    opacity: 0,
    duration: 0.2,
    ease: 'power2.out'
  },
  0
)

        timeline.to(
          playback,
          {
            progress: 1,
            duration: 1,
            ease: 'none',

            onUpdate: () => {
              if (Number.isFinite(video.duration)) {
                video.currentTime =
                  playback.progress *
                  Math.max(0, video.duration - 0.04)
              }
            }
          },
          0
        )

        timeline.to(
          '.hero-left',
          {
            x: -80,
            opacity: 0,
            duration: 0.3,
            ease: 'power2.out'
          },
          0
        )

        timeline.to(
          '.hero-right',
          {
            x: 80,
            opacity: 0,
            duration: 0.3,
            ease: 'power2.out'
          },
          0
        )

        timeline.to(
          '.scroll-indicator',
          {
            opacity: 0,
            duration: 0.15
          },
          0
        )

        const refresh = () => ScrollTrigger.refresh()

        video.addEventListener(
          'loadedmetadata',
          refresh
        )

        return () => {
          video.removeEventListener(
            'loadedmetadata',
            refresh
          )

          stage.style.removeProperty(
            '--scroll-progress'
          )
        }
      },
      section
    )

    return () => mm.revert()
  }, [sectionRef, stageRef, videoRef])
}