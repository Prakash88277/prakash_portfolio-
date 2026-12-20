# Prakash Choudhary — Portfolio

Personal portfolio website showcasing AI/ML, computer vision, NLP, and full-stack software projects built with HTML, CSS, and vanilla JavaScript.

## Features

- **Minimal Dark Design** — Editorial typography (`Cormorant Garamond`, `Inter`, `JetBrains Mono`), subtle grain texture, and parallax watermark.
- **Smooth Navigation & Scroll-Spy** — Sticky header with active section highlighting that updates on click, scroll, and URL hash changes.
- **Highlights Strip** — Animated count-up metrics for CGPA, model accuracy, hackathon recognition, and LeetCode progress.
- **Interactive Project Modals** — Clicking **View Details** on any project opens an accessible popup modal with tech stack tags, overview, key highlights, and a direct GitHub link.
- **Core Capabilities** — Organized horizontal rows grouping skills across AI & ML, Development, and Data & DevOps.
- **Responsive & Accessible** — Mobile navigation drawer, keyboard (`Escape`) modal dismissal, and `prefers-reduced-motion` support.

## Featured Projects

| Project | Stack | Repository |
| --- | --- | --- |
| **AI Plant Disease Detection** | TensorFlow, FastAPI, OpenCV | [Plants-Disease-detection](https://github.com/Prakash88277/Plants-Disease-detection) |
| **AI Resume & Cover Letter Generator** | Python, Gemini API, React, NLP | [AI_Resume_and_Cover_Letter_Generator](https://github.com/Prakash88277/AI_Resume_and_Cover_Letter_Generator) |
| **Resume-Based Job Recommendation** | Python, N8N, REST API | [FusionAI](https://github.com/Prakash88277/FusionAI) |

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── static.yml   # GitHub Pages deployment workflow
├── index.html           # Main portfolio page and project modal markup
├── styles.css           # Styling, layout, responsive rules, and animations
├── script.js            # Animations, scroll-spy navigation, and modal logic
└── README.md
```

## Run Locally

No build step or dependencies are required.

1. Clone the repository:
   ```bash
   git clone https://github.com/Prakash88277/prakash_portfolio-.git
   cd prakash_portfolio-
   ```
2. Open `index.html` directly in your browser (or run it with a local server such as the VS Code **Live Server** extension).

## Deployment

This repository includes a GitHub Actions workflow ([`.github/workflows/static.yml`](.github/workflows/static.yml)) to deploy the static site to **GitHub Pages** on pushes to `main` or manual dispatch.

To enable deployment, go to **Settings → Pages** and set **Source** to **GitHub Actions**.

## Contact

- **GitHub:** [github.com/Prakash88277](https://github.com/Prakash88277)
- **LinkedIn:** [linkedin.com/in/prakash88277](https://linkedin.com/in/prakash88277)
- **Email:** [choudharyjiprakash@gmail.com](mailto:choudharyjiprakash@gmail.com)
