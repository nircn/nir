import { useEffect } from "react"
import { Link, Navigate, useParams } from "react-router-dom"
import { getExampleProject, pad, site } from "../content/projects"

export default function ExampleProject() {
  const { slug } = useParams()
  const project = getExampleProject(slug)

  useEffect(() => {
    if (!project) return
    document.title = `${project.title} · ${site.name}`
    window.scrollTo(0, 0)
  }, [project])

  if (!project) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="project-page">
      <header className="header">
        <Link to="/" state={{ slug: project.slug }} className="brand">
          <span className="brand-name">{site.name}</span>
          <span className="brand-role">{site.discipline}</span>
        </Link>
        <div className="header-right">
          <Link to="/" state={{ slug: project.slug }} className="text-btn">
            Frames
          </Link>
        </div>
      </header>

      <article className="project">
        <header className="project-head">
          <h1>{project.title}</h1>
          <p className="meta">
            {project.kind}
            <span aria-hidden="true"> · </span>
            {project.year}
          </p>
          <p className="lede">{project.summary}</p>
          <dl className="facts">
            {project.info.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="hero">
          <img src={project.image} alt="" />
        </div>

        <ol className="flow">
          {project.contains.map((item, index) => (
            <li key={item.label}>
              <span className="step-no">{pad(index + 1)}</span>
              <div className="step">
                <h2>{item.label}</h2>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <Link to="/" state={{ slug: project.slug }} className="end-link">
          Back to frames
        </Link>
      </article>
    </div>
  )
}
