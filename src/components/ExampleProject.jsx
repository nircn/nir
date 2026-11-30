import { useEffect, useRef, useState } from "react"
import { Link, Navigate, useParams } from "react-router-dom"
import { getExampleProject, pad, site } from "../content/projects"
import BrandMark from "./BrandMark"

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

function FrameTile({ piece, onOpen }) {
  const videoRef = useRef(null)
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
      <div className="flow-film">
        <button type="button" className="frame-open" aria-label="Enlarge" onClick={onOpen}>
          <video ref={videoRef} src={piece.video} muted playsInline preload="auto" loop={Boolean(piece.full)} />
          <span className="frame-plus" aria-hidden="true" />
        </button>
      </div>
    )
  }
  return (
    <div className="flow-film">
      <button type="button" className="frame-open" aria-label="Enlarge" onClick={onOpen}>
        <img src={piece.image} alt="" />
        <span className="frame-plus" aria-hidden="true" />
      </button>
    </div>
  )
}

export default function ExampleProject() {
  const { slug } = useParams()
  const project = getExampleProject(slug)
  const [enlarged, setEnlarged] = useState(null)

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
    if (!project) return
    document.title = `${project.title} · ${site.name}`
    window.scrollTo(0, 0)
    setEnlarged(null)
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
    <div className={enlarged ? "project-page is-locked" : "project-page"}>
      <Link to="/" state={{ slug: project.slug }} className="sheet-close" aria-label="Close">
        <span aria-hidden="true">×</span>
      </Link>
      <header className="header">
        <Link to="/" state={{ slug: project.slug }} className="brand" aria-label={`${site.name}, ${site.discipline}`}>
          <BrandMark />
        </Link>
      </header>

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
