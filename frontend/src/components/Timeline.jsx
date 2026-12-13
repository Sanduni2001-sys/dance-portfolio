import { useRef } from 'react'
import useTimelineAnimation from '../hooks/useTimelineAnimation'
import './Timeline.css'

const timelineData = [
  {
    year: '2026',
    achievements: [
      'IDS Born to Battle – Rap Battle Winner',
      'Break Out the Dance Clash – 1st Runner-up (All-Style)',
      'True to the Street – 2nd Place (Krump)',
      'Sparrows Dance Group – Dancer & Marketing Manager'
    ]
  },
  {
    year: '2025',
    achievements: [
      'IDS Born to Battle – All-Style Champion',
      'Last Man Standing Battle – All-Style Winner'
    ]
  },
  {
    year: '2024',
    achievements: [
      'RIU Sri Lanka Hotel & Resort – Dancer & Hotel Entertainer (2024–2026)'
    ]
  },
  {
    year: '2023',
    achievements: [
      'IDS – Duo Competition Winner (Beat Killers)'
    ]
  },
  {
    year: '2020',
    achievements: [
      'IDW Kundu Camp Competition – All-Style Solo Winner, Sri Lanka',
      'Derana City of Dance Season 6 – Semi-finalist (Flavor Family Crew)'
    ]
  },
  {
    year: '2018',
    achievements: [
      'IDS Born to Battle – 1st Place (All-Style)',
      'ITN Youth with Talent Season II – 3rd Place'
    ]
  },
  {
    year: '2017',
    achievements: [
      'Back to Street Dance Competition – 3rd Place (All-Style)',
      'Air Force Museum Get Together – Best Dancer (2017–2019)'
    ]
  },
  {
    year: '2016',
    achievements: [
      'The beginning of the dance journey'
    ]
  }
]

function Timeline() {
  const sectionRef = useRef(null)

  useTimelineAnimation(sectionRef)

  return (
    <section
      ref={sectionRef}
      id="timeline"
      className="timeline-section"
    >
      <div className="timeline-container">

        <div className="timeline-section-label">
          <span>03</span>
          <span>CAREER & ACHIEVEMENTS</span>
        </div>

        <div className="timeline-heading">
          <span className="timeline-subtitle">
            THE JOURNEY THROUGH TIME
          </span>

          <h2 className="timeline-title">
            EVERY MOVE.
            <br />
            <span>A MILESTONE.</span>
          </h2>

          <p className="timeline-description">
            A decade of passion, movement,
            discipline and achievement.
          </p>
        </div>

        <div className="timeline-list">
          {timelineData.map((item) => (
            <article
              className="timeline-item"
              key={item.year}
            >
              <div
                className="timeline-marker"
                aria-hidden="true"
              />

              <div className="timeline-year">
                {item.year}
              </div>

              <div className="timeline-content">
                <ul className="timeline-achievements">
                  {item.achievements.map((achievement) => (
                    <li key={achievement}>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Timeline