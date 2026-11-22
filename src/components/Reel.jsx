import { useCallback, useEffect, useRef, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { projects } from "../content/projects"
import Header from "./Header"
import Film from "./Film"
import IndexOverlay from "./IndexOverlay"

export default function Reel() {
  const location = useLocation()
  const scrollerRef = useRef(null)
  const [activeSlug, setActiveSlug] = useState(() => location.state?.slug || projects[0]?.slug || "")
  const [indexOpen, setIndexOpen] = useState(false)

  const activeIndex = Math.max(
    0,
    projects.findIndex((project) => project.slug === activeSlug)
  )

  const jump = useCallback((slug) => {
    const el = scrollerRef.current?.querySelector(`[data-slug="${slug}"]`)
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    el?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" })
    setActiveSlug(slug)
    setIndexOpen(false)
  }, [])

  useEffect(() => {
    const slug = location.state?.slug
    if (!slug) return
    jump(slug)
  }, [location.state, jump])

  useEffect(() => {
    const root = scrollerRef.current
    if (!root) return
    const nodes = [...root.querySelectorAll(".frame")]
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (!visible) return
        setActiveSlug(visible.target.dataset.slug)
      },
      { root, threshold: [0.6, 0.75] }
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    function onKey(event) {
      if (event.key === "Escape") {
        setIndexOpen(false)
        return
      }
      if (indexOpen) return
      if (event.key === "ArrowDown" || event.key === "PageDown") {
        event.preventDefault()
        const next = projects[activeIndex + 1]
        if (next) jump(next.slug)
      }
      if (event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault()
        const next = projects[activeIndex - 1]
        if (next) jump(next.slug)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [activeIndex, indexOpen, jump])

  return (
    <div className="shell">
      <Header
        mode="reel"
        index={activeIndex}
        total={projects.length}
        indexOpen={indexOpen}
        onIndex={() => setIndexOpen((open) => !open)}
        onHome={(event) => {
          if (location.pathname === "/" && projects[0]) {
            event.preventDefault()
            jump(projects[0].slug)
          }
        }}
      />

      <div className="reel" ref={scrollerRef} inert={indexOpen ? true : undefined}>
        {projects.length === 0 ? <section className="frame frame-blank" aria-label="Empty reel" /> : null}
        {projects.map((project) => {
          const hasFlow = Boolean(project.flow?.length)
          const playing = !indexOpen && activeSlug === project.slug
          return (
            <section className="frame" key={project.slug} data-slug={project.slug} aria-label={project.title}>
              <Film project={project} playing={playing} />
              <div className="caption">
                <div className="caption-copy">
                  <h2 className="frame-title">
                    {hasFlow ? <Link to={`/work/${project.slug}`}>{project.title}</Link> : project.title}
                  </h2>
                  <p className="meta">
                    {project.kind}
                    <span aria-hidden="true"> · </span>
                    {project.client}
                    <span aria-hidden="true"> · </span>
                    {project.year}
                  </p>
                </div>
                {hasFlow ? (
                  <Link to={`/work/${project.slug}`} className="process">
                    Process <span className="arrow">→</span>
                  </Link>
                ) : null}
              </div>
            </section>
          )
        })}
      </div>

      {indexOpen ? <IndexOverlay projects={projects} activeSlug={activeSlug} onJump={jump} /> : null}
    </div>
  )
}
