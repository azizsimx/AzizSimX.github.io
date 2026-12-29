# AzizSimX — Abdul Aziz Mandal

**Personal academic website · [azizsimx.github.io](https://azizsimx.github.io/)**

I am a PhD research scholar (Senior Research Fellow) in Computational (Bio)Physical Chemistry at the
[S. N. Bose National Centre for Basic Sciences (SNBNCBS)](https://www.bose.res.in/), Kolkata, working with Prof. Ranjit Biswas.
My research uses atomistic molecular dynamics (MD) simulations, enhanced sampling and machine learning to understand
how peptides and proteins aggregate (amyloid self-assembly) and how small molecules can inhibit it.

## What's on the website

| Page | Contents |
|---|---|
| **Home** | Introduction, latest news, key figures, selected work (paper, DMG Store, web apps) and an animated “What I do” overview |
| **About** | Background, education, awards, fellowships and conferences |
| **Research** | Research themes, a featured project summary and live 3D protein views (3Dmol.js) |
| **Publications** | Journal articles, preprints and conference posters, with one-click APA / BibTeX citations |
| **Scientific Tools** | My own free apps: DMG Store (a Mac app store) and web apps for MD set-up, structure viewing, unit conversion and figure colours |
| **Resources** | A curated list of MD software, tutorials and databases, grouped by task |
| **People & Collaborations** | PhD supervisor, research mentor, lab members and collaborators |
| **Contact** | Address, email and profiles |

## Web apps

Free, browser-based tools for molecular simulation and scientific figures. Nothing to install.

- **[MD Protocol Wizard](https://azizsimx.github.io/MD%20Protocol%20Wizard.html)**: simulation set-up for GROMACS and AMBER, from a raw PDB through topology, solvation, minimisation, NVT/NPT equilibration and production to analysis.
- **[VAMD](https://azizsimx.github.io/vamd.html)**: visual analysis of MD; view PDB, SDF, MOL2 and XYZ structures and multi-model trajectories in the browser.
- **[Scientific Unit Converter](https://azizsimx.github.io/Scientific%20Unit%20Converter.html)**: everyday MD quantities with exact SI definitions and CODATA 2018 constants (k<sub>B</sub>T, box volumes, molecules for a target concentration).
- **[VIBGYOR Color Studio](https://azizsimx.github.io/VIBGYOR.html)**: a colour library for manuscript figures, graded for contrast, with colour-blind previews and export to matplotlib, VMD, PyMOL, ChimeraX, CSS or JSON.
- **[Figure Palette Lab](https://azizsimx.github.io/Palette_Lab.html)**: colour-blind-safe palettes and colormaps for plots, energy maps and contact maps.

## Selected publication

Mandal, A. A.; Mitra, S.; Chakrabarty, S.; Biswas, R. Mechanistic Role of Different Functional Groups in Inhibiting
Tryptophan Self-Assembly: Comparison between Aromatic and Nonaromatic Hydroxyl Moiety-Rich Chemical Compounds.
*J. Phys. Chem. B* **2026**, *130* (35), 8794–8804. [doi:10.1021/acs.jpcb.6c03238](https://doi.org/10.1021/acs.jpcb.6c03238)

## Profiles

[Google Scholar](https://scholar.google.com/citations?user=kKbvQUEAAAAJ&hl=en) ·
[ORCID](https://orcid.org/0009-0007-1778-5261) ·
[ResearchGate](https://www.researchgate.net/profile/Abdul-Mandal) ·
[LinkedIn](https://www.linkedin.com/in/abdul-aziz-mandal-804a48206) ·
[GitHub](https://github.com/AzizSimX) ·
[X](https://x.com/abdulazizmandal/)

**Email:** abdulazizcaluniv@gmail.com · abdulaziz.mandal@bose.res.in

## How this site is built

Plain HTML, CSS and JavaScript on GitHub Pages: no framework and no build step.

| File | What it does |
|---|---|
| `content.js` | **All the text**: Home (hero, highlights, selected work, “What I do”), news, publications, education, people, apps, resources. Edit this to update the site. |
| `index.html` | Page structure, plus a ready-made copy of `content.js` for search engines and AI tools that don't run JavaScript |
| `app.js` | Builds each section from `content.js`, plus page navigation, citations and filters |
| `style.css`, `future.css` | The look (dark and light themes) |
| `future.js` | The animated molecular background |
| `home.css`, `home.js` | The Home page layout and its effects (stacking cards, animations, counting figures) |
| `404.html`, `sitemap.xml`, `robots.txt` | Not-found page and files for search engines |

## License

The website code is released under the MIT License (see `LICENSE`).
The text, photos, CV and publications are © Abdul Aziz Mandal and are not covered by that licence.
