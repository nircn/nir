"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

/**
 * Desktop gallery — cards in a straight column. The selected card sits in the
 * same place the arc's flat card did; the rest stack above and below it with
 * no rotation. Scroll still drives one position, and the column eases onto
 * the nearest card.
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
  /** Short line under the project name, beside the frame. */
  tagline?: string
  /** Year under the tagline. */
  year?: string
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
 * The desktop composition is locked to the maximized view it was designed on
 * (2560×1300). That screen stays full size. A laptop, or a display at 125–150%,
 * has a smaller CSS window, so the column shrinks and shifts until the about
 * text, the card, and the count each have their own lane.
 * `radius`, `hubX` and `hubY` stay in reference space. Card size, `s`, `ox`,
 * `oy` and `columnX` are already in stage pixels.
 */
const REF_W = 2560
const REF_H = 1300

export type ViewKind = "master" | "laptop" | "scaled" | "compact"

/** Which screen this is. `master` is the 2560-wide design view. */
export function viewOf(w: number, h: number): ViewKind {
  const dpr = typeof window === "undefined" ? 1 : window.devicePixelRatio || 1
  const screenH = typeof window === "undefined" ? h : window.screen?.height || h
  if (w >= 2300 && h >= 1100) return "master"
  const physH = screenH * dpr
  if (h <= 860 || screenH <= 900 || physH <= 1200) return "laptop"
  if (dpr >= 1.25 && dpr < 1.9) return "scaled"
  return "compact"
}

export function geometry(w: number, h: number, scale = 1) {
  const view = viewOf(w, h)
  let s = w > 0 ? w / REF_W : 1
  if (h > 0 && w < REF_W - 1 && REF_H * s > h) s = h / REF_H
  const gap = 48
  const rightRoom = 210
  if (view !== "master") {
    const fitRow = w > 0 ? (w - gap - rightRoom) / (388 + 850) : s
    const hubY = 0.475 * REF_H
    const fitY = h > 0 ? (h / 2 - 16) / (hubY + 250 - REF_H / 2) : fitRow
    const fitTop = h > 0 ? (h / 2 - 16) / (REF_H / 2 - (hubY - 250)) : fitRow
    s = Math.max(0.42, Math.min(1, fitRow, fitY, fitTop))
  }
  const reel = view === "laptop" ? 0.75 : 1
  const cardW = 850 * s * reel
  const ox = (w - REF_W * s) / 2
  let columnX = ox + REF_W * 0.61 * s
  if (view !== "master") {
    const minLeft = 388 * s + gap
    const maxLeft = Math.max(16, w - rightRoom - cardW)
    const designLeft = columnX - cardW / 2
    columnX = Math.min(maxLeft, Math.max(minLeft, designLeft)) + cardW / 2
  }
  const u = Math.min(REF_H, REF_W / 0.47) * scale
  return {
    cardW,
    cardH: 500 * s * reel,
    reel,
    radius: 0.71 * u,
    hubX: 0.284 * u - 0.71 * u,
    hubY: 0.475 * REF_H,
    s,
    ox,
    oy: (h - REF_H * s) / 2,
    columnX,
    view,
  }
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
  ".acc-card{position:absolute;left:0;top:0;overflow:visible;will-change:transform;cursor:none}" +
  ".acc-frame{position:absolute;inset:0;overflow:hidden;border-radius:inherit;background:var(--color-border);" +
  "transform-origin:center center;box-shadow:0 1px 2px rgba(0,0,0,.08),0 14px 34px -10px rgba(0,0,0,.38)}" +
  ".acc-frame>img,.acc-frame>video{display:block;width:100%;height:100%;max-width:none;object-fit:cover;pointer-events:none;" +
  "filter:grayscale(var(--shade,1));transition:filter .4s ease}" +
  ".acc-card:hover> .acc-frame>img,.acc-card:focus-visible>.acc-frame>img,.acc-card:hover>.acc-frame>video,.acc-card:focus-visible>.acc-frame>video{filter:grayscale(var(--shade,1)) blur(9px)}" +
  ".acc-frame::after{content:\"\";position:absolute;inset:0;background:#ff2d2d;opacity:0;pointer-events:none;transition:opacity .4s ease;z-index:1}" +
  ".acc-card:hover>.acc-frame::after,.acc-card:focus-visible>.acc-frame::after{opacity:.55}" +
  ".acc-scrim{position:absolute;left:0;right:0;bottom:0;height:52%;z-index:2;pointer-events:none;opacity:0;" +
  "background:linear-gradient(to top,rgba(0,0,0,.78) 0%,rgba(0,0,0,.4) 48%,transparent 100%)}" +
  ".acc-side{position:absolute;left:20px;bottom:18px;z-index:3;display:flex;flex-direction:column;align-items:flex-start;" +
  "width:max-content;max-width:calc(100% - 40px);text-align:left;color:#f3efe6;font-family:var(--helvetica,sans-serif);pointer-events:none;opacity:0;" +
  "text-shadow:0 1px 12px rgba(0,0,0,.72)}" +
  ".acc-side strong{font-weight:500;font-size:calc(4.2vh - 4px);letter-spacing:-.035em;line-height:.98}" +
  ".acc-side .acc-tag,.acc-side .acc-year{font-weight:300;font-size:calc(2vh - 4px);letter-spacing:.22em;text-transform:uppercase;color:rgba(243,239,230,.82)}" +
  ".acc-side .acc-tag{margin-top:.7em}" +
  ".acc-side .acc-year{margin-top:.45em}" +
  ".acc-view{position:absolute;inset:0;z-index:4;display:flex;align-items:center;justify-content:center;" +
  "color:var(--color-foreground,#f3efe6);font-family:var(--helvetica,sans-serif);font-weight:500;" +
  "font-size:calc(22px * var(--fit, 1));letter-spacing:.12em;text-transform:uppercase;opacity:0;pointer-events:none;" +
  "transform:rotate(calc(var(--rot,0deg) * -1));transition:opacity .35s ease}" +
  ".acc-card:focus-visible .acc-view{opacity:1}" +
  ".acc-cursor{position:fixed;z-index:1000;margin:0;left:0;top:0;opacity:0;pointer-events:none;white-space:nowrap;" +
  "color:#f3efe6;font-family:var(--helvetica,sans-serif);font-weight:500;font-size:calc(22px * var(--fit, 1));letter-spacing:.12em;" +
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
    const page = el.closest(".arc-page") as HTMLElement | null
    if (page) {
      page.style.setProperty("--fit", String(g.s))
      page.style.setProperty("--ox", g.ox + "px")
      page.style.setProperty("--oy", g.oy + "px")
    }
    document.documentElement.style.setProperty("--fit", String(g.s))
    document.documentElement.style.setProperty("--ox", g.ox + "px")
    document.documentElement.style.setProperty("--oy", g.oy + "px")
    document.documentElement.dataset.view = g.view
    const gap = Math.max(24, 0.06 * REF_H) * g.s
    const onRight = sideRef.current === "right"
    const centerX = onRight ? g.columnX : g.ox + (g.hubX + g.radius) * g.s
    const hubY = g.oy + g.hubY * g.s
    const cap = capRef.current
    if (cap) {
      cap.style.top = hubY + "px"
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
    const scroll = el.querySelector(".acc-scroll") as HTMLElement | null
    const scrollRight = g.view === "master" ? g.ox + 36 * g.s : Math.max(18, g.ox + 36 * g.s)
    if (scroll) {
      scroll.style.top = hubY + "px"
      scroll.style.right = scrollRight + "px"
    }
    const num = countRef.current
    if (num) {
      const cardRight = centerX + g.cardW / 2
      const countGap = Math.max(28, REF_W * 0.04) * g.s
      const compRight = g.ox + REF_W * g.s
      let placed = Math.min(cardRight + countGap, compRight - num.offsetWidth - 130 * g.s)
      if (g.view !== "master") {
        const scrollLeft = el.clientWidth - scrollRight - 48
        placed = Math.min(placed, scrollLeft - num.offsetWidth - 14)
        placed = Math.max(cardRight + 16, Math.min(placed, el.clientWidth - num.offsetWidth - 18))
      }
      num.style.top = hubY + "px"
      num.style.left = placed + "px"
    }
  }, [])

  const render = React.useCallback(() => {
    const g = geo.current
    const right = sideRef.current === "right"
    const p = pos.current.v
    // One card height plus a gap, in the same reference space as hubY.
    const pitch = 500 + 40
    for (let i = 0; i < n; i++) {
      const el = cardRefs.current[i]
      if (!el) continue
      const d = offsetOf(i, p, n)
      const x = right ? g.columnX : g.ox + (g.hubX + g.radius) * g.s
      const y = g.oy + (g.hubY + d * pitch * g.reel) * g.s
      el.style.width = g.cardW + "px"
      el.style.height = g.cardH + "px"
      el.style.fontSize = g.cardH + "px"
      el.style.borderRadius = radius * g.s * g.reel + "px"
      el.classList.toggle("is-flat", Math.abs(d) < 0.45)
      el.style.transform = "translate3d(" + (x - g.cardW / 2).toFixed(2) + "px," + (y - g.cardH / 2).toFixed(2) + "px,0)"
      const frame = el.querySelector(".acc-frame") as HTMLElement | null
      if (frame) frame.style.transform = "scale(" + (1 + 0.07 * Math.max(0, 1 - Math.abs(d))).toFixed(4) + ")"
      const fade = String(Math.max(0, 1 - Math.abs(d)))
      const scrim = el.querySelector(".acc-scrim") as HTMLElement | null
      if (scrim) scrim.style.opacity = fade
      const side = el.querySelector(".acc-side") as HTMLElement | null
      if (side) side.style.opacity = fade
      el.style.setProperty("--shade", Math.min(1, Math.abs(d) / 0.45).toFixed(3))
      el.style.setProperty("--rot", "0deg")
      el.style.zIndex = String(Math.round(1000 - Math.abs(d) * 10))
    }
    const now = wrapIndex(p, count)
    setIndex((prev) => (prev === now ? prev : now))
  }, [n, count, radius])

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
      const dprQuery = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`)
      dprQuery.addEventListener("change", apply)
      return () => {
        ro.disconnect()
        dprQuery.removeEventListener("change", apply)
        document.documentElement.style.removeProperty("--fit")
        document.documentElement.style.removeProperty("--ox")
        document.documentElement.style.removeProperty("--oy")
        delete document.documentElement.dataset.view
        const page = el.closest(".arc-page") as HTMLElement | null
        page?.style.removeProperty("--fit")
        page?.style.removeProperty("--ox")
        page?.style.removeProperty("--oy")
      }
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
            <div className="acc-frame">
              {/\.mp4(?:$|\?)/i.test(it.src) ? (
                <video src={it.src} muted loop autoPlay playsInline />
              ) : (
                <img src={it.src} alt={it.alt ?? ""} draggable={false} decoding="async" />
              )}
              <span className="acc-view">View project</span>
              <span className="acc-scrim" aria-hidden="true" />
              {(it.title || it.tagline || it.year) && (
                <div className="acc-side">
                  {it.title && <strong>{it.title}</strong>}
                  {it.tagline && <span className="acc-tag">{it.tagline}</span>}
                  {it.year && <span className="acc-year">{it.year}</span>}
                </div>
              )}
            </div>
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
