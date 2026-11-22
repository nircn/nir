import { useEffect, useState } from "react"

export default function Film({ project, playing = true, className = "" }) {
  const [failed, setFailed] = useState(false)
  const showVideo = Boolean(project.video) && !failed

  useEffect(() => {
    setFailed(false)
  }, [project.video])

  if (showVideo) {
    return (
      <video
        className={`film ${className}`.trim()}
        src={project.video}
        muted
        loop
        playsInline
        autoPlay={playing}
        ref={(node) => {
          if (!node) return
          if (playing) node.play().catch(() => {})
          else node.pause()
        }}
        onError={() => setFailed(true)}
      />
    )
  }

  return <StandIn id={project.standIn} playing={playing} className={className} label={project.title} />
}

function StandIn({ id, playing, className, label }) {
  const paused = playing ? "" : " is-paused"

  if (id === "glass") {
    return (
      <div className={`stand stand-glass${paused} ${className}`.trim()} aria-hidden="true">
        <div className="plane p1" />
        <div className="plane p2" />
        <div className="plane p3" />
        <div className="orbit">
          <span />
        </div>
      </div>
    )
  }

  if (id === "relay") {
    return (
      <div className={`stand stand-relay${paused} ${className}`.trim()} aria-hidden="true">
        <div className="relay-line" />
        <div className="bars">
          {Array.from({ length: 36 }, (_, i) => (
            <span key={i} style={{ animationDelay: `${i * 0.09}s` }} />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className={`stand stand-north${paused} ${className}`.trim()} role="img" aria-label={label}>
      <div className="ticks" />
      <div className="horizon" />
      <div className="glow" />
      <div className="glow reflect" />
    </div>
  )
}

export function StepMedia({ step, project }) {
  if (step.video) {
    return (
      <div className="flow-film">
        <video src={step.video} muted loop playsInline controls />
      </div>
    )
  }

  if (step.film) {
    return (
      <div className="flow-film">
        <Film project={project} playing />
      </div>
    )
  }

  if (step.image) {
    return (
      <figure className="flow-still">
        <img src={step.image} alt="" />
      </figure>
    )
  }

  return null
}
