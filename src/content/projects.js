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
    kind: "Community challenge",
    year: "2024",
    image: asset("refs/one.jpg"),
    thumb: asset("videos/kinetic-rush-thumb.mp4"),
    video: asset("videos/kinetic-rush.mp4"),
    wide: true,
    loop: true,
    summary: [
      "My entry for Pwnisher community challenge, featuring 'Pixel War', I chose this theme since all I do is fighting pixels all day, move left or move right, in this speed or in that speed and it's all virtual - so I came up with virtual world of a game-like look and feel.",
      "The technical side was a brief template every participant has to follow it's rules and in the end the full video of the challenge is a collage of videos.",
      "Made with C4D + Redshift",
    ],
    info: [],
    contains: [
      {
        media: [
          {
            label: "Breakdown",
            video: asset("videos/kinetic-rush-breakdown.mp4"),
            portrait: true,
          },
          {
            label: "Behind the scenes",
            video: asset("videos/kinetic-rush-bts.mp4"),
          },
        ],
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
    summary: [
      "A branding showcase video for Elli-Q.",
      "\"ElliQ is specifically designed for adults ages 60 and older who live alone, or spend most of their day alone. ElliQ is a wonderful fit if you spend most of your time at home and would love some friendly companionship and encouragement to live a healthier and more independent life. Think of her as a supportive friend who is always there to cheer you on.\"",
      "In this project, my role was to create the whole 3D scenes, from modeling, rigging and animating to scene setup with lights and render. made couple of shots and the challenge was to mimic the exact behavior of the product, and also match the language to 2D elements as well.",
    ],
    info: [],
    contains: [
      {
        title: "Shots and Behind the scenes",
        gallery: true,
        media: [
          { label: "Loop", video: asset("videos/elliq-loop.mp4") },
          { label: "Shot 01", video: asset("videos/elliq-shot-01.mp4") },
          { label: "Shot 02", video: asset("videos/elliq-shot-02.mp4") },
          { label: "Shot 03", video: asset("videos/elliq-shot-03.mp4") },
          { label: "Shot 04", video: asset("videos/elliq-shot-04.mp4") },
          { label: "Shot 05", video: asset("videos/elliq-shot-05.mp4") },
          { label: "Shot 06", video: asset("videos/elliq-shot-06.mp4") },
          { label: "Preview", video: asset("videos/elliq-preview.mp4") },
          { label: "Preview 02", video: asset("videos/elliq-preview-02.mp4") },
          { label: "Still", image: asset("stills/elliq.png") },
        ],
      },
    ],
  },
  {
    slug: "fbm",
    title: "FBM",
    kind: "Film",
    year: "2026",
    image: asset("stills/fbm.jpg"),
    thumb: asset("videos/fbm-thumb.mp4"),
    video: asset("videos/fbm.mp4"),
    portrait: true,
    summary: [
      "As part of an AI video production workshop at Moon Active, we were challenged to create a short cinematic video based on an existing game, using AI-generated visuals and animation.",
      "We were provided with a game concept and a set of visual references, with the main objective of preserving the game's established art direction, character designs, and overall visual identity throughout the production.",
      "For this project, I took on a one-man-show approach, handling the entire creative process from start to finish - developing the script, establishing the visual direction, creating styleframes, and bringing everything together into a finished video.",
      "My goal was to push beyond the typical look of AI-generated content and create something that felt closer to a cinematic feature film, with a strong sense of atmosphere, storytelling, and visual continuity.",
      "It was an opportunity to explore how emerging AI technologies can become part of a creative production pipeline, while still maintaining the artistic direction and intentionality behind every frame.",
    ],
    info: [],
    contains: [
      {
        gallery: true,
        blocks: [{ wide: true, images: [{ video: asset("videos/fbm-workflow.mp4"), full: true }] }],
      },
    ],
    frames: [
      { image: asset("stills/fbm-01.jpg") },
      { image: asset("stills/fbm-02.jpg") },
      { image: asset("stills/fbm-03.jpg") },
      { image: asset("stills/fbm-04.jpg") },
      { image: asset("stills/fbm-05.jpg") },
      { image: asset("stills/fbm-06.jpg") },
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
    summary: [
      "For EZBOB, I collaborated with the branding team to help define and establish the project's visual language.",
      "The goal was to create a modern, tech-oriented identity that could adapt seamlessly across different formats and compositions.",
      "My approach was to develop a 3D-inspired visual world built around clean geometry, modular structures, and bold design elements. The result balances visual complexity with simplicity, leaving enough breathing room for each composition to feel clear, cohesive, and distinctive.",
    ],
    info: [],
    contains: [
      {
        gallery: true,
        blocks: [
          { images: [{ image: asset("stills/ezbob-actually-works.jpg") }] },
          {
            type: "grid",
            images: [
              { image: asset("stills/ezbob-social-01.jpg") },
              { image: asset("stills/ezbob-social-02.jpg") },
              { image: asset("stills/ezbob-social-03.jpg") },
              { image: asset("stills/ezbob-social-04.jpg") },
            ],
          },
          {
            type: "grid",
            images: [
              { image: asset("stills/ezbob-social-05.jpg") },
              { image: asset("stills/ezbob-social-06.jpg") },
              { image: asset("stills/ezbob-social-07.jpg") },
              { image: asset("stills/ezbob-social-08.jpg") },
            ],
          },
          { images: [{ image: asset("stills/ezbob-getyouthere.jpg") }] },
          { images: [{ image: asset("stills/ezbob-reality.jpg") }] },
          {
            type: "grid",
            images: [
              { image: asset("stills/ezbob-frame-01.jpg") },
              { image: asset("stills/ezbob-frame-02.jpg") },
              { image: asset("stills/ezbob-frame-03.jpg") },
              { image: asset("stills/ezbob-frame-04.jpg") },
            ],
          },
          { images: [{ image: asset("stills/ezbob-frame-05.jpg") }] },
          { images: [{ image: asset("stills/ezbob-social-09.jpg") }] },
        ],
      },
    ],
  },
  {
    slug: "ds-air-raid",
    title: "DS Air Raid",
    kind: "Community challenge",
    year: "2026",
    image: asset("stills/air-raid-frame-01.jpg"),
    thumb: asset("videos/air-raid-thumb.mp4"),
    video: asset("videos/air-raid.mp4"),
    loop: true,
    summary: [
      "Another community challenge by Pwnisher, and my second time taking part, following Kinetic Rush.",
      "The concept behind these challenges is to create an individual entry based on a shared set of guidelines. Each artist develops their own interpretation, and all submissions are eventually brought together into one continuous visual experience - a massive loop of different scenes and creative approaches.",
      "For this entry, I went with an Air Raid during World War II.",
      "I've always been fascinated by historical events, particularly the dramatic and intense moments that shaped them. There's something cool about capturing a moment suspended between anticipation and chaos.",
      "My goal was to recreate the tension leading up to an incoming attack - the moments before everything unfolds. I wanted to capture that cinematic atmosphere often portrayed in historical war films, where lighting, composition, environment, and sound all contribute to building suspense.",
      "Naturally, my references were heavily influenced by historical photography and cinematic depictions of WWII air raids, helping me establish the atmosphere and visual direction for the scene.",
    ],
    info: [],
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
    year: "2020–2023",
    image: asset("stills/sabon-tokyo-01.jpg"),
    thumb: asset("videos/sabon-tokyo-thumb.mp4"),
    video: asset("videos/sabon-tokyo.mp4"),
    summary: [
      "During my time at Awesome by Deloitte, we worked closely with SABON, creating social media content and exploring new ways to expand the brand's visual language.",
      "I saw an opportunity to take their existing design language further by introducing a more immersive 3D approach. I pitched the idea to my manager, suggesting we explore how 3D could elevate the presentation of their products and create richer visual experiences while staying true to the brand's identity.",
      "The approach was well received and led to multiple 3D showcases across different products and campaigns.",
      "I had the opportunity to take ownership of the entire 3D production process, from modeling and texturing to lighting, look development, and animation.",
    ],
    info: [],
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
    summary: [
      "During my time at Awesome by Deloitte, I had the opportunity to work on the branding for XMCyber.",
      "My role was to develop the brand's motion language, exploring how the existing 2D design elements could be translated into 3D, adding depth, dimension, and a stronger sense of visual presence.",
      "By introducing a 3D layer to the original design language, I helped expand its visual possibilities and bring a new dimension to the brand identity.",
      "These 3D explorations eventually evolved into key visual elements that became an integral part of the overall branding system.",
    ],
    info: [],
    contains: [
      { label: "Mark", text: "A one-second mark.", video: asset("videos/xm-mark.mp4") },
      { label: "Still", text: "A still from the film.", image: asset("stills/xm.jpg") },
    ],
  },
  {
    slug: "offftlv-2022",
    title: "OFFFTLV 2022",
    kind: "Branding ident",
    year: "2022",
    image: asset("stills/offf-logo.png"),
    thumb: asset("videos/offf.mp4"),
    video: asset("videos/offf.mp4"),
    loop: true,
    summary: [
      "During my time at Awesome by Deloitte, we had the opportunity to develop the branding for OFFFTLV 2022.",
      "The concept revolved around celebrating the everyday \"fuck-ups\" we experience as designers and creatives — turning our mistakes, frustrations, and creative mishaps into something humorous and visually engaging.",
      "As part of the motion team, we were responsible for defining the motion language and bringing the visual identity to life through animation.",
      "My contribution included developing and creating 3D elements with a distinctly 2D appearance, as well as coming up with some of the more humorous visual details, such as the infamous chopped finger.",
      "These elements added another layer of personality to the identity, enhancing its playful character and helping translate the concept into a distinctive motion-driven visual experience.",
    ],
    info: [],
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
    summary: [
      "During my time at Awesome by Deloitte, I worked on the LSPORTS project, where we collaborated to develop a distinctive visual identity rooted in sports data, statistics, and analytics.",
      "The core idea was to transform complex sports information into a clear, engaging, and recognizable visual language. Data wasn't just supporting the design - it was the foundation of it, shaping the visual direction and overall identity.",
      "Motion played a central role in bringing this language to life, turning statistics and information into dynamic visual experiences.",
      "My role involved both 3D and 2D design and animation, contributing to the development and execution of the visual language across different formats.",
    ],
    info: [],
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
    summary: [
      "At Moon Active, I was tasked with re-skinning an existing game creative, adapting its animation and visual direction to fit a new game's identity while introducing additional design elements along the way.",
      "The entire production process was built around AI-generated video. I started by developing a series of styleframes to establish the new visual direction. Once approved, I moved into generating the animated sequences using AI video tools, aiming to preserve the original animation while translating it into the new design language.",
      "One of the biggest challenges was maintaining visual consistency, character continuity, and a cohesive look throughout the entire video, especially while working within the technical limitations of generative AI.",
      "The goal was to achieve a clean, polished, and well-defined aesthetic, with a rich, feature-animation-inspired look and feel, something reminiscent of Pixar's visual quality.",
    ],
    info: [],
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
      { label: "Styleframe", text: "A line drawing for the project.", image: asset("stills/urban-styleframe.jpg") },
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
