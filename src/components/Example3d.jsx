import { useEffect, useRef, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { contact, exampleProjects as pieces, site } from "../content/projects"
import "./example.css"

const COUNT = pieces.length
const WHEEL_GAIN = 0.0036
const COAST_DECAY = 10
const CYCLE_SECONDS = 18
const READ_MS = 2400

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
    transform: `translateX(${offset * 114}%) translateY(${bob}px) translateZ(${48 - depth * 168}px) rotateY(${offset * -18}deg)`,
    zIndex: Math.round(50 - away * 10),
    opacity: fade,
    visibility: fade === 0 ? "hidden" : "visible",
    face: { filter: `grayscale(${Math.min(1, away / 0.7)}) brightness(${1 - depth * 0.22})` },
  }
}

export default function Example3d() {
  const roomRef = useRef(null)
  const hitsRef = useRef(null)
  const motionRef = useRef(null)
  const scrollingRef = useRef(false)
  const progressRef = useRef(null)
  const reduceRef = useRef(false)
  const stepRef = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()
  const [reduce, setReduce] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )
  const [hot, setHot] = useState(null)
  const [scrolling, setScrolling] = useState(false)
  const [frame, setFrame] = useState(() => ({
    progress: startIndex(location.state),
    time: 0,
  }))

  if (progressRef.current === null) progressRef.current = frame.progress
  if (motionRef.current === null) {
    motionRef.current = { value: frame.progress, velocity: 0, wheeledAt: 0, pauseUntil: 0 }
  }
  reduceRef.current = reduce

  const active = wrap(Math.round(frame.progress))

  function step(direction) {
    const motion = motionRef.current
    motion.value += direction
    motion.velocity = 0
    motion.pauseUntil = performance.now() + READ_MS
    progressRef.current = motion.value
    setFrame((current) => ({ ...current, progress: motion.value }))
  }

  stepRef.current = step

  useEffect(() => {
    const index = startIndex(location.state)
    if (!location.state?.slug) return
    progressRef.current = index
    motionRef.current.value = index
    motionRef.current.velocity = 0
    motionRef.current.pauseUntil = performance.now() + READ_MS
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
      const motion = motionRef.current
      const coasting = now - motion.wheeledAt > 50 && Math.abs(motion.velocity) > 0.02
      if (coasting) {
        motion.value += motion.velocity * dt
        motion.velocity *= Math.exp(-COAST_DECAY * dt)
        if (Math.abs(motion.velocity) < 0.02) {
          motion.velocity = 0
          if (scrollingRef.current) {
            scrollingRef.current = false
            setScrolling(false)
          }
        }
      } else if (!scrollingRef.current && now >= motion.pauseUntil) {
        motion.value += dt / CYCLE_SECONDS
      }
      if (Math.abs(motion.value) > COUNT * 8) {
        motion.value -= Math.round(motion.value / COUNT) * COUNT
      }
      progressRef.current = motion.value
      setFrame({ progress: motion.value, time: now / 1000 })
      placeHits()
    }

    function placeHits() {
      const room = roomRef.current
      const hits = hitsRef.current
      if (!room || !hits) return
      const stage = room.getBoundingClientRect()
      const locked = scrollingRef.current
      hits.querySelectorAll(".slab-hit").forEach((hit) => {
        const slab = room.querySelector(`.slab[data-slug="${hit.dataset.slug}"]`)
        const face = slab?.querySelector(".slab-face")
        if (!slab || !face) return
        const rect = face.getBoundingClientRect()
        const opacity = parseFloat(slab.style.opacity || "1")
        const hidden = slab.style.visibility === "hidden" || opacity < 0.35 || rect.width < 8
        const visibleLeft = Math.max(rect.left, stage.left)
        const visibleRight = Math.min(rect.right, stage.right)
        const roomTop = rect.top - stage.top
        const lift = Math.min(140, Math.max(0, roomTop - 64))
        hit.style.left = `${visibleLeft - stage.left}px`
        hit.style.top = `${roomTop - lift}px`
        hit.style.width = `${Math.max(0, visibleRight - visibleLeft)}px`
        const tilt = (slab.style.transform.match(/rotateY\(([^)]+)\)/) || [])[1] || "0deg"
        hit.style.height = `${rect.height + lift}px`
        hit.style.setProperty("--face-h", `${rect.height}px`)
        hit.style.setProperty("--tilt", tilt)
        hit.style.zIndex = slab.classList.contains("is-hot") ? "90" : slab.style.zIndex || "1"
        hit.style.visibility = hidden ? "hidden" : "visible"
        hit.style.pointerEvents = locked || hidden ? "none" : "auto"
      })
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
      const motion = motionRef.current
      motion.value += delta * WHEEL_GAIN
      const impulse = Math.max(-3.2, Math.min(3.2, delta * WHEEL_GAIN * 8))
      motion.velocity = impulse
      motion.wheeledAt = performance.now()
      motion.pauseUntil = motion.wheeledAt + READ_MS
      progressRef.current = motion.value
      if (reduceRef.current) {
        motion.velocity = 0
        setFrame((current) => ({ ...current, progress: motion.value }))
        return
      }
      if (!scrollingRef.current) {
        scrollingRef.current = true
        setScrolling(true)
        setHot(null)
      }
    }

    room.addEventListener("wheel", onWheel, { passive: false })
    return () => room.removeEventListener("wheel", onWheel)
  }, [])

  return (
    <div className={reduce ? "room" : scrolling ? "room is-loop is-scrolling" : "room is-loop"} ref={roomRef}>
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
          {pieces.map((item, index) => {
            const offset = offsetOf(index, frame.progress)
            const place = pose(offset, frame.time, index, reduce)
            const front = Math.abs(offset) < 0.45
            const hovered = hot === item.slug
            return (
              <div
                key={item.slug}
                data-slug={item.slug}
                className={hovered ? "slab is-front is-hot" : front ? "slab is-front" : "slab"}
                style={{
                  transform: place.transform,
                  zIndex: place.zIndex + (hovered ? 40 : 0),
                  opacity: place.opacity,
                  visibility: place.visibility,
                }}
                aria-hidden="true"
              >
                <span
                  className="slab-face"
                  style={hovered ? { filter: "grayscale(0) brightness(1.05)" } : place.face}
                >
                  <img src={item.image} alt="" />
                </span>
              </div>
            )
          })}
        </div>
      </div>

      <div className="room-hits" ref={hitsRef}>
        {pieces.map((item) => (
          <button
            key={item.slug}
            type="button"
            className={hot === item.slug ? "slab-hit is-hot" : "slab-hit"}
            data-slug={item.slug}
            aria-label={item.title}
            onMouseEnter={() => setHot(item.slug)}
            onMouseLeave={() => setHot((current) => (current === item.slug ? null : current))}
            onClick={() => navigate(`/example/${item.slug}`)}
          >
            <span className="slab-label">
              <strong>{item.title}</strong>
              <span>
                {item.kind}
                <span aria-hidden="true"> · </span>
                {item.year}
              </span>
            </span>
          </button>
        ))}
      </div>

      <p className="room-hint">
        <span className="room-hint-arrow" aria-hidden="true">
          ←
        </span>
        Scroll
        <span className="room-hint-arrow" aria-hidden="true">
          →
        </span>
      </p>

      <footer className="room-caption">
        <nav className="room-contact" aria-label="Contact">
          <p className="room-contact-title">Contact</p>
          {contact.map((item) =>
            item.href ? (
              <a
                key={item.label}
                href={item.href}
                {...(item.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                {item.label}
              </a>
            ) : (
              <span key={item.label}>{item.label}</span>
            ),
          )}
        </nav>
      </footer>

      <div className="room-vignette" aria-hidden="true" />
    </div>
  )
}
