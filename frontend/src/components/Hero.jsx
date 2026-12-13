import { useRef } from 'react'
import useHeroAnimation from '../hooks/useHeroAnimation'
import './Hero.css'

function Hero() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const videoRef = useRef(null)

  useHeroAnimation(sectionRef, stageRef, videoRef)

  return (
    <section
      id="home"
      className="hero-scroll"
      ref={sectionRef}
    >
      <div className="hero-stage" ref={stageRef}>

        <div className="hero-background" />

        <div className="hero-brand">
          <span className="hero-eyebrow">
            THE ART OF MOVEMENT
          </span>

          <h1 className="hero-headline">
            BONE
            <span>BREAKER</span>
          </h1>
        </div>

        <div className="hero-visual">
          <video
            ref={videoRef}
            src="/videos/bb2.mp4"
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
          />
        </div>

        <div className="hero-left">
          <span className="hero-label">
            EST. 2016
          </span>

          <h2 className="artist-name">
            NIMESH
            <br />
            MADUWANTHA
          </h2>

          <p>Sri Lanka's Bone Breaker</p>
        </div>

        <div className="hero-right">
          <span className="hero-label">
            BASED IN SRI LANKA
          </span>

          <p className="artist-role">
            PROFESSIONAL DANCER
            <br />
            PERFORMER
            <br />
            CHOREOGRAPHER
          </p>

          <a href="#booking" className="hero-button">
            BOOK A PERFORMANCE ↗
          </a>
        </div>

        <div className="scroll-indicator">
          <span>SCROLL TO EXPERIENCE</span>
          <span>↓</span>
        </div>

        <div className="hero-progress" />

      </div>
    </section>
  )
}

export default Hero