// Portfolio content.
// This is the file to edit. The rest of the project is the template.
//
// name, discipline  — the header on every page
// video             — a file in public/videos, for example "/videos/northline.mp4"
//                     leave it as "" and the built-in stand-in keeps playing
// flow              — optional behind-the-scenes. Delete it and the piece
//                     stays on the reel, with no inside page.
// flow[].image      — optional still
// flow[].video      — optional mp4
// flow[].film       — optional. true replays this project's film inside the step

const asset = (path) => `${import.meta.env.BASE_URL}${path}`

export const site = {
  name: "NiR",
  discipline: "Motion",
}

export const projects = []

export const exampleProjects = [
  {
    slug: "northline",
    title: "Northline",
    kind: "Title sequence",
    year: "2026",
    image: asset("refs/one.jpg"),
    summary: "Ninety seconds. A light travels a horizon, and the title never comes on screen.",
    info: [
      { label: "Length", value: "90 seconds" },
      { label: "Role", value: "Direction, design" },
    ],
    contains: [
      { label: "Film", text: "The finished sequence. One flare along the line, nothing else." },
      { label: "Still", text: "The frame on the plate is a reference still, standing in for the shot." },
      { label: "Notes", text: "No train in frame. The departure is only the light leaving." },
    ],
  },
  {
    slug: "glass-hour",
    title: "Glass Hour",
    kind: "Brand film",
    year: "2025",
    image: asset("refs/two.jpg"),
    summary: "A minute for a glass studio. Planes, a ring, and the time light takes to cross them.",
    info: [
      { label: "Length", value: "60 seconds" },
      { label: "Role", value: "Design, animation" },
    ],
    contains: [
      { label: "Film", text: "Passes overlap. The cut is a plane turning edge-on." },
      { label: "Still", text: "A reference frame for color and the shape of the glass." },
      { label: "Studies", text: "The ring is the clock. The other marks stay out of its way." },
    ],
  },
  {
    slug: "relay",
    title: "Relay",
    kind: "Ident",
    year: "2025",
    image: asset("refs/three.jpg"),
    summary: "Five seconds. A signal crosses a field of marks and leaves one of them lit.",
    info: [
      { label: "Length", value: "5 seconds" },
      { label: "Role", value: "Design" },
    ],
    contains: [
      { label: "Ident", text: "The five-second piece, built to loop at the front of a film." },
      { label: "Still", text: "A reference frame for the landscape the marks sit in." },
      { label: "Marks", text: "Sixteen strokes. One of them holds the light at the end." },
    ],
  },
]

export function pad(n) {
  return String(n).padStart(2, "0")
}

export function getProject(slug) {
  return projects.find((project) => project.slug === slug)
}

export function getExampleProject(slug) {
  return exampleProjects.find((project) => project.slug === slug)
}
