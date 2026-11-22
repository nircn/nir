import { useEffect, useRef, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { exampleProjects as pieces } from "../content/projects"
import { site } from "../content/projects"
import "./example.css"

function pad(n) {
  return String(n).padStart(2, "0")
}

export default function Example3d() {
  const roomRef = useRef(null)
  const lockRef = useRef(false)
  const location = useLocation()
  const navigate = useNavigate()
  const [active, setActive] = useState(() => {
    const index = pieces.findIndex((item) => item.slug === location.state?.slug)
    return index >= 0 ? index : 0
  })
  const [tilt, setTilt] = useState({ x: 10, y: 0 })
  const piece = pieces[active]

  function step(direction) {
    setActive((current) => Math.min(pieces.length - 1, Math.max(0, current + direction)))
  }

  useEffect(() => {
    const index = pieces.findIndex((item) => item.slug === location.state?.slug)
    if (index >= 0) setActive(index)
  }, [location.state])

  useEffect(() => {
    document.title = `${site.name} · ${site.discipline}`
    function onKey(event) {
      if (event.key === "ArrowRight" || event.key === "ArrowDown") step(1)
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") step(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  useEffect(() => {
    const room = roomRef.current
    if (!room) return

    function onWheel(event) {
      event.preventDefault()
      const delta = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY
      if (Math.abs(delta) < 12 || lockRef.current) return
      lockRef.current = true
      step(delta > 0 ? 1 : -1)
      window.setTimeout(() => {
        lockRef.current = false
      }, 680)
    }

    room.addEventListener("wheel", onWheel, { passive: false })
    return () => room.removeEventListener("wheel", onWheel)
  }, [])

  function onMove(event) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const box = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - box.left) / box.width - 0.5
    const py = (event.clientY - box.top) / box.height - 0.5
    setTilt({ x: 10 - py * 5, y: px * 7 })
  }

  return (
    <div
      className="room"
      ref={roomRef}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ x: 10, y: 0 })}
    >
      <header className="room-bar">
        <Link to="/" className="brand">
          <span className="brand-name">{site.name}</span>
          <span className="brand-role">{site.discipline}</span>
        </Link>
        <span className="count">
          {pad(active + 1)} / {pad(pieces.length)}
        </span>
      </header>

      <div className="room-stage">
        <div className="room-world" style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}>
          <div className="room-floor" />
          {pieces.map((item, index) => {
            const offset = index - active
            return (
              <button
                key={item.title}
                type="button"
                className={offset === 0 ? "slab is-front" : "slab"}
                style={{
                  transform: `translateX(${offset * 54}%) translateZ(${offset === 0 ? 48 : -120}px) rotateY(${offset * -26}deg)`,
                  zIndex: 10 - Math.abs(offset),
                }}
                onClick={() => {
                  if (offset === 0) navigate(`/example/${item.slug}`)
                  else setActive(index)
                }}
                aria-current={offset === 0 ? "true" : undefined}
                aria-label={item.title}
              >
                <span className="slab-face">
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
