import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { contact, exampleProjects as pieces, site } from "../content/projects"
import ArcCardCarousel from "./ui/arc-card-carousel"
import BrandMark from "./BrandMark"
import KineticGrid from "./ui/kinetic-grid"
import "./example.css"

const PHONE = "(max-width: 760px)"

function usePhone() {
  const [phone, setPhone] = useState(() => window.matchMedia(PHONE).matches)
  useEffect(() => {
    const mq = window.matchMedia(PHONE)
    const onChange = () => setPhone(mq.matches)
    onChange()
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])
  return phone
}

function ContactIcon({ label }) {
  if (label === "Email") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    )
  }
  if (label === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" />
      </svg>
    )
  }
  if (label === "LinkedIn") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 11v6M8 8h.01M12 17v-3.5a2 2 0 0 1 4 0V17" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 3.5h7l5 5V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M14 3.5V8h5.2M8.5 13h7M8.5 16.5h4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function centerOf(scroller, frame) {
  return frame.offsetLeft - (scroller.clientWidth - frame.offsetWidth) / 2
}

function MobileFrames({ start, onOpen }) {
  const scrollerRef = useRef(null)
  const framesRef = useRef([])
  const [index, setIndex] = useState(start)
  const [spot, setSpot] = useState(start + 1)
  const [contactOpen, setContactOpen] = useState(false)
  const loop = useMemo(() => {
    const last = pieces.length - 1
    return [
      { item: pieces[last], real: last, key: "before" },
      ...pieces.map((item, real) => ({ item, real, key: item.slug })),
      { item: pieces[0], real: 0, key: "after" },
    ]
  }, [])

  useLayoutEffect(() => {
    const scroller = scrollerRef.current
    const frame = framesRef.current[start + 1]
    if (!scroller || !frame) return
    scroller.scrollLeft = centerOf(scroller, frame)
  }, [start])

  function closest() {
    const scroller = scrollerRef.current
    if (!scroller) return 1
    const mid = scroller.scrollLeft + scroller.clientWidth / 2
    let best = 1
    let bestDist = Infinity
    framesRef.current.forEach((frame, i) => {
      if (!frame) return
      const dist = Math.abs(frame.offsetLeft + frame.offsetWidth / 2 - mid)
      if (dist < bestDist) {
        bestDist = dist
        best = i
      }
    })
    return best
  }

  function readIndex() {
    const spot = closest()
    const real = loop[spot]?.real ?? 0
    setSpot((prev) => (prev === spot ? prev : spot))
    setIndex((prev) => (prev === real ? prev : real))
  }

  useEffect(() => {
    const scroller = scrollerRef.current
    if (!scroller) return
    const jump = () => {
      const spot = closest()
      const last = loop.length - 1
      const realSpot = spot === 0 ? last - 1 : spot === last ? 1 : spot
      if (realSpot === spot) return
      const frame = framesRef.current[realSpot]
      if (!frame) return
      scroller.scrollLeft = centerOf(scroller, frame)
    }
    scroller.addEventListener("scrollend", jump)
    return () => scroller.removeEventListener("scrollend", jump)
  }, [loop])

  function focusFrame(real) {
    const scroller = scrollerRef.current
    const frame = framesRef.current[real + 1]
    if (!scroller || !frame) return
    scroller.scrollTo({ left: centerOf(scroller, frame), behavior: "smooth" })
  }

  return (
    <div className="phone-gallery">
      <div className="phone-reel" ref={scrollerRef} onScroll={readIndex}>
        {loop.map((entry, i) => (
          <button
            key={entry.key}
            type="button"
            ref={(el) => {
              framesRef.current[i] = el
            }}
            className={i === spot ? "phone-frame is-on" : "phone-frame"}
            aria-label={entry.item.title}
            aria-hidden={entry.key === "before" || entry.key === "after" ? true : undefined}
            tabIndex={entry.key === "before" || entry.key === "after" ? -1 : undefined}
            onClick={() => {
              if (entry.real === index && entry.key !== "before" && entry.key !== "after") onOpen(entry.real)
              else focusFrame(entry.real)
            }}
          >
            {entry.item.thumb ? (
              <video src={entry.item.thumb} muted loop autoPlay playsInline />
            ) : (
              <img src={entry.item.image} alt="" draggable={false} />
            )}
            <span className="phone-shade" aria-hidden="true" />
            <span className="phone-caption">
              <strong>{entry.item.title}</strong>
              <span>
                {entry.item.kind} · {entry.item.year}
              </span>
            </span>
          </button>
        ))}
      </div>
      <div className="phone-dock">
        <div className={contactOpen ? "phone-sheet is-open" : "phone-sheet"}>
          <nav className="phone-icons" aria-label="Contact">
            {contact.map((item) =>
              item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  {...(item.href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noreferrer" })}
                >
                  <ContactIcon label={item.label} />
                </a>
              ) : (
                <span key={item.label} aria-label={item.label} role="img">
                  <ContactIcon label={item.label} />
                </span>
              ),
            )}
          </nav>
        </div>
        <button
          type="button"
          className="phone-contact"
          aria-expanded={contactOpen}
          onClick={() => setContactOpen((open) => !open)}
        >
          Contact
        </button>
      </div>
    </div>
  )
}

function InfoWindow({ onClose }) {
  const [leaving, setLeaving] = useState(false)
  const close = () => {
    setLeaving(true)
    window.setTimeout(onClose, 280)
  }
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") close()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])
  return (
    <div className={leaving ? "info-layer is-out" : "info-layer"} onClick={close}>
      <div className="info-window" role="dialog" aria-modal="true" aria-label="Info" onClick={(event) => event.stopPropagation()}>
        <button type="button" className="info-close" aria-label="Close" onClick={close}>
          <span aria-hidden="true">×</span>
        </button>
        {site.about.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  )
}

export default function Example3d() {
  const location = useLocation()
  const navigate = useNavigate()
  const phone = usePhone()
  const [infoOpen, setInfoOpen] = useState(false)
  const projectOpen = /^\/example\/[^/]+/.test(location.pathname)
  const start = Math.max(
    0,
    pieces.findIndex((item) => item.slug === location.state?.slug),
  )
  const items = useMemo(
    () =>
      pieces.map((item) => ({
        src: item.thumb || item.image,
        alt: item.title,
        title: item.title,
        tagline: item.kind,
        year: item.year,
        meta: `${item.kind} · ${item.year}`,
      })),
    [],
  )

  return (
    <div className={projectOpen ? "arc-page is-behind" : "arc-page"}>
      <KineticGrid />
      <header className="room-bar">
        <div className="brand-lockup">
          <Link to="/" className="brand" aria-label={`${site.name}, ${site.discipline}`}>
            <BrandMark />
          </Link>
          {phone ? (
            <button type="button" className="brand-info" onClick={() => setInfoOpen(true)}>
              Info
            </button>
          ) : (
            <div className="brand-about">
              {site.about.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          )}
        </div>
      </header>
      {phone && infoOpen ? <InfoWindow onClose={() => setInfoOpen(false)} /> : null}

      {phone ? (
        <MobileFrames start={start} onOpen={(next) => navigate(`/example/${pieces[next].slug}`)} />
      ) : (
        <ArcCardCarousel
          className="arc-home"
          items={items}
          ariaLabel="Selected work"
          height="100svh"
          side="right"
          scale={1.55 * 1.3}
          initialIndex={start}
          suspended={projectOpen}
          onOpen={(next) => navigate(`/example/${pieces[next].slug}`)}
        />
      )}

      <footer className={phone ? "room-caption is-phone" : "room-caption"}>
        <nav className="room-contact" aria-label="Contact">
          {contact.map((item) =>
            item.href ? (
              <a
                key={item.label}
                href={item.href}
                {...(item.href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noreferrer" })}
              >
                {item.label}
              </a>
            ) : (
              <span key={item.label}>{item.label}</span>
            ),
          )}
        </nav>
      </footer>
    </div>
  )
}
