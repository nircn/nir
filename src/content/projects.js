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
  discipline: "Motion | Design | AI",
  about: [
    "I'm Nir Cohen, a Motion Designer and 3D Artist passionate about creating striking visuals and immersive experiences.",
    "With a background in visual communication, I work across 3D, animation, motion design, and AI-driven creative workflows, constantly exploring new tools and technologies to push creative boundaries.",
    "I believe creativity is all about evolution - staying curious, embracing change, and continuously learning, adapting, and finding new ways to bring ideas to life.",
  ],
}

// Paste a full URL into href. Leave it "" until the address is ready.
export const contact = [
  { label: "Email", href: "mailto:nir1237@gmail.com" },
  { label: "Instagram", href: "https://www.instagram.com/nircn/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nir-cohen-a506ab180" },
  { label: "CV", href: asset("nir-cohen-cv-2026.pdf") },
]

export const projects = []

export const exampleProjects = [
  {
    slug: "kinetic-rush",
    title: "Kinetic Rush",
    kind: "Challenge",
    year: "2024",
    image: asset("refs/one.jpg"),
    thumb: asset("videos/kinetic-rush-thumb.mp4"),
    video: asset("videos/kinetic-rush.mp4"),
    wide: true,
    loop: true,
    summary: "Five seconds for the Kinetic Rush challenge.",
    info: [
      { label: "Length", value: "5 seconds" },
      { label: "Role", value: "Motion design" },
    ],
    contains: [
      {
        label: "Breakdown",
        text: "A breakdown of the piece.",
        video: asset("videos/kinetic-rush-breakdown.mp4"),
        portrait: true,
      },
      {
        label: "Behind the scenes",
        text: "Work in progress from the project.",
        video: asset("videos/kinetic-rush-bts.mp4"),
      },
    ],
  },
  {
    slug: "elliq",
    title: "Elli-Q",
    kind: "Brand film",
    year: "2024",
    image: asset("stills/elliq.png"),
    thumb: asset("videos/elliq-thumb.mp4"),
    video: asset("videos/elliq.mp4"),
    summary: "A film for ElliQ.",
    info: [
      { label: "Length", value: "1 minute 55 seconds" },
      { label: "Role", value: "Motion design" },
    ],
    contains: [
      { label: "Loop", text: "A short loop of the product.", video: asset("videos/elliq-loop.mp4") },
      { label: "Shot 01", text: "A short shot from the project.", video: asset("videos/elliq-shot-01.mp4") },
      { label: "Shot 02", text: "A short shot from the project.", video: asset("videos/elliq-shot-02.mp4") },
      { label: "Shot 03", text: "A short shot from the project.", video: asset("videos/elliq-shot-03.mp4") },
      { label: "Shot 04", text: "A short shot from the project.", video: asset("videos/elliq-shot-04.mp4") },
      { label: "Shot 05", text: "A short shot from the project.", video: asset("videos/elliq-shot-05.mp4") },
      { label: "Shot 06", text: "A short shot from the project.", video: asset("videos/elliq-shot-06.mp4") },
      { label: "Preview", text: "A viewport preview from the build.", video: asset("videos/elliq-preview.mp4") },
      { label: "Preview 02", text: "A second viewport preview from the build.", video: asset("videos/elliq-preview-02.mp4") },
      { label: "Still", text: "A still from the film.", image: asset("stills/elliq.png") },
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
    slug: "ezbob",
    title: "EZBOB",
    kind: "Brand film",
    year: "2024",
    image: asset("stills/ezbob-frame-01.jpg"),
    thumb: asset("videos/ezbob-thumb.mp4"),
    video: asset("videos/ezbob.mp4"),
    summary: "A fourteen-second intro for EZBOB.",
    info: [
      { label: "Length", value: "14 seconds" },
      { label: "Role", value: "Motion design" },
    ],
    contains: [
      { label: "Actually works", text: "A still from the project.", image: asset("stills/ezbob-actually-works.jpg") },
      { label: "Get you there", text: "A still from the project.", image: asset("stills/ezbob-getyouthere.jpg") },
      { label: "Reality", text: "A still from the project.", image: asset("stills/ezbob-reality.jpg") },
      { label: "Frame 01", text: "A frame from the intro.", image: asset("stills/ezbob-frame-01.jpg") },
      { label: "Frame 02", text: "A frame from the intro.", image: asset("stills/ezbob-frame-02.jpg") },
      { label: "Frame 03", text: "A frame from the intro.", image: asset("stills/ezbob-frame-03.jpg") },
      { label: "Frame 04", text: "A frame from the intro.", image: asset("stills/ezbob-frame-04.jpg") },
      { label: "Frame 05", text: "A frame from the intro.", image: asset("stills/ezbob-frame-05.jpg") },
      { label: "Social 01", text: "A social frame.", image: asset("stills/ezbob-social-01.jpg"), portrait: true },
      { label: "Social 02", text: "A social frame.", image: asset("stills/ezbob-social-02.jpg"), portrait: true },
      { label: "Social 03", text: "A social frame.", image: asset("stills/ezbob-social-03.jpg"), portrait: true },
      { label: "Social 04", text: "A social frame.", image: asset("stills/ezbob-social-04.jpg"), portrait: true },
      { label: "Social 05", text: "A social frame.", image: asset("stills/ezbob-social-05.jpg"), portrait: true },
      { label: "Social 06", text: "A social frame.", image: asset("stills/ezbob-social-06.jpg"), portrait: true },
      { label: "Social 07", text: "A social frame.", image: asset("stills/ezbob-social-07.jpg"), portrait: true },
      { label: "Social 08", text: "A social frame.", image: asset("stills/ezbob-social-08.jpg"), portrait: true },
      { label: "Social 09", text: "A social frame.", image: asset("stills/ezbob-social-09.jpg") },
    ],
  },
  {
    slug: "ds-air-raid",
    title: "DS Air Raid",
    kind: "Film",
    year: "2026",
    image: asset("stills/air-raid-frame-01.jpg"),
    thumb: asset("videos/air-raid-thumb.mp4"),
    video: asset("videos/air-raid.mp4"),
    loop: true,
    summary: "A four-second film for DS Air Raid.",
    info: [
      { label: "Length", value: "4 seconds" },
      { label: "Role", value: "Motion design" },
    ],
    contains: [
      { label: "Breakdown", text: "A breakdown of the piece.", video: asset("videos/air-raid-breakdown.mp4") },
      { label: "Frame 01", text: "A frame from the film.", image: asset("stills/air-raid-frame-01.jpg") },
      { label: "Frame 02", text: "A frame from the film.", image: asset("stills/air-raid-frame-02.jpg") },
      { label: "Frame 03", text: "A frame from the film.", image: asset("stills/air-raid-frame-03.jpg") },
      { label: "Moodboard", text: "A moodboard for the project.", image: asset("stills/air-raid-moodboard.jpg") },
    ],
  },
  {
    slug: "sabon",
    title: "SABON",
    kind: "Brand film",
    year: "2021",
    image: asset("stills/sabon-tokyo-01.jpg"),
    thumb: asset("videos/sabon-tokyo.mp4"),
    video: asset("videos/sabon-tokyo.mp4"),
    summary: "Tokyo collection for Sabon.",
    info: [
      { label: "Length", value: "20 seconds" },
      { label: "Role", value: "Motion design" },
    ],
    contains: [
      { label: "GIF 01", text: "A Tokyo collection loop.", video: asset("videos/sabon-gif-01.mp4") },
      { label: "GIF 05", text: "A Tokyo collection loop.", video: asset("videos/sabon-gif-05.mp4") },
      { label: "GIF 10", text: "A Tokyo collection loop.", video: asset("videos/sabon-gif-10.mp4") },
      { label: "GIF 12", text: "A Tokyo collection loop.", video: asset("videos/sabon-gif-12.mp4") },
      { label: "Tokyo 01", text: "A still from Tokyo collection.", image: asset("stills/sabon-tokyo-01.jpg") },
      { label: "Tokyo 02", text: "A still from Tokyo collection.", image: asset("stills/sabon-tokyo-02.jpg") },
      { label: "Tokyo 03", text: "A still from Tokyo collection.", image: asset("stills/sabon-tokyo-03.jpg") },
      { label: "Tokyo 04", text: "A still from Tokyo collection.", image: asset("stills/sabon-tokyo-04.jpg") },
      { label: "Tokyo 05", text: "A still from Tokyo collection.", image: asset("stills/sabon-tokyo-05.jpg") },
      { label: "Tokyo 06", text: "A still from Tokyo collection.", image: asset("stills/sabon-tokyo-06.jpg") },
      { label: "Tokyo 07", text: "A still from Tokyo collection.", image: asset("stills/sabon-tokyo-07.jpg") },
      { label: "Tokyo 08", text: "A still from Tokyo collection.", image: asset("stills/sabon-tokyo-08.jpg") },
      { label: "Holiday collection", text: "The holiday film.", video: asset("videos/sabon-holiday.mp4") },
      { label: "Intro", text: "A short intro.", video: asset("videos/sabon-intro.mp4") },
      { label: "Advent 01", text: "An advent calendar film.", video: asset("videos/sabon-advent-01.mp4") },
      { label: "Advent 02", text: "An advent calendar film.", video: asset("videos/sabon-advent-02.mp4") },
      { label: "Advent 03", text: "An advent calendar film.", video: asset("videos/sabon-advent-03.mp4") },
      { label: "Holiday 01", text: "A still from the holiday collection.", image: asset("stills/sabon-holiday-01.jpg") },
      { label: "Holiday 02", text: "A still from the holiday collection.", image: asset("stills/sabon-holiday-02.jpg") },
      { label: "Holiday 03", text: "A still from the holiday collection.", image: asset("stills/sabon-holiday-03.jpg") },
      { label: "Holiday 04", text: "A still from the holiday collection.", image: asset("stills/sabon-holiday-04.jpg") },
      { label: "Holiday 05", text: "A still from the holiday collection.", image: asset("stills/sabon-holiday-05.jpg") },
      { label: "Holiday 06", text: "A still from the holiday collection.", image: asset("stills/sabon-holiday-06.jpg") },
    ],
  },
  {
    slug: "xm-cyber",
    title: "XM Cyber",
    kind: "Brand film",
    year: "2022",
    image: asset("stills/xm.jpg"),
    thumb: asset("videos/xm-thumb.mp4"),
    video: asset("videos/xm.mp4"),
    summary: "A ninety-second film for XM Cyber.",
    info: [
      { label: "Length", value: "1 minute 30 seconds" },
      { label: "Role", value: "Motion design" },
    ],
    contains: [
      { label: "Mark", text: "A one-second mark.", video: asset("videos/xm-mark.mp4") },
      { label: "Still", text: "A still from the film.", image: asset("stills/xm.jpg") },
    ],
  },
  {
    slug: "offftlv-2022",
    title: "OFFFTLV 2022",
    kind: "Ident",
    year: "2022",
    image: asset("stills/offf-logo.png"),
    thumb: asset("videos/offf-preview.mp4"),
    video: asset("videos/offf.mp4"),
    loop: true,
    summary: "A logo loop for OFFF TLV 2022.",
    info: [
      { label: "Length", value: "35 seconds" },
      { label: "Role", value: "Motion design" },
    ],
    contains: [
      { label: "Social", text: "A thirty-second social cut.", video: asset("videos/offf-social.mp4") },
      { label: "Stairs", text: "A stairs loop.", video: asset("videos/offf-stairs.mp4") },
      { label: "Arrow", text: "A square loop.", video: asset("videos/offf-arrow.mp4") },
      { label: "Finger", text: "A square loop.", video: asset("videos/offf-finger.mp4") },
      { label: "Loading", text: "A square loop.", video: asset("videos/offf-loading.mp4") },
      { label: "Window", text: "A square loop.", video: asset("videos/offf-window.mp4") },
      { label: "Coffee", text: "A short loop.", video: asset("videos/offf-coffee.mp4") },
      { label: "Brain", text: "A short study.", video: asset("videos/offf-brain.mp4") },
      { label: "Logo", text: "The logo mark.", image: asset("stills/offf-logo.png") },
    ],
  },
  {
    slug: "demolition-pig",
    title: "Demolition Pig",
    kind: "Film",
    year: "2026",
    image: asset("stills/demolition-01.jpg"),
    thumb: asset("videos/demolition-thumb.mp4"),
    video: asset("videos/demolition.mp4"),
    summary: "A twenty-eight second film for Demolition Pig.",
    info: [
      { label: "Length", value: "27.5 seconds" },
      { label: "Role", value: "Motion design" },
    ],
    contains: [
      { label: "Behind the scenes", text: "Work in progress from the project.", video: asset("videos/demolition-wip.mp4") },
      { label: "Frame 01", text: "A frame from the project.", image: asset("stills/demolition-01.jpg") },
      { label: "Frame 02", text: "A frame from the project.", image: asset("stills/demolition-02.jpg") },
      { label: "Frame 02, alt", text: "A frame from the project.", image: asset("stills/demolition-02b.jpg"), portrait: true },
      { label: "Frame 03", text: "A frame from the project.", image: asset("stills/demolition-03.jpg"), portrait: true },
      { label: "Frame 04", text: "A frame from the project.", image: asset("stills/demolition-04.jpg"), portrait: true },
      { label: "Frame 05", text: "A frame from the project.", image: asset("stills/demolition-05.jpg"), portrait: true },
      { label: "Frame 06", text: "A frame from the project.", image: asset("stills/demolition-06.jpg"), portrait: true },
      { label: "Frame 07", text: "A frame from the project.", image: asset("stills/demolition-07.jpg"), portrait: true },
    ],
  },
  {
    slug: "lsports",
    title: "LSports",
    kind: "Brand film",
    year: "2023",
    image: asset("stills/lsports-cards.png"),
    thumb: asset("videos/lsports-cards.mp4"),
    video: asset("videos/lsports.mp4"),
    loop: true,
    summary: "A ten-second header for LSports.",
    info: [
      { label: "Length", value: "10 seconds" },
      { label: "Role", value: "Motion design" },
    ],
    contains: [
      { label: "Display elements", text: "The data cards used through the film.", video: asset("videos/lsports-elements.mp4") },
      { label: "Logo in", text: "The logo transition in.", video: asset("videos/lsports-logo-in.mp4") },
      { label: "Logo in 02", text: "A second version of the logo transition in.", video: asset("videos/lsports-logo-in-02.mp4") },
      { label: "Logo out", text: "The logo transition out.", video: asset("videos/lsports-logo-out.mp4") },
      { label: "Logo", text: "The logo mark.", video: asset("videos/lsports-logo.mp4") },
      { label: "Cards", text: "The card layout.", video: asset("videos/lsports-cards.mp4") },
      { label: "Social", text: "A social cut.", video: asset("videos/lsports-social.mp4") },
      { label: "Super", text: "A super over footage.", video: asset("videos/lsports-super.mp4") },
      { label: "Super, clean", text: "The same super without footage.", video: asset("videos/lsports-super-clean.mp4") },
      { label: "Still", text: "A still of the cards.", image: asset("stills/lsports-cards.png") },
    ],
  },
  {
    slug: "urban-survival",
    title: "Urban Survival",
    kind: "Brand film",
    year: "2026",
    image: asset("stills/urban-still.jpg"),
    thumb: asset("videos/urban-thumb.mp4"),
    video: asset("videos/urban.mp4"),
    summary: "A fifteen-second film for Urban Survival.",
    info: [
      { label: "Length", value: "15 seconds" },
      { label: "Role", value: "Motion design" },
    ],
    contains: [
      { label: "Vertical", text: "The 15-second film in portrait.", video: asset("videos/urban-vertical.mp4"), portrait: true },
      { label: "Earlier Christmas", text: "A 17.5-second cut.", video: asset("videos/urban-christmas.mp4") },
      {
        label: "Earlier Christmas, vertical",
        text: "The Christmas cut in portrait.",
        video: asset("videos/urban-christmas-vertical.mp4"),
        portrait: true,
      },
      { label: "UGC", text: "A 15-second UGC cut.", video: asset("videos/urban-ugc.mp4") },
      { label: "UGC, vertical", text: "The UGC cut in portrait.", video: asset("videos/urban-ugc-vertical.mp4"), portrait: true },
      { label: "Shot", text: "A still from the project.", image: asset("stills/urban-shot.jpg") },
      { label: "Still", text: "A still from the project.", image: asset("stills/urban-still.jpg") },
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
