import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { Link, Navigate, useNavigate, useParams } from "react-router-dom"
import { exampleProjects, getExampleProject, pad, site } from "../content/projects"

function frameSrc(piece) {
  return piece?.image || piece?.video
}

function packBlocks(pieces) {
  const blocks = []
  let index = 0
  const pattern = ["single", "grid", "grid", "single"]
  let step = 0
  while (index < pieces.length) {
    const kind = pattern[step % pattern.length]
    if (kind === "grid" && pieces.length - index < 4) {
      while (index < pieces.length) {
        blocks.push({ images: [pieces[index]] })
        index += 1
      }
      break
    }
    if (kind === "grid") {
      blocks.push({ type: "grid", images: pieces.slice(index, index + 4) })
      index += 4
    } else {
      blocks.push({ images: [pieces[index]] })
      index += 1
    }
    step += 1
  }
  return blocks
}

function useScrollFade(ref) {
  useEffect(() => {
    const tile = ref.current
    if (!tile) return
    const reveal = () => {
      tile.style.opacity = "1"
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      reveal()
      return
    }
    const scroller = tile.closest(".project-page")
    let frame = 0
    const update = () => {
      frame = 0
      const rect = tile.getBoundingClientRect()
      const view = window.innerHeight || 1
      const start = view * 0.96
      const end = view * 0.62
      const opacity = Math.min(1, Math.max(0, (start - rect.top) / (start - end)))
      tile.style.opacity = opacity.toFixed(3)
    }
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(update)
    }
    scroller?.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    update()
    return () => {
      scroller?.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [ref])
}

function FrameTile({ piece, onOpen }) {
  const videoRef = useRef(null)
  const tileRef = useRef(null)
  useScrollFade(tileRef)
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const play = () => {
      video.play().catch(() => {})
    }
    const cut = () => {
      if (video.currentTime < 1) return
      video.currentTime = 0
      if (video.paused) video.play().catch(() => {})
    }
    if (!piece.full) video.addEventListener("timeupdate", cut)
    video.addEventListener("loadeddata", play)
    play()
    return () => {
      video.removeEventListener("timeupdate", cut)
      video.removeEventListener("loadeddata", play)
      video.pause()
    }
  }, [piece.video, piece.full])

  if (piece.video) {
    return (
      <div className="flow-film is-reveal" ref={tileRef}>
        <button type="button" className="frame-open" aria-label="Enlarge" onClick={onOpen}>
          <video ref={videoRef} src={piece.video} muted playsInline preload="auto" loop={Boolean(piece.full)} />
          <span className="frame-plus" aria-hidden="true" />
        </button>
      </div>
    )
  }
  return (
    <div className="flow-film is-reveal" ref={tileRef}>
      <button type="button" className="frame-open" aria-label="Enlarge" onClick={onOpen}>
        <img src={piece.image} alt="" />
        <span className="frame-plus" aria-hidden="true" />
      </button>
    </div>
  )
}

function CycleArrow({ dir, label, onClick }) {
  return (
    <button type="button" className={dir < 0 ? "project-arrow is-prev" : "project-arrow is-next"} aria-label={label} onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={dir < 0 ? "M14.5 5.5 8 12l6.5 6.5" : "M9.5 5.5 16 12l-6.5 6.5"} fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </button>
  )
}

export default function ExampleProject() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const project = getExampleProject(slug)
  const pageRef = useRef(null)
  const dirRef = useRef(0)
  const [motion, setMotion] = useState("")
  const [enlarged, setEnlarged] = useState(null)
  const index = exampleProjects.findIndex((item) => item.slug === slug)
  const prevProject = exampleProjects[(index - 1 + exampleProjects.length) % exampleProjects.length]
  const nextProject = exampleProjects[(index + 1) % exampleProjects.length]

  function cycle(dir) {
    if (enlarged || index < 0) return
    const target = dir > 0 ? nextProject : prevProject
    dirRef.current = dir
    navigate(`/example/${target.slug}`)
  }

  useEffect(() => {
    if (!enlarged) return
    const onKey = (event) => {
      if (event.key === "Escape") setEnlarged(null)
      if (event.key === "ArrowRight") {
        setEnlarged((current) =>
          current ? { ...current, index: (current.index + 1) % current.frames.length } : current,
        )
      }
      if (event.key === "ArrowLeft") {
        setEnlarged((current) =>
          current
            ? { ...current, index: (current.index - 1 + current.frames.length) % current.frames.length }
            : current,
        )
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [enlarged])

  useEffect(() => {
    if (enlarged) return
    const onKey = (event) => {
      const target = event.target
      if (target instanceof Element && target.closest("video, input, textarea")) return
      if (event.key === "ArrowRight") cycle(1)
      if (event.key === "ArrowLeft") cycle(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  })

  useLayoutEffect(() => {
    if (!project) return
    document.title = `${project.title} · ${site.name}`
    if (pageRef.current) pageRef.current.scrollTop = 0
    setEnlarged(null)
    if (!dirRef.current) return
    setMotion(dirRef.current > 0 ? "is-next" : "is-prev")
    dirRef.current = 0
  }, [project])

  if (!project) {
    return <Navigate to="/" replace />
  }

  const galleries = []
  const loose = []
  const notes = []
  for (const item of project.contains) {
    if (item.blocks) galleries.push(item)
    else if (item.media) galleries.push({ title: item.title, gallery: true, blocks: packBlocks(item.media) })
    else if (item.image || item.video) loose.push(item)
    else notes.push(item)
  }
  if (loose.length) galleries.push({ gallery: true, blocks: packBlocks(loose) })

  return (
    <div className="project-layer">
      <div className="project-shield" />
      {!enlarged && (
        <>
          <CycleArrow dir={-1} label={`Previous project: ${prevProject.title}`} onClick={() => cycle(-1)} />
          <CycleArrow dir={1} label={`Next project: ${nextProject.title}`} onClick={() => cycle(1)} />
        </>
      )}
      <div className="project-window">
      <div ref={pageRef} className={enlarged ? "project-page is-locked" : "project-page"}>
      <article
        className={motion ? `project ${motion}` : "project"}
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget) setMotion("")
        }}
      >
        <header className="project-head">
          <div className="project-title-row">
            <h1>{project.title}</h1>
            <Link to="/" state={{ slug: project.slug }} className="sheet-close" aria-label="Close">
              <span aria-hidden="true">×</span>
            </Link>
          </div>
          <p className="project-year">{project.year}</p>
          <p className="project-kind">{project.kind}</p>
        </header>

        {project.frames?.length ? (
          <div className={project.portrait ? "flow-stage is-portrait" : "flow-stage"}>
            <div className="flow-stage-film">
              <div className={project.wide ? "hero hero-film" : project.portrait ? "hero hero-portrait" : "hero"}>
                {project.video ? (
                  <video src={project.video} controls playsInline loop={Boolean(project.loop)} muted autoPlay />
                ) : (
                  <img src={project.image} alt="" />
                )}
              </div>
            </div>
            {[project.frames.slice(0, Math.ceil(project.frames.length / 2)), project.frames.slice(Math.ceil(project.frames.length / 2))].map(
              (column, index) => (
                <div className={index === 0 ? "flow-stage-col is-left" : "flow-stage-col is-right"} key={frameSrc(column[0])}>
                  {column.map((piece) => (
                    <FrameTile
                      key={frameSrc(piece)}
                      piece={piece}
                      onOpen={() =>
                        setEnlarged({
                          frames: project.frames,
                          index: project.frames.findIndex((frame) => frameSrc(frame) === frameSrc(piece)),
                        })
                      }
                    />
                  ))}
                </div>
              ),
            )}
          </div>
        ) : (
          <div className={project.wide ? "hero hero-film" : project.portrait ? "hero hero-portrait" : "hero"}>
            {project.video ? (
              <video src={project.video} controls playsInline loop={Boolean(project.loop)} muted autoPlay />
            ) : (
              <img src={project.image} alt="" />
            )}
          </div>
        )}

        <div className="lede">
          {(Array.isArray(project.summary) ? project.summary : [project.summary]).map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        {project.info?.length > 0 && (
          <dl className="facts">
            {project.info.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {galleries.map((group) => {
          const frames = group.blocks.flatMap((block) => block.images)
          return (
            <section className="shot-box" key={group.title || frameSrc(frames[0])}>
              {group.title ? <h2 className="shot-title">{group.title}</h2> : null}
              <div className="flow-bento">
                {group.blocks.map((block) => (
                  <div
                    className={
                      block.type === "grid"
                        ? block.portrait
                          ? "flow-bento-grid is-portrait"
                          : "flow-bento-grid"
                        : block.wide
                          ? "flow-bento-single is-wide"
                          : "flow-bento-single"
                    }
                    key={frameSrc(block.images[0])}
                  >
                    {block.images.map((piece) => (
                      <FrameTile
                        key={frameSrc(piece)}
                        piece={piece}
                        onOpen={() => setEnlarged({ frames, index: frames.findIndex((frame) => frameSrc(frame) === frameSrc(piece)) })}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </section>
          )
        })}

        {notes.length > 0 && (
        <ol className="flow">
          {notes.map((item, index) => (
            <li key={item.label}>
              <span className="step-no">{pad(index + 1)}</span>
              <div className="step">
                <h2>{item.label}</h2>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
        )}

      </article>
      </div>
      </div>

      {enlarged && (
        <div
          className="enlarge"
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged frame"
          onClick={(event) => {
            if (event.target === event.currentTarget) setEnlarged(null)
          }}
        >
          <button type="button" className="enlarge-close" aria-label="Close" onClick={() => setEnlarged(null)}>
            <span aria-hidden="true">×</span>
          </button>
          {enlarged.frames.length > 1 && (
            <button
              type="button"
              className="enlarge-nav enlarge-prev"
              aria-label="Previous"
              onClick={() =>
                setEnlarged((current) =>
                  current
                    ? { ...current, index: (current.index - 1 + current.frames.length) % current.frames.length }
                    : current,
                )
              }
            >
              <span aria-hidden="true">←</span>
            </button>
          )}
          {enlarged.frames[enlarged.index].video ? (
            <video key={enlarged.frames[enlarged.index].video} src={enlarged.frames[enlarged.index].video} controls autoPlay playsInline />
          ) : (
            <img src={enlarged.frames[enlarged.index].image} alt="" />
          )}
          {enlarged.frames.length > 1 && (
            <button
              type="button"
              className="enlarge-nav enlarge-next"
              aria-label="Next"
              onClick={() =>
                setEnlarged((current) =>
                  current ? { ...current, index: (current.index + 1) % current.frames.length } : current,
                )
              }
            >
              <span aria-hidden="true">→</span>
            </button>
          )}
        </div>
      )}
    </div>
  )
}
