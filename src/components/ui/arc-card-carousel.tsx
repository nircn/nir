"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

/**
 * Arc Card Carousel — photo cards hung on the rim of a wheel whose hub sits
 * off the left edge, so only a gentle arc of them shows. The card on the
 * wheel's equator lies flat; every card above it tips back and every card
 * below tips forward, each one turned to face the hub.
 *
 * The page scroll drives it. The stage pins while you scroll through the
 * section, the wheel rolls one card per stretch of scroll, and when you stop
 * it settles on the nearest card with a slow ease in and out. Beside the flat
 * card, its number, title and a line of meta swap in.
 *
 * One number, the position, drives every card. GSAP's ScrollTrigger scrubs
 * it; frames are written straight to each card's transform.
 */

gsap.registerPlugin(ScrollTrigger)

export type ArcCardItem = {
  src: string
  alt?: string
  /** Shown beside the flat card. Without any titles the caption is left out. */
  title?: string
  /** A small line under the title. */
  meta?: string
}

export type ArcCardCarouselProps = {
  items: ArcCardItem[]
  /** Height of the pinned stage. **Must be a definite length.** */
  height?: string
  /** Scroll per card, as a fraction of the stage height. */
  scrollPerCard?: number
  /** Degrees of the wheel between neighbouring cards. */
  step?: number
  /** Card corner radius in px. */
  radius?: number
  /** Show the number, title and meta beside the flat card. */
  caption?: boolean
  /**
   * Scroll on forever: past the last card the wheel comes round to the first
   * again, and up past the first to the last. The page can't scroll beyond the
   * section, so use it as the page or a full-screen view.
   */
  loop?: boolean
  /** Card to bring flat on mount. */
  initialIndex?: number
  /** Hub off the left edge, or mirrored off the right. */
  side?: "left" | "right"
  /** Scales the wheel up from the stage. */
  scale?: number
  /** Fired when the card that is already flat is activated. */
  onOpen?: (index: number) => void
  /** Leave the wheel alone so a project window can scroll on top of it. */
  suspended?: boolean
  onIndexChange?: (index: number) => void
  ariaLabel?: string
  className?: string
}

// #region wheel
/** Where item `i` sits relative to the position, wrapped to [-n/2, n/2). */
export function offsetOf(i: number, pos: number, n: number): number {
  if (n <= 0) return 0
  const d = (((i - pos) % n) + n) % n
  return d >= n / 2 ? d - n : d
}

/** Cards on the rim: the list repeated to at least ten, so the wrap happens off screen. */
export function ringSize(len: number): number {
  return len > 0 ? Math.ceil(10 / len) * len : 0
}

export function wrapIndex(i: number, n: number): number {
  if (n <= 0) return 0
  return ((Math.round(i) % n) + n) % n
}

/**
 * Proportions measured off the reference at 680px tall: the flat card is
 * 0.30 of the height wide, its centre 0.284 in from the left, and the hub
 * 0.71 of the height behind it. `u` is that height, shrunk on narrow stages.
 */
export function geometry(w: number, h: number, scale = 1) {
  const u = Math.min(h, w / 0.47) * scale
  return { cardW: 850, cardH: 500, radius: 0.71 * u, hubX: 0.284 * u - 0.71 * u, hubY: 0.475 * h }
}

/**
 * Centre and turn (degrees) of a card `d` steps after the flat one. Later
 * cards wait above, so scrolling on rolls the wheel down as in the reference.
 */
export function place(d: number, stepDeg: number, g: { radius: number; hubX: number; hubY: number }) {
  const deg = -d * stepDeg
  const a = (deg * Math.PI) / 180
  return { x: g.hubX + g.radius * Math.cos(a), y: g.hubY + g.radius * Math.sin(a), rot: deg }
}

/**
 * Card steps along the section. Looping, the section runs one step past the
 * last card, back round to the first, so its bottom looks exactly like its top
 * and the scroll can jump from one to the other unseen.
 */
export function spans(count: number, loop: boolean): number {
  return Math.max(0, loop ? count : count - 1)
}

/** The wheel's position for a scroll progress (0-1) after `laps` trips through the section. */
export function positionAt(progress: number, laps: number, steps: number): number {
  return (progress + laps) * steps
}

/** Scroll offset inside the section that brings card `i` flat. */
export function scrollFor(i: number, steps: number, start: number, end: number): number {
  return steps > 0 ? start + (i / steps) * (end - start) : start
}
// #endregion

const CSS =
  ".acc-track{position:relative;background:var(--color-background)}" +
  ".acc-stage{position:sticky;top:0;overflow:hidden}" +
  ".acc-card{position:absolute;left:0;top:0;overflow:hidden;will-change:transform;cursor:none;" +
  "box-shadow:0 1px 2px rgba(0,0,0,.08),0 14px 34px -10px rgba(0,0,0,.38);background:var(--color-border)}" +
  ".acc-card>img,.acc-card>video{display:block;width:100%;height:100%;max-width:none;object-fit:cover;pointer-events:none;" +
  "filter:grayscale(var(--shade,1));transition:filter .4s ease}" +
  ".acc-card:hover>img,.acc-card:focus-visible>img,.acc-card:hover>video,.acc-card:focus-visible>video{filter:grayscale(var(--shade,1)) blur(9px)}" +
  ".acc-card::after{content:\"\";position:absolute;inset:0;background:#ff2d2d;opacity:0;pointer-events:none;transition:opacity .4s ease;z-index:1}" +
  ".acc-card:hover::after,.acc-card:focus-visible::after{opacity:.55}" +
  ".acc-view{position:absolute;inset:0;z-index:2;display:flex;align-items:center;justify-content:center;" +
  "color:var(--color-foreground,#f3efe6);font-family:var(--helvetica,sans-serif);font-weight:500;" +
  "font-size:56px;letter-spacing:.12em;text-transform:uppercase;opacity:0;pointer-events:none;" +
  "transform:rotate(calc(var(--rot,0deg) * -1));transition:opacity .35s ease}" +
  ".acc-card:focus-visible .acc-view{opacity:1}" +
  ".acc-cursor{position:fixed;z-index:1000;margin:0;left:0;top:0;opacity:0;pointer-events:none;white-space:nowrap;" +
  "color:#f3efe6;font-family:var(--helvetica,sans-serif);font-weight:500;font-size:56px;letter-spacing:.12em;" +
  "text-transform:uppercase;transform:translate(-50%,-50%);text-shadow:0 2px 18px rgba(0,0,0,.45)}" +
  ".acc-card:focus-visible{outline:2px solid var(--color-primary);outline-offset:3px}" +
  ".acc-cap{position:absolute;right:6vw;transform:translateY(-50%);color:var(--color-foreground);pointer-events:none}" +
  ".acc-num{font-size:13px;letter-spacing:.08em;font-variant-numeric:tabular-nums;color:var(--color-muted-foreground);margin:0 0 18px}" +
  ".acc-title{margin:0;font-size:clamp(32px,2.6vw,48px);line-height:.98;letter-spacing:-.035em;font-weight:500}" +
  ".acc-meta{margin:12px 0 0;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--color-muted-foreground)}" +
  ".acc-count{position:absolute;z-index:40;margin:0;transform:translateY(-50%);pointer-events:none;" +
  "font-family:var(--helvetica,sans-serif);font-weight:400;font-size:28px;letter-spacing:.04em;" +
  "font-variant-numeric:tabular-nums;color:var(--color-muted-foreground,#c4beb3)}" +
  ".acc-cap[data-narrow]{left:0 !important;right:0;top:auto !important;bottom:0;transform:none;padding:56px 20px 20px;" +
  "background:linear-gradient(to top,var(--color-background) calc(100% - 56px),transparent)}" +
  ".acc-cap[data-narrow] .acc-num{margin-bottom:8px}" +
  ".acc-cap[data-narrow] .acc-title{font-size:30px}" +
  ".acc-cap[data-narrow] .acc-meta{margin-top:8px;font-size:13px}" +
  ".acc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}"

export default function ArcCardCarousel({
  items,
  height = "100svh",
  scrollPerCard = 0.6,
  step = 14,
  radius = 10,
  caption = true,
  loop = true,
  initialIndex = 0,
  side = "left",
  scale = 1,
  onOpen,
  suspended = false,
  onIndexChange,
  ariaLabel = "Photo carousel",
  className = "",
}: ArcCardCarouselProps) {
  const count = items.length
  const n = ringSize(count)
  const cards = React.useMemo(() => Array.from({ length: n }, (_, i) => items[i % count]), [items, n, count])
  const trackRef = React.useRef(null as HTMLDivElement | null)
  const stageRef = React.useRef(null as HTMLDivElement | null)
  const capRef = React.useRef(null as HTMLDivElement | null)
  const countRef = React.useRef(null as HTMLParagraphElement | null)
  const cardRefs = React.useRef([] as (HTMLDivElement | null)[])
  const cursorRef = React.useRef(null as HTMLDivElement | null)
  const pos = React.useRef({ v: 0 })
  const st = React.useRef(null as ScrollTrigger | null)
  const geo = React.useRef(geometry(1, 1, scale))
  const sideRef = React.useRef(side)
  const scaleRef = React.useRef(scale)
  sideRef.current = side
  scaleRef.current = scale
  const initialRef = React.useRef(initialIndex)
  const suspendedRef = React.useRef(suspended)
  suspendedRef.current = suspended
  const [index, setIndex] = React.useState(() => wrapIndex(initialIndex, count))
  const [narrow, setNarrow] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)
  const onIndexRef = React.useRef(onIndexChange)
  onIndexRef.current = onIndexChange
  const showCaption = caption && items.some((it) => it.title)

  const placeCaption = React.useCallback(() => {
    const el = stageRef.current
    if (!el) return
    const g = geo.current
    const gap = Math.max(24, 0.06 * el.clientHeight)
    const flatCenter = g.hubX + g.radius
    const onRight = sideRef.current === "right"
    const naturalX = onRight ? el.clientWidth - flatCenter : flatCenter
    const centerX = onRight ? el.clientWidth * 0.61 : naturalX
    const cap = capRef.current
    if (cap) {
      cap.style.top = g.hubY + "px"
      if (onRight) {
        const cardLeft = centerX - g.cardW / 2
        cap.style.left = "auto"
        cap.style.width = "max-content"
        cap.style.right = el.clientWidth - cardLeft + gap + "px"
        cap.style.textAlign = "center"
      } else {
        cap.style.right = "6vw"
        cap.style.left = centerX + g.cardW / 2 + gap + "px"
        cap.style.textAlign = "left"
      }
    }
    const num = countRef.current
    if (num) {
      const cardRight = centerX + g.cardW / 2
      const countGap = Math.max(28, el.clientWidth * 0.04)
      num.style.top = g.hubY + "px"
      num.style.left = Math.min(cardRight + countGap, el.clientWidth - num.offsetWidth - 130) + "px"
    }
  }, [])

  const render = React.useCallback(() => {
    const g = geo.current
    const stage = stageRef.current
    const width = stage ? stage.clientWidth : 0
    const right = sideRef.current === "right"
    const p = pos.current.v
    for (let i = 0; i < n; i++) {
      const el = cardRefs.current[i]
      if (!el) continue
      const d = offsetOf(i, p, n)
      const posed = place(d, step, g)
      const naturalX = right ? width - (g.hubX + g.radius) : g.hubX + g.radius
      const shift = right ? width * 0.61 - naturalX : 0
      const c = right ? { x: width - posed.x + shift, y: posed.y, rot: -posed.rot } : posed
      el.style.transform =
        "translate3d(" + (c.x - g.cardW / 2).toFixed(2) + "px," + (c.y - g.cardH / 2).toFixed(2) + "px,0) rotate(" + c.rot.toFixed(3) + "deg)"
      el.style.setProperty("--shade", Math.min(1, Math.abs(d) / 0.45).toFixed(3))
      el.style.setProperty("--rot", c.rot.toFixed(3) + "deg")
      // Earlier cards (below) overlap later ones, as in the reference.
      el.style.zIndex = String(Math.round((n - d) * 10))
    }
    const now = wrapIndex(p, count)
    setIndex((prev) => (prev === now ? prev : now))
  }, [n, count, step])

  React.useEffect(() => {
    onIndexRef.current?.(index)
  }, [index])

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const on = () => setReduced(mq.matches)
    on()
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [])

  // Size: every length is a fraction of the stage height.
  React.useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const apply = () => {
      const g = geometry(el.clientWidth, el.clientHeight, scaleRef.current)
      geo.current = g
      for (const c of cardRefs.current) {
        if (!c) continue
        c.style.width = g.cardW + "px"
        c.style.height = g.cardH + "px"
      }
      placeCaption()
      setNarrow(el.clientWidth < 860)
      render()
    }
    apply()
    const ro = new ResizeObserver(apply)
    ro.observe(el)
    return () => ro.disconnect()
  }, [render, placeCaption, scale])

  React.useLayoutEffect(placeCaption, [showCaption, placeCaption])

  // The wheel position is free to run past either end. The page scroll is only
  // a mirror of it, folded back into the track, so the document never hits a stop.
  const steps = spans(count, loop)
  React.useEffect(() => {
    const track = trackRef.current
    if (!track || count < 2) return
    let target = 0
    let virtual = 0
    let snapTween: gsap.core.Tween | null = null
    let snapCall: gsap.core.Tween | null = null
    const hold = { v: 0 }
    const trigger = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const incoming = self.progress * steps
        const turns = Math.round((virtual - incoming) / steps)
        const unwrapped = incoming + turns * steps
        if (Math.abs(unwrapped - virtual) < 0.04) return
        snapTween?.kill()
        snapCall?.pause()
        virtual = unwrapped
        target = virtual
      },
    })
    const writeScroll = (v: number) => {
      const span = trigger.end - trigger.start
      if (!(span > 0)) return
      const mod = ((v % steps) + steps) % steps
      const y = trigger.start + (mod / steps) * span
      trigger.scroll(Math.min(trigger.end - 1, Math.max(trigger.start + 1, y)))
    }
    const settle = () => {
      const dest = Math.round(virtual)
      if (Math.abs(dest - virtual) < 0.001) return
      if (reduced) {
        virtual = dest
        target = virtual
        writeScroll(virtual)
        return
      }
      hold.v = virtual
      snapTween?.kill()
      snapTween = gsap.to(hold, {
        v: dest,
        duration: gsap.utils.clamp(0.5, 1.4, Math.abs(dest - virtual) * 0.7),
        ease: "power2.inOut",
        onUpdate: () => {
          virtual = hold.v
          target = virtual
          writeScroll(virtual)
        },
      })
    }
    snapCall = gsap.delayedCall(0.12, settle).pause()
    const onWheel = (e: WheelEvent) => {
      if (suspendedRef.current || !loop) return
      const span = trigger.end - trigger.start
      const px = span / steps
      if (!(px > 0)) return
      e.preventDefault()
      let delta = e.deltaY
      if (e.deltaMode === 1) delta *= 16
      else if (e.deltaMode === 2) delta *= window.innerHeight
      snapTween?.kill()
      virtual += delta / px
      target = virtual
      writeScroll(virtual)
      if (reduced) settle()
      else snapCall?.restart(true)
    }
    window.addEventListener("wheel", onWheel, { passive: false, capture: true })
    virtual = wrapIndex(initialRef.current, count)
    target = virtual
    pos.current.v = virtual
    writeScroll(virtual)
    const tick = (_t: number, dt: number) => {
      const p = pos.current.v
      const next = reduced ? target : p + (target - p) * (1 - Math.exp(-dt / 110))
      if (Math.abs(next - p) < 1e-4 && next === target) return
      pos.current.v = Math.abs(target - next) < 1e-4 ? target : next
      render()
    }
    gsap.ticker.add(tick)
    st.current = trigger
    render()
    return () => {
      gsap.ticker.remove(tick)
      snapCall?.kill()
      snapTween?.kill()
      window.removeEventListener("wheel", onWheel, { capture: true })
      trigger.kill()
      st.current = null
    }
  }, [count, steps, loop, reduced, render])

  // The caption swaps in with the flat card.
  React.useEffect(() => {
    const cap = capRef.current
    if (!cap || reduced) return
    const tw = gsap.fromTo(
      cap.querySelectorAll(".acc-num,.acc-title,.acc-meta"),
      { y: 14, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power2.out", stagger: 0.05 },
    )
    return () => void tw.kill()
  }, [index, reduced])

  const bringFlat = (i: number) => {
    const s = st.current
    if (!s) return
    window.scrollTo({ top: scrollFor(i % count, steps, s.start, s.end), behavior: reduced ? "auto" : "smooth" })
  }

  const activate = (i: number) => {
    const itemIndex = i % count
    const flat = Math.abs(offsetOf(i, pos.current.v, n)) < 0.45
    if (flat && onOpen) onOpen(itemIndex)
    else bringFlat(i)
  }

  const placeCursor = (e: React.MouseEvent) => {
    const el = cursorRef.current
    if (!el) return
    const node = e.target instanceof Element ? e.target.closest(".acc-card") : null
    if (!node) {
      el.style.opacity = "0"
      return
    }
    el.style.opacity = "1"
    el.style.left = e.clientX + "px"
    el.style.top = e.clientY + "px"
  }

  const hideCursor = () => {
    const el = cursorRef.current
    if (el) el.style.opacity = "0"
  }

  const current = items[index]
  return (
    <div
      ref={trackRef}
      className={"acc-track " + className}
      style={{ height: "calc(" + height + " * " + (1 + steps * scrollPerCard) + ")" }}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
    >
      <style>{CSS}</style>
      <div
        ref={stageRef}
        className="acc-stage"
        style={{ height }}
        onMouseMove={placeCursor}
        onMouseOver={placeCursor}
        onMouseLeave={hideCursor}
      >
        {cards.map((it, i) => (
          <div
            key={i}
            ref={(el) => {
              cardRefs.current[i] = el
            }}
            className="acc-card"
            style={{ borderRadius: radius }}
            role="button"
            tabIndex={i < count ? 0 : -1}
            aria-roledescription="slide"
            aria-label={(it.title ?? it.alt ?? "Card") + ", " + ((i % count) + 1) + " of " + count}
            onClick={() => activate(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                activate(i)
              }
            }}
          >
            {/\.mp4(?:$|\?)/i.test(it.src) ? (
              <video src={it.src} muted loop autoPlay playsInline />
            ) : (
              <img src={it.src} alt={it.alt ?? ""} draggable={false} decoding="async" />
            )}
            <span className="acc-view">View project</span>
          </div>
        ))}
        <p ref={countRef} className="acc-count">
          {index + 1}/{count}
        </p>
        <span className="acc-scroll" aria-label="Scroll">
          <svg viewBox="0 0 24 40" aria-hidden="true">
            <rect x="1.75" y="1.75" width="20.5" height="36.5" rx="10.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <line className="acc-scroll-wheel" x1="12" y1="8" x2="12" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
        {showCaption && current && (
          <div ref={capRef} className="acc-cap" data-narrow={narrow ? "" : undefined} style={{ zIndex: n * 20 }}>
            <p className="acc-num">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </p>
            {current.title && <h3 className="acc-title">{current.title}</h3>}
            {current.meta && <p className="acc-meta">{current.meta}</p>}
          </div>
        )}
        <p className="acc-sr" aria-live="polite">
          {count ? "Card " + (index + 1) + " of " + count + (current?.title ? ": " + current.title : "") : ""}
        </p>
      </div>
      {typeof document !== "undefined" &&
        createPortal(
          <p ref={cursorRef} className="acc-cursor" aria-hidden="true">
            View project
          </p>,
          document.body,
        )}
    </div>
  )
}
