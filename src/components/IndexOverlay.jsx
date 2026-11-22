import { Link } from "react-router-dom"
import { pad } from "../content/projects"

export default function IndexOverlay({ projects, activeSlug, onJump }) {
  return (
    <div className="index-overlay" role="dialog" aria-label="Project index">
      {projects.length === 0 ? <p className="index-empty">Nothing on the reel.</p> : null}
      <ol>
        {projects.map((project, i) => {
          const current = project.slug === activeSlug
          return (
            <li key={project.slug} className={current ? "is-current" : undefined}>
              <button type="button" className="index-jump" onClick={() => onJump(project.slug)}>
                <span className="index-no">{pad(i + 1)}</span>
                <span className="index-title">{project.title}</span>
              </button>
              {project.flow?.length ? (
                <Link className="index-process" to={`/work/${project.slug}`}>
                  Process
                </Link>
              ) : (
                <span className="index-process" />
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
