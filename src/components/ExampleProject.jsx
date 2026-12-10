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

function ProjectSheet({ project, pageRef, locked, inert, onEnlarge, onClose }) {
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
    <div className="project-sheet" inert={inert || undefined}>
      <Link to="/" state={{ slug: project.slug }} className="sheet-close" aria-label="Close" onClick={onClose}>
        <span aria-hidden="true">×</span>
      </Link>
      <div ref={pageRef} className={locked ? "project-page is-locked" : "project-page"}>
      <article className="project">
        <header className="project-head">
          <h1>{project.title}</h1>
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
              (column, columnIndex) => (
                <div className={columnIndex === 0 ? "flow-stage-col is-left" : "flow-stage-col is-right"} key={frameSrc(column[0])}>
                  {column.map((piece) => (
                    <FrameTile
                      key={frameSrc(piece)}
                      piece={piece}
                      onOpen={() =>
                        onEnlarge({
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
                        onOpen={() => onEnlarge({ frames, index: frames.findIndex((frame) => frameSrc(frame) === frameSrc(piece)) })}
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
            {notes.map((item, noteIndex) => (
              <li key={item.label}>
                <span className="step-no">{pad(noteIndex + 1)}</span>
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
  )
}

function isPhone() {
  return window.matchMedia("(max-width: 760px)").matches
}

function readThumb() {
  const frame = isPhone()
    ? document.querySelector(".phone-frame.is-on")
    : document.querySelector(".acc-card.is-flat .acc-frame")
  if (!(frame instanceof HTMLElement)) return null
  const rect = frame.getBoundingClientRect()
  if (rect.width < 20 || rect.height < 20) return null
  return {
    top: rect.top,
    left: rect.left,
    width: rect.width,
    height: rect.height,
    radius: getComputedStyle(frame).borderRadius || "10px",
  }
}

export default function ExampleProject() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const project = getExampleProject(slug)
  const pageRef = useRef(null)
  const cycleLock = useRef(false)
  const targetRef = useRef(null)
  const commitRef = useRef(() => {})
  const thumbRef = useRef(undefined)
  if (thumbRef.current === undefined) thumbRef.current = readThumb()
  const [cycleDir, setCycleDir] = useState(0)
  const [cycleRun, setCycleRun] = useState(false)
  const [motionPhase, setMotionPhase] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "in" : "from",
  )
  const [enlarged, setEnlarged] = useState(null)
  const closedRef = useRef(false)
  const index = exampleProjects.findIndex((item) => item.slug === slug)
  const count = exampleProjects.length
  const at = (offset) => exampleProjects[(index + offset + count) % count]

  function closeProject(event) {
    event.preventDefault()
    if (motionPhase === "out" || closedRef.current) return
    if (motionPhase === "from" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      closedRef.current = true
      navigate("/", { state: { slug: project.slug } })
      return
    }
    const next = readThumb()
    if (next) thumbRef.current = next
    setMotionPhase("out")
  }

  function cycle(dir) {
    if (cycleLock.current || enlarged || index < 0 || motionPhase === "out") return
    const target = at(dir > 0 ? 1 : -1)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      navigate(`/example/${target.slug}`)
      return
    }
    cycleLock.current = true
    targetRef.current = target
    setCycleDir(dir)
  }

  commitRef.current = () => {
    if (!cycleLock.current || !targetRef.current) return
    const target = targetRef.current
    targetRef.current = null
    cycleLock.current = false
    setCycleDir(0)
    setCycleRun(false)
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
    if (!cycleDir || cycleRun) return
    let second = 0
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => setCycleRun(true))
    })
    return () => {
      cancelAnimationFrame(first)
      if (second) cancelAnimationFrame(second)
    }
  }, [cycleDir, cycleRun])

  useEffect(() => {
    if (!cycleRun) return
    const timer = window.setTimeout(() => commitRef.current(), 1100)
    return () => window.clearTimeout(timer)
  }, [cycleRun])

  useLayoutEffect(() => {
    const timer = window.setTimeout(() => {
      setMotionPhase((phase) => (phase === "from" ? "in" : phase))
    }, 32)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (motionPhase !== "out") return
    const timer = window.setTimeout(() => {
      if (closedRef.current) return
      closedRef.current = true
      navigate("/", { state: { slug: project.slug } })
    }, isPhone() ? 520 : 1100)
    return () => window.clearTimeout(timer)
  }, [motionPhase, navigate, project])

  useLayoutEffect(() => {
    if (!project) return
    document.title = `${project.title} · ${site.name}`
    if (pageRef.current) pageRef.current.scrollTop = 0
    setEnlarged(null)
  }, [project])

  if (!project) {
    return <Navigate to="/" replace />
  }

  const slots =
    cycleDir > 0
      ? [
          { project: at(-1), from: -1, to: -2 },
          { project: at(0), from: 0, to: -1 },
          { project: at(1), from: 1, to: 0 },
          { project: at(2), from: 2, to: 1 },
        ]
      : cycleDir < 0
        ? [
            { project: at(-2), from: -2, to: -1 },
            { project: at(-1), from: -1, to: 0 },
            { project: at(0), from: 0, to: 1 },
            { project: at(1), from: 1, to: 2 },
          ]
        : [
            { project: at(-1), from: -1, to: -1 },
            { project: at(0), from: 0, to: 0 },
            { project: at(1), from: 1, to: 1 },
          ]

  return (
    <div className={motionPhase === "out" ? "project-layer is-out" : motionPhase === "in" ? "project-layer is-in" : "project-layer is-from"}>
      <div className="project-shield" />
      {!enlarged && (
        <>
          <CycleArrow dir={-1} label={`Previous project: ${at(-1).title}`} onClick={() => cycle(-1)} />
          <CycleArrow dir={1} label={`Next project: ${at(1).title}`} onClick={() => cycle(1)} />
        </>
      )}
      <div
        className={["project-stage", motionPhase === "in" ? "is-in" : "", motionPhase === "out" ? "is-out" : "", cycleDir ? "is-cycling" : ""]
          .filter(Boolean)
          .join(" ")}
      >
        {slots.map((slot) => {
          const step = cycleRun ? slot.to : slot.from
          const closing = cycleRun && slot.from === 0 && slot.to !== 0
          const arriving = cycleRun && slot.to === 0 && slot.from !== 0
          const open = step === 0 && !closing
          const show = slot.from === 0 || slot.to === 0
          const side = !cycleDir && slot.from !== 0
          const className = [
            "project-slot",
            open ? "is-open" : "",
            closing ? "is-closing" : "",
            arriving ? "is-arriving" : "",
            side ? "is-side" : "",
          ]
            .filter(Boolean)
            .join(" ")
          const thumb = thumbRef.current
          const morph = Boolean(thumb) && open && (isPhone() ? motionPhase === "from" : motionPhase !== "in")
          return (
            <div
              key={slot.project.slug}
              className={className}
              style={{
                "--step": step,
                "--scale": step === 0 ? 1 : 0.933,
                ...(morph
                  ? {
                      top: thumb.top + "px",
                      left: thumb.left + "px",
                      width: thumb.width + "px",
                      height: thumb.height + "px",
                      borderRadius: thumb.radius,
                    }
                  : null),
              }}
              role={side ? "button" : undefined}
              tabIndex={side ? 0 : undefined}
              aria-label={side ? `${slot.from > 0 ? "Next" : "Previous"} project: ${slot.project.title}` : undefined}
              aria-hidden={!open && !side ? true : undefined}
              onClick={side ? () => cycle(slot.from > 0 ? 1 : -1) : undefined}
              onKeyDown={
                side
                  ? (event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault()
                        cycle(slot.from > 0 ? 1 : -1)
                      }
                    }
                  : undefined
              }
              onTransitionEnd={(event) => {
                if (event.target !== event.currentTarget) return
                if (arriving && event.propertyName === "--step") {
                  commitRef.current()
                  return
                }
                if (motionPhase !== "out" || !open) return
                const closingByFade = isPhone()
                if (closingByFade ? event.propertyName !== "opacity" : event.propertyName !== "width" && event.propertyName !== "top") return
                if (closedRef.current) return
                closedRef.current = true
                navigate("/", { state: { slug: project.slug } })
              }}
            >
              {show ? (
                <ProjectSheet
                  project={slot.project}
                  pageRef={slot.project.slug === project.slug ? pageRef : undefined}
                  locked={Boolean(enlarged) && slot.project.slug === project.slug}
                  inert={!open}
                  onEnlarge={setEnlarged}
                  onClose={closeProject}
                />
              ) : null}
            </div>
          )
        })}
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
