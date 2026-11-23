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
  name: "NIR COHEN",
  discipline: "Motion Design",
}

// Paste a full URL into href. Leave it "" until the address is ready.
export const contact = [
  { label: "Email", href: "mailto:nir1237@gmail.com" },
  { label: "Instagram", href: "" },
  { label: "LinkedIn", href: "" },
  { label: "CV", href: "" },
]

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
  {
    slug: "harbor-line",
    title: "Harbor Line",
    kind: "Title sequence",
    year: "2024",
    image: asset("refs/four.jpg"),
    summary: "Forty seconds. A name arrives by water and leaves before the harbor does.",
    info: [
      { label: "Length", value: "40 seconds" },
      { label: "Role", value: "Direction, design" },
    ],
    contains: [
      { label: "Film", text: "The title rides one wake. The rest of the harbor stays still." },
      { label: "Still", text: "A reference frame for the water and the line of the shore." },
      { label: "Notes", text: "No credits on the water. The name is the only mark." },
    ],
  },
  {
    slug: "pale-signal",
    title: "Pale Signal",
    kind: "Ident",
    year: "2024",
    image: asset("refs/five.jpg"),
    summary: "Three seconds. A pale mark flares once and holds.",
    info: [
      { label: "Length", value: "3 seconds" },
      { label: "Role", value: "Design" },
    ],
    contains: [
      { label: "Ident", text: "Built to sit at the head of a reel and disappear." },
      { label: "Still", text: "A reference frame for the color of the flare." },
      { label: "Mark", text: "One stroke. It does not repeat inside the three seconds." },
    ],
  },
  {
    slug: "night-glass",
    title: "Night Glass",
    kind: "Brand film",
    year: "2026",
    image: asset("refs/six.jpg"),
    summary: "A minute after dark. Glass takes the only light in the room.",
    info: [
      { label: "Length", value: "60 seconds" },
      { label: "Role", value: "Design, animation" },
    ],
    contains: [
      { label: "Film", text: "The light crosses three planes and stops in the glass." },
      { label: "Still", text: "A reference frame for the night and the edge of the glass." },
      { label: "Studies", text: "The room stays black. Only the glass is allowed to shine." },
    ],
  },
  {
    slug: "meridian",
    title: "Meridian",
    kind: "Title sequence",
    year: "2023",
    image: asset("refs/seven.jpg"),
    summary: "Two minutes. A line of longitude becomes the title.",
    info: [
      { label: "Length", value: "2 minutes" },
      { label: "Role", value: "Direction, design" },
    ],
    contains: [
      { label: "Film", text: "The line travels. The letters arrive where it stops." },
      { label: "Still", text: "A reference frame for the land the line crosses." },
      { label: "Notes", text: "No map. The meridian is drawn by the camera." },
    ],
  },
  {
    slug: "afterimage",
    title: "Afterimage",
    kind: "Ident",
    year: "2024",
    image: asset("refs/eight.jpg"),
    summary: "Four seconds. A shape remains after the light has gone.",
    info: [
      { label: "Length", value: "4 seconds" },
      { label: "Role", value: "Design, animation" },
    ],
    contains: [
      { label: "Ident", text: "The mark is what is left, not what is shown." },
      { label: "Still", text: "A reference frame for the color that lingers." },
      { label: "Shape", text: "One form. It fades instead of cutting." },
    ],
  },
  {
    slug: "low-orbit",
    title: "Low Orbit",
    kind: "Brand film",
    year: "2025",
    image: asset("refs/nine.jpg"),
    summary: "Seventy seconds. A ring passes once, close to the ground.",
    info: [
      { label: "Length", value: "70 seconds" },
      { label: "Role", value: "Design, animation" },
    ],
    contains: [
      { label: "Film", text: "The pass is a single arc. Nothing else enters." },
      { label: "Still", text: "A reference frame for the ground under the arc." },
      { label: "Studies", text: "The ring stays thin. The ground does the scale." },
    ],
  },
  {
    slug: "kindling",
    title: "Kindling",
    kind: "Title sequence",
    year: "2023",
    image: asset("refs/ten.jpg"),
    summary: "Fifty seconds. A small light starts the title and does not spread.",
    info: [
      { label: "Length", value: "50 seconds" },
      { label: "Role", value: "Direction, design" },
    ],
    contains: [
      { label: "Film", text: "The light stays in one place. The title comes to it." },
      { label: "Still", text: "A reference frame for the first point of light." },
      { label: "Notes", text: "No fire. The kindling is only the start of the name." },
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
