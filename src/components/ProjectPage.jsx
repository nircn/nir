import { useEffect } from "react"
import { Link, Navigate, useParams } from "react-router-dom"
import { getProject, pad, site } from "../content/projects"
import Header from "./Header"
import Film, { StepMedia } from "./Film"

export default function ProjectPage() {
  const { slug } = useParams()
  const project = getProject(slug)

  useEffect(() => {
    if (!project) return
    document.title = `${project.title} · ${site.name}`
    window.scrollTo(0, 0)
  }, [project])

  if (!project) {
    return (
      <div className="missing">
        <p>This project isn’t on the reel.</p>
        <Link to="/" className="process">
          Reel <span className="arrow">→</span>
        </Link>
      </div>
    )
  }

  if (!project.flow?.length) {
    return <Navigate to="/" replace state={{ slug: project.slug }} />
  }

  return (
    <div className="project-page">
      <Header mode="project" backSlug={project.slug} />
      <article className="project">
        <header className="project-head">
          <h1>{project.title}</h1>
          <p className="meta">
            {project.kind}
            <span aria-hidden="true"> · </span>
            {project.client}
            <span aria-hidden="true"> · </span>
            {project.year}
          </p>
          <p className="lede">{project.summary}</p>
        </header>

        <div className="hero">
          <Film project={project} playing />
        </div>

        <ol className="flow">
          {project.flow.map((step, i) => (
            <li key={step.label}>
              <span className="step-no">{pad(i + 1)}</span>
              <div className="step">
                <h2>{step.label}</h2>
                {step.text ? <p>{step.text}</p> : null}
                <StepMedia step={step} project={project} />
              </div>
            </li>
          ))}
        </ol>

        <Link to="/" state={{ slug: project.slug }} className="end-link">
          Back to reel
        </Link>
      </article>
    </div>
  )
}
