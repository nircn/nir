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
      <Link to="/" state={{ slug: project.slug }} className="sheet-close" aria-label="Close">
        <span aria-hidden="true">×</span>
      </Link>
      <header className="header">
        <Link to="/" state={{ slug: project.slug }} className="brand">
          <span className="brand-name">{site.name}</span>
          <span className="brand-role">{site.discipline}</span>
        </Link>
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

        <div className={project.wide ? "hero hero-film" : "hero"}>
          {project.video ? (
            <video src={project.video} controls playsInline loop={Boolean(project.loop)} muted autoPlay />
          ) : (
            <img src={project.image} alt="" />
          )}
        </div>

        <ol className="flow">
          {project.contains.map((item, index) => (
            <li key={item.label}>
              <span className="step-no">{pad(index + 1)}</span>
              <div className="step">
                <h2>{item.label}</h2>
                <p>{item.text}</p>
                {item.video ? (
                  <div className={item.portrait ? "flow-film is-portrait" : "flow-film"}>
                    <video src={item.video} controls playsInline preload="metadata" />
                  </div>
                ) : item.image ? (
                  <figure className={item.portrait ? "flow-still is-portrait" : "flow-still"}>
                    <img src={item.image} alt="" />
                  </figure>
                ) : null}
              </div>
            </li>
          ))}
        </ol>

      </article>
    </div>
  )
}
