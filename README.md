# Aman — AI & Research Portfolio

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE) [![HTML5](https://img.shields.io/badge/HTML5-Web-portfolio)](https://developer.mozilla.org/en-US/docs/Web/HTML) [![Three.js](https://img.shields.io/badge/Three.js-WebGL-black)](https://threejs.org/)

A professional, responsive portfolio showcasing my AI/ML engineering, bioinformatics research, full-stack development, academic projects and technical credentials.

[Portfolio website](https://aman-research-portfolio.aman-iit-0685.chatgpt.site) · [GitHub](https://github.com/aman13155) · [ORCID](https://orcid.org/0009-0006-9678-9449)

The published portfolio's access settings may require authorization.

## Highlights

| Section | Description |
| --- | --- |
| About | Professional background, career interests and education |
| Projects | AI/ML, bioinformatics, computer vision, RAG, web and security applications with source and demo links where available |
| Research | Research preprints, experimental summaries, project case studies and ORCID profile |
| Technical skills | Programming, data science, AI/ML, bioinformatics and software engineering |
| Certifications | Professional credentials and training |
| Career | Internships, experience and contact information |
| Résumé | Dedicated ATS-friendly HTML résumé, PDF download and print support |
| Interface | Responsive layouts, light and dark styling, and interactive motion |
| PWA | Web app manifest and service-worker support for an offline fallback and asset caching |

## Selected projects

- **Single-cell gene perturbation prediction:** attention-based gene-expression modeling and benchmark comparisons.
- **BioSeq Lab:** biological sequence analysis and database-oriented workflows.
- **FOCUS:** fetal ultrasound segmentation research and application.
- **CS Atlas:** AI-assisted study and document retrieval platform.
- **Energy-efficient wireless sensor networks:** routing research, benchmark artifacts and visualizations.
- **ToxiScan:** toxic-comment classification.
- **PDF RAG chatbot:** retrieval-augmented document question answering.
- **Karnataka tourism and other software projects:** practical web development.

Research results and preprints should be interpreted in their documented experimental settings. Preprints are not represented as peer-reviewed publications.

## Technology stack

| Layer | Technologies |
| --- | --- |
| Frontend | HTML5, CSS3, JavaScript |
| Animation and rendering | Anime.js, GSAP, Three.js |
| Development tooling | Node.js, npm, esbuild |
| Hosting | Static web hosting; Vercel configuration provided |

## Repository structure

```text
Research_Portfolio/
├── dist/                      # Ready-to-serve static website
│   ├── index.html             # Main portfolio
│   ├── resume.html            # ATS-friendly résumé
│   ├── resume-ats.css         # Résumé styling and print layout
│   ├── resume.js              # Print control
│   ├── Aman_Tarikere_Resume.pdf
│   ├── manifest.webmanifest   # PWA configuration
│   └── sw.js                  # Service worker
├── src/                       # Original source and assets
├── scripts/                   # Optional build and vendor tooling
├── package.json
├── vercel.json
├── LICENSE
└── README.md
```

The `dist/` directory also contains project case studies, stylesheets, scripts and supporting assets.

## Run locally

The website is already built. No npm installation or bundling is required to preview the published static files.

```bash
git clone https://github.com/aman13155/Research_Portfolio.git
cd Research_Portfolio
python -m http.server 8000 --directory dist
```

Visit [http://localhost:8000](http://localhost:8000).

For optional motion-library maintenance, install the development dependencies and use the repository's vendor script:

```bash
npm install
npm run vendor
```

## Deploy to Vercel

[Import the repository into Vercel](https://vercel.com/new) and use the included configuration.

| Setting | Value |
| --- | --- |
| Project name | `research-portfolio` |
| Framework preset | Other |
| Root directory | `./` |
| Install command | None |
| Build command | None |
| Output directory | `dist` |
| Production branch | `main` |

Once the Vercel project is connected to GitHub and authorized, subsequent pushes to the production branch can trigger automatic deployments.

## Résumé

The portfolio provides a dedicated, selectable-text résumé page at `dist/resume.html` and a downloadable PDF. Recruiters can read the résumé in the browser, download the PDF or use the print option to save a copy.

## License

The original software code and associated software documentation are licensed under the [MIT License](LICENSE).

Copyright © 2026 Aman.

The software license does not grant permission to reuse personal photographs, résumé content, personal information, research papers, certificates or third-party assets. Dependencies and externally linked materials remain subject to their own licenses and terms.

## Author

**Aman** — MCA graduate interested in AI/ML, bioinformatics, research and full-stack software development.

[GitHub](https://github.com/aman13155) · [LinkedIn](https://www.linkedin.com/in/aman-aa311a215/) · [ORCID](https://orcid.org/0009-0006-9678-9449)
