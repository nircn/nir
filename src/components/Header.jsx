import { Link } from "react-router-dom"
import { pad, site } from "../content/projects"

export default function Header({
  mode = "reel",
  index = 0,
  total = 0,
  indexOpen = false,
  onIndex,
  onHome,
  backSlug,
}) {
  return (
    <header className={indexOpen ? "header is-open" : "header"}>
      <Link to="/" state={backSlug ? { slug: backSlug } : undefined} className="brand" onClick={onHome}>
        <span className="brand-name">{site.name}</span>
        <span className="brand-role">{site.discipline}</span>
      </Link>

      {mode === "reel" ? (
        <div className="header-right">
          {indexOpen ? (
            <button type="button" className="text-btn" onClick={onIndex} aria-expanded="true">
              Close
            </button>
          ) : (
            <>
              {total > 0 ? (
                <span className="count">
                  {pad(index + 1)} / {pad(total)}
                </span>
              ) : null}
              <button type="button" className="text-btn" onClick={onIndex} aria-expanded="false">
                Index
              </button>
            </>
          )}
        </div>
      ) : (
        <div className="header-right">
          <Link to="/" state={{ slug: backSlug }} className="text-btn">
            Reel
          </Link>
        </div>
      )}
    </header>
  )
}
