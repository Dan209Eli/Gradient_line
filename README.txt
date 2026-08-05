GRADIENT OF A LINE — ICTD 361 IN-CLASS WEBSITE
Coordinate Geometry Group | Web Technologies for Mathematics Teachers

HOW TO OPEN
------------
Double-click index.html (or open it in Chrome/Edge/Firefox). All 6 pages
link to each other, so you can also just click through the nav bar.
No installation or server is required — it's plain HTML, CSS and JavaScript.

Recommended editor: VS Code, Notepad++, or Dreamweaver, per the assignment
brief. Do NOT open/edit this in a website builder (Wix, Canva, etc.).

FILE STRUCTURE
---------------
index.html         Home — lesson overview + live Slope Explorer
lesson.html         Lesson Content — definitions, formula, worked examples
interactive.html    GeoGebra applet, Desmos graph, YouTube video, Khan Academy links
practice.html        6 practice questions with hints + worked solutions
assessment.html     Auto-scored quiz (MCQ, True/False, Short Answer)
about.html          Lesson design notes (pedagogy) + team + department logo

css/style.css        All styling
js/slope-tool.js       Powers the draggable Slope Explorer (canvas)
js/quiz.js               Powers the auto-scored quiz on assessment.html
js/main.js              Nav menu toggle + hint/answer reveal buttons

assets/images/        Team photo placeholders (SVG)
assets/logo/           Department logo placeholder (SVG)

PHOTOS — CURRENT STATUS
-------------------------
The real department logo and 3 real group photos are now in place:

      assets/logo/ames-uew-logo.jpg   -> real AMES-UEW logo (used in every
                                          page footer + about.html)
      assets/images/team-photo-1.jpg  -> group in AMES-UEW polo shirts
      assets/images/team-photo-2.jpg  -> group dressed formally
      assets/images/team-photo-3.jpg  -> solo shot at a department event
      (all shown in the "From the field" strip on about.html)

The 5 named cards under "Meet the group" (Ruth, Obed, Emmanuel, Jerry,
Daniel) still use initials, not photos — the images supplied were group
shots, not one clear portrait per named person, so there was no reliable
way to match a face to a name. To finish these:

 1. Save a solo photo for each person as JPG/PNG.
 2. Replace (or point <img src="..."> in about.html to) these files:

      assets/images/ruth.svg      -> Ruth Nudedjitor's photo
      assets/images/obed.svg      -> Obed Agba Tetteh's photo
      assets/images/emmanuel.svg  -> Emmanuel Nuley Elorm's photo
      assets/images/jerry.svg     -> Jerry Agonga Awaafo's photo
      assets/images/daniel.svg    -> Daniel Elikplim Kakraba's photo

 3. If you swap .svg for .jpg/.png, update the matching <img src="...">
    line in about.html to the new file extension.

WHAT SATISFIES THE RUBRIC
---------------------------
- HTML structure: 6 semantic, linked pages (nav, header, footer, tables, forms)
- CSS design: custom design system (colours, type, hover states, responsive
  layout) in css/style.css
- Navigation & usability: sticky nav on every page, mobile menu, "next/back"
  page links
- Mathematical accuracy: gradient formula, worked examples and quiz answers
  double-checked
- Educational design: objectives, success criteria, core competencies,
  teaching philosophy — see index.html and about.html
- Web technology integration: GeoGebra + Desmos + YouTube (interactive.html)
- Assessment design (AfL/AaL/AoL): explained on assessment.html and about.html
- Bonus JavaScript: draggable Slope Explorer, collapsible hints, and an
  auto-scoring quiz with instant feedback
