import { useEffect } from "react"
import { Navigate, Route, Routes } from "react-router-dom"
import { site } from "./content/projects"
import Reel from "./components/Reel"
import ProjectPage from "./components/ProjectPage"
import Example3d from "./components/Example3d"
import ExampleProject from "./components/ExampleProject"

export default function App() {
  useEffect(() => {
    document.title = `${site.name} · ${site.discipline}`
  }, [])

  return (
    <Routes>
      <Route path="/" element={<Example3d />} />
      <Route path="/example" element={<Navigate to="/" replace />} />
      <Route path="/example/:slug" element={<ExampleProject />} />
      <Route path="/work/:slug" element={<ProjectPage />} />
    </Routes>
  )
}
