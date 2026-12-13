import { useRef } from 'react'
import useAboutAnimation from '../hooks/useAboutAnimation'
import './About.css'

function About() {
  const sectionRef = useRef(null)

  useAboutAnimation(sectionRef)

  return (
    <section
      id="about"
      className="about-section"
      ref={sectionRef}
    >
        <div className="about-container">

        {/* Section Heading */}

        <div className="about-section-label">
        <span>01</span>
            <span>ABOUT THE ARTIST</span>
        </div>

        <div className="about-grid">

          {/* Artist Portrait */}

          <div className="about-visual">

            <div className="about-image">
              <span>NM.</span>
            </div>

            <div className="about-image-caption">
              NIMESH MADUWANTHA
            </div>

          </div>

          {/* Artist Biography */}

          <div className="about-content">

            <span className="about-subtitle">
              MORE THAN A DANCER
            </span>

            <h2 className="about-title">
              BORN TO
              <br />
              <span>BREAK LIMITS.</span>
            </h2>

            <p className="about-description">
              Nimesh Maduwantha is a Sri Lankan
              professional dancer, performer and
              choreographer whose journey began
              in 2016.
            </p>

            <p className="about-description">
              Known for his distinctive Bone Breaking
              style, exceptional flexibility and
              powerful stage presence, he brings
              together Hip-Hop, All-Style, Krump
              and underground dance culture.
            </p>

            <p className="about-description">
              From competitive dance battles to
              television appearances and professional
              stage entertainment, his journey
              reflects creativity, dedication
              and artistic expression.
            </p>

            {/* Career Highlights */}

            <div className="about-stats">

              <div className="about-stat">
                <strong>2016</strong>
                <span>THE JOURNEY BEGAN</span>
              </div>

              <div className="about-stat">
                <strong>10+</strong>
                <span>COMPETITION HONOURS</span>
              </div>

            </div>

            <a href="#work" className="about-button">
              DISCOVER MY JOURNEY ↗
            </a>

          </div>

        </div>

      </div>

    </section>
  )
}

export default About