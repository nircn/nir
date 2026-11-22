import { useEffect, useRef, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { exampleProjects as pieces, site } from "../content/projects"
import "./example.css"

const COUNT = pieces.length
const DRIFT_SECONDS = 12
const STEP_MS = 700
const HOLD_MS = 3600
const SCROLL_DECAY = 1.15

function pad(n) {
  return String(n).padStart(2, "0")
}

function wrap(value) {
  return ((value % COUNT) + COUNT) % COUNT
}

function offsetOf(index, progress) {
  const raw = wrap(index - progress)
  return raw > COUNT / 2 ? raw - COUNT : raw
}

function easeOut(amount) {
  return 1 - (1 - amount) ** 3
}

function startIndex(state) {
  const index = pieces.findIndex((item) => item.slug === state?.slug)
  return index >= 0 ? index : 0
}

function pose(offset, time, index, reduce) {
  const depth = Math.min(Math.abs(offset), 1)
  const away = Math.abs(offset)
  const bob = reduce ? 0 : Math.sin(time * 0.28 + index * 0.9) * 7
  const fade = Math.min(1, Math.max(0, (2.85 - away) / 0.5))
  return {
    transform: `translateX(${offset * 124}%) translateY(${bob}px) translateZ(${48 - depth * 168}px) rotateY(${offset * -18}deg)`,
    zIndex: Math.round(50 - away * 10),
    opacity: fade,
    visibility: fade === 0 ? "hidden" : "visible",
    face: { filter: `grayscale(${Math.min(1, away / 0.7)}) brightness(${1 - depth * 0.22})` },
  }
}

export default function Example3d() {
  const roomRef = useRef(null)
  const animRef = useRef(null)
  const pausedRef = useRef(0)
  const velocityRef = useRef(0)
  const progressRef = useRef(null)
  const reduceRef = useRef(false)
  const stepRef = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()
  const [reduce, setReduce] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )
  const [frame, setFrame] = useState(() => ({
    progress: startIndex(location.state),
    time: 0,
  }))

  if (progressRef.current === null) progressRef.current = frame.progress
  reduceRef.current = reduce

  const active = wrap(Math.round(frame.progress))
  const piece = pieces[active]

  function settle(target) {
    velocityRef.current = 0
    if (reduceRef.current) {
      progressRef.current = wrap(target)
      animRef.current = null
      setFrame((current) => ({ ...current, progress: progressRef.current }))
      return
    }
    animRef.current = {
      from: progressRef.current,
      to: target,
      start: performance.now(),
      dur: STEP_MS,
    }
  }

  function step(direction) {
    if (animRef.current) return
    const current = progressRef.current
    const nearest = Math.round(current)
    let target = nearest + direction
    if (direction > 0 && target <= current) target += 1
    if (direction < 0 && target >= current) target -= 1
    settle(target)
  }

  stepRef.current = step

  function focus(index) {
    settle(progressRef.current + offsetOf(index, progressRef.current))
  }

  function selectFromHover(index) {
    if (animRef.current || Math.abs(velocityRef.current) > 0.35) return
    const offset = offsetOf(index, progressRef.current)
    if (Math.abs(offset) < 0.45 || Math.abs(offset) > 2.4) return
    focus(index)
  }

  useEffect(() => {
    const index = startIndex(location.state)
    if (!location.state?.slug) return
    progressRef.current = index
    animRef.current = null
    velocityRef.current = 0
    pausedRef.current = performance.now() + HOLD_MS
    setFrame((current) => ({ ...current, progress: index }))
  }, [location.state])

  useEffect(() => {
    document.title = `${site.name} · ${site.discipline}`
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onChange = () => setReduce(media.matches)
    media.addEventListener("change", onChange)

    function onKey(event) {
      if (event.key === "ArrowRight" || event.key === "ArrowDown") stepRef.current(1)
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") stepRef.current(-1)
    }
    window.addEventListener("keydown", onKey)

    let raf = 0
    let last = performance.now()

    function tick(now) {
      raf = requestAnimationFrame(tick)
      if (media.matches) return
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const anim = animRef.current
      if (anim) {
        const amount = Math.min(1, (now - anim.start) / anim.dur)
        if (amount >= 1) {
          progressRef.current = wrap(anim.to)
          if (animRef.current === anim) animRef.current = null
          pausedRef.current = now + HOLD_MS
        } else {
          progressRef.current = anim.from + (anim.to - anim.from) * easeOut(amount)
        }
      } else {
        let velocity = velocityRef.current
        if (Math.abs(velocity) > 0.03) {
          velocity *= Math.exp(-SCROLL_DECAY * dt)
          if (Math.abs(velocity) < 0.03) velocity = 0
          velocityRef.current = velocity
          progressRef.current = wrap(progressRef.current + velocity * dt)
        } else if (now >= pausedRef.current) {
          velocityRef.current = 0
          progressRef.current = wrap(progressRef.current + dt / DRIFT_SECONDS)
        }
      }
      setFrame({ progress: progressRef.current, time: now / 1000 })
    }

    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      media.removeEventListener("change", onChange)
      window.removeEventListener("keydown", onKey)
    }
  }, [])

  useEffect(() => {
    const room = roomRef.current
    if (!room) return

    function onWheel(event) {
      event.preventDefault()
      if (event.ctrlKey) return
      let dy = event.deltaY
      let dx = event.deltaX
      if (event.deltaMode === 1) {
        dy *= 40
        dx *= 40
      } else if (event.deltaMode === 2) {
        dy *= window.innerHeight
        dx *= window.innerHeight
      }
      const delta = Math.abs(dx) > Math.abs(dy) ? dx : dy
      if (delta === 0) return
      animRef.current = null
      if (reduceRef.current) {
        progressRef.current = wrap(progressRef.current + delta * 0.004)
        setFrame((current) => ({ ...current, progress: progressRef.current }))
        return
      }
      const push = Math.max(-2.4, Math.min(2.4, delta * 0.02))
      velocityRef.current = Math.max(-4.5, Math.min(4.5, velocityRef.current + push))
      pausedRef.current = performance.now() + 1800
    }

    room.addEventListener("wheel", onWheel, { passive: false })
    return () => room.removeEventListener("wheel", onWheel)
  }, [])

  return (
    <div className={reduce ? "room" : "room is-loop"} ref={roomRef}>
      <header className="room-bar">
        <Link to="/" className="brand">
          <span className="brand-name">{site.name}</span>
          <span className="brand-role">{site.discipline}</span>
        </Link>
        <span className="count">
          {pad(active + 1)} / {pad(COUNT)}
        </span>
      </header>

      <div className="room-stage">
        <div
          className="room-world"
          style={{ transform: "rotateX(10deg)" }}
        >
          <div className="room-floor" />
          {pieces.map((item, index) => {
            const offset = offsetOf(index, frame.progress)
            const place = pose(offset, frame.time, index, reduce)
            const front = Math.abs(offset) < 0.45
            return (
              <button
                key={item.slug}
                type="button"
                className={front ? "slab is-front" : "slab"}
                style={{
                  transform: place.transform,
                  zIndex: place.zIndex,
                  opacity: place.opacity,
                  visibility: place.visibility,
                  pointerEvents: place.visibility === "hidden" || place.opacity < 0.35 ? "none" : "auto",
                }}
                onMouseEnter={() => selectFromHover(index)}
                onClick={() => {
                  if (front) navigate(`/example/${item.slug}`)
                  else focus(index)
                }}
                aria-current={index === active ? "true" : undefined}
                aria-hidden={place.visibility === "hidden" ? true : undefined}
                aria-label={item.title}
              >
                <span className="slab-face" style={place.face}>
                  <img src={item.image} alt="" />
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <footer className="room-caption">
        <div>
          <h1>{piece.title}</h1>
          <p className="meta">
            {piece.kind}
            <span aria-hidden="true"> · </span>
            {piece.year}
          </p>
        </div>
        <div className="room-actions">
          <Link to={`/example/${piece.slug}`} className="process">
            Enter <span className="arrow">→</span>
          </Link>
          <p className="room-hint">Scroll</p>
        </div>
      </footer>
    </div>
  )
}
