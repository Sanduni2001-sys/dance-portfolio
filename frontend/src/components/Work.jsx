import { useRef } from 'react'
import useWorkAnimation from '../hooks/useWorkAnimation'
import './Work.css'

const workItems = [
  {
    id: '01',
    category: 'DANCE COMPETITIONS',
    title: 'Competitions',
    description:
      'Exploring creativity and movement through competitive dance.'
  },
  {
    id: '02',
    category: 'LIVE ENTERTAINMENT',
    title: 'Performances',
    description:
      'Expressing artistic vision through powerful stage performances.'
  },
  {
    id: '03',
    category: 'SCREEN & MEDIA',
    title: 'Television',
    description:
      'Bringing the art of movement to audiences beyond the stage.'
  }
]

function Work() {
  const sectionRef = useRef(null)

  useWorkAnimation(sectionRef)

  return (
    <section
      id="work"
      className="work-section"
      ref={sectionRef}
    >
      <div className="work-container">

        <div className="work-section-label">
          <span>02</span>
          <span>SELECTED WORK</span>
        </div>

        <div className="work-heading">

          <span className="work-subtitle">
            THE JOURNEY IN MOTION
          </span>

          <h2 className="work-title">
            BEYOND THE
            <br />
            <span>STAGE.</span>
          </h2>

          <p className="work-intro">
            A journey through movement,
            creativity and artistic expression.
          </p>

        </div>

        <div className="work-grid">

          {workItems.map((item) => (
            <article
              className="work-card"
              key={item.id}
            >

              <div className="work-card-image">
                <span>{item.id}</span>
              </div>

              <div className="work-card-content">

                <span className="work-card-category">
                  {item.category}
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

              </div>

            </article>
          ))}

        </div>

      </div>

    </section>
  )
}

export default Work