/* =====================================================================
   content.js — ALL EDITABLE CONTENT OF THE WEBSITE LIVES HERE
   ---------------------------------------------------------------------
   • To ADD an item: copy one { ... } block, paste it, edit the text.
   • To REMOVE an item: delete its { ... } block (and its comma).
   • Order on the page = order in the list.
   • Text may contain simple HTML (e.g. <strong>, <br>, &amp;).
   ===================================================================== */

const SITE = {

  me: 'Abdul Aziz Mandal',           // your name is auto-bolded in publication author lists

  /* =================== HOME PAGE =================== */
  // The big introduction at the top of the Home page (your original Home text)
  hero: {
    eyebrow: 'Computational (Bio)physical Chemistry · SNBNCBS · Est. 2023',
    title: 'Decode Life <br>at the <br>Molecular Level',
    name: 'Abdul Aziz Mandal — Research Scholar',
    desc: 'Working at the intersection of computational (bio)physical chemistry, biophysics and machine learning (ML) to unravel molecular aggregation pathways and interactions in complex biological systems at S. N. Bose National Centre for Basic Sciences, Kolkata.',
    buttons: [ ['About Me', '#about'], ['Explore Research', '#research'], ['Publications &amp; Preprints', '#publications'] ],   // [label, link]
    cv: ['⤓ Download CV', 'AAM.pdf'],
    chips: [ 'PhD Scholar, S. N. Bose National Centre for Basic Sciences', 'Kolkata, India', 'MD Simulation · ML · Enhanced Sampling' ],   // under the photo
    photo: 'aziz_cutout.webp',                           // photo with a see-through background
    photoSet: 'aziz_cutout_560.webp 560w, aziz_cutout_700.webp 700w, aziz_cutout.webp 900w'   // smaller copies for phones
  },

  // The row of key facts at the bottom of the introduction: [big value, small label]
  highlights: [
    ['JPCB 2026',   'First-author paper'],
    ['Best Poster', 'Award · 2026'],
    ['3',           'Talks & posters'],
    ['6',           'Free apps & tools']
  ],

  // "Selected work": a short list of your best work, each with a picture (480 × 300) and a link
  // icon: paper | store | flask | palette | cube | chart · link: a page of this site (#research …) or a web address
  featured: [
    { icon: 'paper',   title: 'Tryptophan Self-Assembly', thumb: 'thumb_trp.webp',
      desc: 'Why aromatic rings, not hydroxyl groups, make tannic acid a strong inhibitor. Published in J. Phys. Chem. B.', link: '#research' },
    { icon: 'store',   title: 'DMG Store', thumb: 'thumb_dmgstore.webp',
      desc: 'A free app store for the Mac: about 3,900 open-source apps, including GROMACS, PyMOL and MDAnalysis, each installed with one button.', link: 'https://github.com/azizsimx/DMG-Store' },
    { icon: 'flask',   title: 'MD Protocol Wizard', thumb: 'thumb_mdwizard.webp',
      desc: 'Every command and input file for a GROMACS or AMBER run, from a raw PDB to analysis.', link: 'MD Protocol Wizard.html' },
    { icon: 'palette', title: 'Figure Palette Lab', thumb: 'thumb_palette.webp',
      desc: 'Check a whole figure for colour-blind readers, then export it at 600 dpi.', link: 'Palette_Lab.html' }
  ],

  // "What I do": the numbered cards that stack as you scroll · art: aggregation | pmf | ml
  whatIDo: [
    { kicker: 'Simulation', title: 'Molecular Dynamics of Aggregation', art: 'aggregation', points: [
      'Atomistic MD of disease-linked peptide and protein aggregation',
      'How small organic molecules and metal ions modulate self-assembly',
      'Solvation and water-mediated interactions along aggregation pathways',
      'GROMACS, AMBER, MDAnalysis and VMD, with analysis in Python' ] },
    { kicker: 'Mechanism', title: 'Binding &amp; Free Energy', art: 'pmf', points: [
      'Protein–ligand and inhibitor–peptide interactions',
      'Free-energy profiles from umbrella sampling and WHAM',
      'Lifetimes of π–π stacking and hydrogen bonds',
      'Published: the functional groups that stop tryptophan self-assembly' ] },
    { kicker: 'Learning', title: 'Machine Learning &amp; Enhanced Sampling', art: 'ml', points: [
      'Machine-learning-based molecular potentials (DeePMD)',
      'Metadynamics, replica exchange and OPES with PLUMED',
      'Simulation descriptors to screen better inhibitors',
      'Free browser tools that speed up everyday MD work' ] }
  ],

  /* ---------- Social links (About sidebar + Contact page) ---------- */
  // icon: github | linkedin | x | scholar | researchgate | orcid
  // contactOnly: true → shown only on the Contact page
  social: [
    { icon: 'github',       label: 'GitHub',         url: 'https://github.com/AzizSimX' },
    { icon: 'linkedin',     label: 'LinkedIn',       url: 'https://www.linkedin.com/in/abdul-aziz-mandal-804a48206' },
    { icon: 'x',            label: 'X (Twitter)',    url: 'https://x.com/abdulazizmandal/', contactOnly: true },
    { icon: 'scholar',      label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=kKbvQUEAAAAJ&hl=en' },
    { icon: 'researchgate', label: 'ResearchGate',   url: 'https://www.researchgate.net/profile/Abdul-Mandal' },
    { icon: 'orcid',        label: 'ORCID',          url: 'https://orcid.org/0009-0007-1778-5261' }
  ],

  /* ---------- Latest news (Home page) — newest first, shown one at a time ---------- */
  // page: opens a section of this site (home, about, research, publications, tools, resources, team, collaborators, contact)
  // link: opens a web address instead
  news: [
    { date: 'Dec 2026', text: 'DMG Store: a free Mac app store with about 3,900 open-source apps', link: 'https://github.com/azizsimx/DMG-Store' },
    { date: 'Dec 2026', text: 'Scientific Tools: DMG Store and 5 free web apps for MD and figures', page: 'tools' },
    { date: 'Oct 2026', text: 'Poster at Frontier of Physical Chemistry (FPC 2026), SNBNCBS', page: 'publications' },
    { date: 'Sep 2026', text: 'Best Poster Award at IEM, Gurukul Campus', page: 'about' },
    { date: 'Aug 2026', text: 'First-author paper published in J. Phys. Chem. B', link: 'https://doi.org/10.1021/acs.jpcb.6c03238' },
    { date: 'Mar 2026', text: 'Oral talk at BOSE FEST 2026', page: 'about' }
  ],

  /* =================== ABOUT PAGE =================== */
  snapshots: [
    { icon: '◉', label: 'Current Focus',    title: 'Amyloid Aggregation', desc: 'Molecular mechanisms of disease-linked peptide and protein aggregation.' },
    { icon: '⌬', label: 'Core Method',      title: 'Molecular Dynamics',  desc: 'Atomistic simulations for studying molecular interactions, thermodynamics, and kinetics.' },
    { icon: '✦', label: 'Expanding Toward', title: 'AI / ML &amp; Enhanced Sampling', desc: 'Machine-learning potentials and advanced sampling approaches for complex biological systems.' }
  ],

  interests: ['Amyloid Aggregation', 'Molecular Dynamics', 'Free Energy Methods', 'Machine Learning / AI',
              'Enhanced Sampling', 'Small Molecule Inhibition', 'Biophysics'],

  // from = start year, to = completion year (shown bold); current: true → highlighted + CURRENT badge
  // details: optional list of [label, value]; cards without details are shown compact
  education: [
    { from: '2023', to: 'Present', current: true, level: 'Doctoral Research',
      degree: 'Ph.D. in Computational (Bio)Physical Chemistry',
      institution: 'S. N. Bose National Centre for Basic Sciences, Kolkata',
      affiliation: 'Affiliation: Jadavpur University',
      details: [
        ['Supervisor', 'Prof. Ranjit Biswas'],
        ['Research Focus', 'Molecular Thermodynamics and Kinetics of Some Disease-linked Peptide and Protein Aggregation Processes: Modulation by Small Organic Molecules and Metal Ions.']
      ] },
    { from: '2020', to: '2022', level: 'Postgraduate', degree: 'M.Sc. in Chemistry',
      institution: 'University of Calcutta, Kolkata', affiliation: 'Campus: Rajabazar Science College',
      details: [
        ['Specialization', 'Physical Chemistry'],
        ['Supervisor', 'Prof. Swapan Chakrabarti'],
        ['Project', 'Quantum Cryptography: An IBMQ Experience']
      ] },
    { from: '2017', to: '2020', level: 'Undergraduate', degree: 'B.Sc. in Chemistry (Hons.)',
      institution: 'Maulana Azad College, Kolkata', affiliation: 'Affiliation: University of Calcutta' },
    { from: '2016', to: '2017', level: 'Higher Secondary', degree: 'Higher Secondary Education',
      institution: 'Tapan High School, Tapan', affiliation: 'Affiliation: WBCHSE' },
    { from: '2014', to: '2015', level: 'Secondary', degree: 'Secondary Education',
      institution: 'Tapan High School, Tapan', affiliation: 'Affiliation: WBBSE' }
  ],

  // newest first
  awards: [
    { year: '2026', type: 'Award',         title: 'Best Poster Award',   desc: 'Awarded at Frontier Research in Basic Sciences and Development of Advanced Technologies in India (IEM, Gurukul Campus) for work on inhibiting tryptophan self-assembly.' },
    { year: '2023', type: 'Fellowship',    title: 'INSPIRE Fellowship',  desc: 'Awarded Junior Research Fellowship (JRF) for doctoral studies at SNBNCBS, Kolkata.' },
    { year: '2017', type: 'Scholarship',   title: 'INSPIRE Scholarship', desc: 'Awarded for ranking among the top 1% of students in the Higher Secondary Examination, West Bengal.' }
    // A course certificate is not an honour, so it is hidden here. To show it again, remove the // in front of the next line
    // (and put a comma after the line above):
    // { year: '2025', type: 'Certification', title: 'Python Bootcamp', desc: 'The Complete Python Bootcamp — From Zero to Hero, Udemy course.' }
  ],

  // award: optional text → gold card + 🏆 badge · newest first
  conferences: [
    { day: '30', month: 'OCT', year: '2026', type: 'Poster Presentation', event: 'Frontier of Physical Chemistry (FPC 2026)',
      title: 'Mechanistic Role of Different Functional Groups in Inhibiting Tryptophan Self-Assembly: Comparison between Aromatic and Nonaromatic Hydroxyl Moiety-Rich Chemical Compounds',
      location: 'SNBNCBS' },
    { day: '13', month: 'SEP', year: '2026', type: 'Poster Presentation', award: 'Best Poster Award',
      event: 'Frontier Research in Basic Sciences and Development of Advanced Technologies in India',
      title: 'ট্রিপটোফ্যান স্ব-সংযোজন প্রতিরোধে বিভিন্ন কার্যকরী গ্রুপের প্রক্রিয়াগত ভূমিকা:অ্যারোম্যাটিক ও নন-অ্যারোম্যাটিক হাইড্রক্সিল-সমৃদ্ধ যৌগের তুলনামূলক অধ্যয়ন (Mechanistic Role of Different Functional Groups in Inhibiting Tryptophan Self-Assembly: Comparison between Aromatic and Nonaromatic Hydroxyl Moiety-Rich Chemical Compounds)',
      location: 'IEM, Gurukul Campus' },
    { day: '24', month: 'MAR', year: '2026', type: 'Oral Presentation', event: 'BOSE FEST 2026',
      title: 'Molecular Dynamics Unravel Tannic Acid-Mediated Inhibition of Tryptophan Amyloid Aggregation: A Comparative Efficacy with Polyols.',
      location: 'SNBNCBS' }
  ],

  /* =================== RESEARCH PAGE =================== */
  // Selected Research: a short summary card per finished project (newest first). Only title is required.
  //   summary: 1–2 sentences · figure: image file in the repo · stats: [big number, short label]
  //   method / methods / next: go in the small "How it was done" panel, closed by default
  //   outputs: [button label, link] — a link that starts with # opens that page of this site (#about …)
  projects: [
    { kicker: 'Published · J. Phys. Chem. B · 2026',
      title: 'What Stops Tryptophan from Self-Assembling: <span>Aromatic Rings or Hydroxyl Groups?</span>',
      summary: 'Tannic acid carries both aromatic rings and hydroxyl groups. Our simulations show the rings do the work: long-lived π–π stacking keeps tryptophan as monomers, while OH-only polyols (sorbitol, mannitol) fall short even at ten molecules per tannic acid.',
      figure: 'research_trp_ta.webp', figureW: 1400, figureH: 450,
      figureAlt: 'Schematic: a tryptophan oligomer meets one of two inhibitors. Tannic acid, which has aromatic rings and OH groups, gives strong inhibition and mostly tryptophan monomers. Polyols, which have OH groups only, give weak inhibition and the oligomers persist.',
      stats: [
        ['~50% <small>vs</small> ~6%', 'Tryptophan monomers with tannic acid vs without'],
        ['1.36 ns <small>vs</small> 39 ps', 'π–π stacking vs H-bond lifetime'],
        ['≈ −4.5 <small>kcal/mol</small>', 'Binding well (PMF) for tannic acid only']
      ],
      method: 'All-atom MD of 24 tryptophan with one tannic acid or 1–10 sorbitol / mannitol molecules, 500 ns × 3 replicas each, plus umbrella-sampling free-energy profiles.',
      methods: ['GROMACS 2022.5', 'GAFF + RESP', 'TIP3P water', 'Umbrella sampling + WHAM'],
      next: 'Use the binding well and the π–π lifetime as descriptors to screen new inhibitors by their functional groups.',
      outputs: [
        ['Read the Paper', 'https://doi.org/10.1021/acs.jpcb.6c03238'],
        ['Poster PDF', 'AAM_FPC2026.pdf'],
        ['🏆 Best Poster Award', '#about']
      ] }
  ],

  // icon = inner SVG (24×24 viewBox). Numbers 01, 02… are added automatically.
  research: [
    { label: 'Molecular Aggregation', title: 'Amyloid Aggregation', sub: '&amp; Inhibition',
      desc: 'Investigating molecular pathways associated with disease-linked peptide and protein aggregation and understanding how small organic molecules and metal ions modulate these processes using atomistic molecular dynamics simulations.',
      tags: ['Amyloids', 'Aggregation', 'Inhibition'],
      icon: '<circle cx="6" cy="7" r="2.2"/><circle cx="12" cy="5" r="2.2"/><circle cx="18" cy="8" r="2.2"/><circle cx="8" cy="15" r="2.2"/><circle cx="15" cy="17" r="2.2"/><path d="M8 6.4l1.8-.7"/><path d="M14 5.8l2.1 1.1"/><path d="M7 9l1 3.8"/><path d="M10 14.8l2.8 1.2"/><path d="M17.3 10l-1.5 4.8"/>' },
    { label: 'Emerging Methods', title: 'Machine Learning', sub: '&amp; Enhanced Sampling',
      desc: 'Developing expertise in machine-learning-based molecular potentials and advanced sampling approaches such as metadynamics, replica-exchange methods, and OPES to explore configurational spaces beyond conventional molecular dynamics timescales.',
      tags: ['AI / ML', 'Metadynamics', 'OPES'],
      icon: '<rect x="7" y="7" width="10" height="10" rx="2"/><circle cx="10" cy="10" r="1"/><circle cx="14" cy="10" r="1"/><circle cx="12" cy="14" r="1"/><path d="M10 10l2 4 2-4"/><path d="M9 3v4M15 3v4"/><path d="M9 17v4M15 17v4"/><path d="M3 9h4M3 15h4"/><path d="M17 9h4M17 15h4"/>' },
    { label: 'Molecular Environment', title: 'Solvation', sub: '&amp; Hydration',
      desc: 'Exploring how hydration structure, solvent dynamics, and water-mediated interactions influence biomolecular stability, aggregation pathways, and small-molecule recognition.',
      tags: ['Hydration', 'Solvation', 'Water Dynamics'],
      icon: '<path d="M12 2.8S6.5 9.2 6.5 14a5.5 5.5 0 0 0 11 0C17.5 9.2 12 2.8 12 2.8z"/><path d="M9 14.2c.3 1.6 1.3 2.5 3 2.8"/><circle cx="18.5" cy="5" r="1.3"/><circle cx="4.5" cy="9" r="1.3"/>' },
    { label: 'Molecular Recognition', title: 'Protein–Ligand', sub: 'Interactions',
      desc: 'Characterising interactions between small organic molecules and aggregation-prone biomolecules through molecular docking, molecular dynamics, structural analysis, and free-energy-based approaches.',
      tags: ['Binding', 'Docking', 'MD Simulation'],
      icon: '<path d="M7 4l4 2.3v4.6L7 13.2 3 10.9V6.3L7 4z"/><path d="M17 10.8l4 2.3v4.6L17 20l-4-2.3v-4.6l4-2.3z"/><path d="M10.5 10.5l3 3"/><circle cx="12" cy="12" r="1.2"/>' },
    /* Hidden to match the GitHub README — to show it again, delete this line and the "end hidden" line below
    { label: 'Conformational Ensembles', title: 'Intrinsically Disordered', sub: 'Proteins',
      desc: 'Investigating heterogeneous conformational ensembles, intermolecular contacts, and aggregation propensities of intrinsically disordered peptides and protein regions using all-atom simulations.',
      tags: ['IDPs', 'Ensembles', 'Biophysics'],
      icon: '<path d="M3 7 C6 2, 8 12, 11 8 S15 5, 16 10 S18 18, 21 14"/><circle cx="3" cy="7" r="1.4"/><circle cx="8" cy="8" r="1.4"/><circle cx="13" cy="7" r="1.4"/><circle cx="17" cy="13" r="1.4"/><circle cx="21" cy="14" r="1.4"/>' },
    end hidden */
    { label: 'Statistical Mechanics', title: 'Free Energy', sub: 'Methods',
      desc: 'Learning and applying umbrella sampling, metadynamics, thermodynamic integration, and reweighting approaches to characterise conformational free-energy landscapes and molecular association processes.',
      tags: ['PMF', 'Umbrella Sampling', 'MBAR'],
      icon: '<path d="M4 19V5"/><path d="M4 19h16"/><path d="M6 16 C8 14, 8.5 7, 11 7 C13.5 7, 13.8 16, 16 16 C18 16, 18.5 11, 20 9"/><circle cx="11" cy="7" r="1.2"/><circle cx="16" cy="16" r="1.2"/>' }
  ],

  // symbol: short text, or svg: inner SVG (24×24). small: true → smaller symbol text
  tools: [
    { symbol: 'G',  name: 'GROMACS',  info: 'Molecular Dynamics' },
    { symbol: 'A',  name: 'AMBER',    info: 'MD Simulation' },
    { symbol: '&lt;/&gt;', small: true, name: 'Python', info: 'Scientific Computing' },
    { symbol: 'J',  name: 'Julia',    info: 'Scientific Computing' },
    { symbol: 'MD', name: 'MDAnalysis', info: 'Trajectory Analysis' },
    { svg: '<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="9" ry="4"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(60 12 12)"/>', name: 'VMD', info: 'Visualization' },
    { symbol: 'P',  name: 'PLUMED',   info: 'Enhanced Sampling' },
    { svg: '<circle cx="6" cy="12" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="18" cy="12" r="2"/><circle cx="12" cy="18" r="2"/><path d="M7.5 10.5l3-3"/><path d="M13.5 7.5l3 3"/><path d="M16.5 13.5l-3 3"/><path d="M10.5 16.5l-3-3"/>', name: 'DeePMD', info: 'Machine Learning' },
    { symbol: 'AD', name: 'AutoDock', info: 'Molecular Docking' },
    { symbol: 'N',  name: 'NumPy / SciPy', info: 'Data Analysis' }
  ],

  /* =================== PUBLICATIONS PAGE =================== */
  // category: journal | upcoming | preprints | conference   (matches the filter buttons)
  // badge: amber tag · journal: violet tag · award: gold 🏆 tag   (all optional)
  // highlight: second part of the title in colour · translation: smaller second line (optional)
  // Cite button: journal articles and preprints whose link is a doi.org address get one automatically
  //   (APA + BibTeX made from the fields below; add  cite: false  to hide it)
  publications: [
    { category: 'journal', day: '24', month: 'AUG', year: '2026',   // the big date = published online
      badge: '★ First Author', journal: 'J. Phys. Chem. B',
      title: 'Mechanistic Role of Different Functional Groups in Inhibiting Tryptophan Self-Assembly:',
      highlight: 'Comparison between Aromatic and Nonaromatic Hydroxyl Moiety-Rich Chemical Compounds',
      authors: ['Abdul Aziz Mandal', 'Sudipta Mitra', 'Suman Chakrabarty', 'Ranjit Biswas*'],
      venue: 'The Journal of Physical Chemistry B', details: '130(35) : 8794-8804',
      link: 'https://doi.org/10.1021/acs.jpcb.6c03238', linkLabel: 'View Publication',
      // summary: 2–3 plain-language sentences shown under the authors · topics: small keyword chips (both optional)
      //summary: 'Tryptophan self-assembly is linked to neurodegenerative disorders such as hypertryptophanemia. Using molecular dynamics simulations, we compared tannic acid, which carries both aromatic rings and many hydroxyl groups, with the polyols sorbitol and mannitol, which carry only hydroxyl groups. Tannic acid inhibits tryptophan self-assembly more effectively, mainly through long-lived π–π stacking rather than hydrogen bonding, which shows that aromatic rings are key to blocking the early stages of tryptophan oligomerization.',
      topics: ['MD Simulation', 'Tryptophan Self-Assembly', 'Aggregation Inhibition', 'π–π Stacking'] },
    { category: 'conference', day: '30', month: 'OCT', year: '2026',
      badge: 'Poster Presentation',
      title: 'Mechanistic Role of Different Functional Groups in Inhibiting Tryptophan Self-Assembly: Comparison between Aromatic and Nonaromatic Hydroxyl Moiety-Rich Chemical Compounds',
      authors: ['Abdul Aziz Mandal*', 'Sudipta Mitra', 'Suman Chakrabarty', 'Ranjit Biswas'],
      venue: 'Frontier of Physical Chemistry (FPC 2026)', details: 'SNBNCBS',
      link: 'AAM_FPC2026.pdf', linkLabel: 'View Poster PDF' },
    { category: 'conference', day: '13', month: 'SEP', year: '2026',
      badge: 'Poster Presentation', award: 'Best Poster Award',
      title: 'ট্রিপটোফ্যান স্ব-সংযোজন প্রতিরোধে বিভিন্ন কার্যকরী গ্রুপের প্রক্রিয়াগত ভূমিকা: অ্যারোম্যাটিক ও নন-অ্যারোম্যাটিক হাইড্রক্সিল-সমৃদ্ধ যৌগের তুলনামূলক অধ্যয়ন',
      translation: '(Mechanistic Role of Different Functional Groups in Inhibiting Tryptophan Self-Assembly: Comparison between Aromatic and Nonaromatic Hydroxyl Moiety-Rich Chemical Compounds)',
      authors: ['Abdul Aziz Mandal*', 'Sudipta Mitra', 'Suman Chakrabarty', 'Ranjit Biswas'],
      venue: 'Frontier Research in Basic Sciences and Development of Advanced Technologies in India', details: 'IEM, Gurukul Campus',
      link: 'AAM_A0_Bengali_TRP_Poster.pdf', linkLabel: 'View Poster PDF' }
  ],

  /* =================== TEAM PAGE =================== */
  // wide: true → full-width card (photo left, text right). link is optional.
  team: [
    { wide: true, photo: 'pic_git.webp', name: 'Abdul Aziz Mandal', role: 'PhD Scholar',
      desc: 'PhD student working on Computational (Bio)physical Chemistry.',
      link: 'https://github.com/AzizSimX', linkLabel: 'Visit Me →' },
    { photo: 'pic_Ranjit-Sir_git.jpg.webp', name: 'Prof. Ranjit Biswas', role: 'PhD Supervisor',
      desc: 'Professor at S. N. Bose National Centre for Basic Sciences. Research interests span ultrafast spectroscopy, ionic liquids, and biophysical chemistry of complex systems.',
      link: 'https://pccplab.yolasite.com', linkLabel: 'Lab Website →' },
    { photo: 'pic_sumansir_git.webp', name: 'Prof. Suman Chakrabarty', role: 'Research Mentor',
      desc: 'Guiding on research direction and simulation methodology.',
      link: 'https://www.teamsuman.org', linkLabel: 'Lab Website →' },
    { photo: 'Pic_Sudipta-Sir_git.jpg.webp', name: 'Dr. Sudipta Mitra', role: 'Senior Lab Member',
      desc: 'Senior lab member providing methodological guidance.' }
  ],

  /* =================== SOFTWARE & TUTORIALS PAGE =================== */
  myApps: [

    { name: 'DMG Store', tag: 'Mac App · Open Source', icon: 'dmgstore_icon.webp', subtitle: 'A Free App Store for the Mac',
      desc: 'About 3,900 free apps in one place: press Get and the app is checked and installed in Applications, with updates on one page. It also carries simulation tools such as GROMACS, OpenMM, PyMOL and MDAnalysis. For Apple-silicon Macs with macOS 13 or newer; MIT licence.',
      url: 'https://github.com/azizsimx/DMG-Store/releases/latest', button: 'Download for Mac',
      links: [['View on GitHub', 'https://github.com/azizsimx/DMG-Store']] },

    { name: 'MD Protocol Wizard', subtitle: 'Simulation Set-up for GROMACS &amp; AMBER',
      desc: 'Commands and input files for every stage, from a raw PDB through topology, solvation, minimisation, NVT/NPT equilibration and production to analysis. Change one setting and every command, .mdp and mdin file rewrites itself; copy the whole pipeline as one bash script.',
      url: 'MD Protocol Wizard.html', button: 'Open MD Wizard' },
    { name: 'VAMD', subtitle: 'Visual Analysis of Molecular Dynamics',
      desc: 'A browser-based structure &amp; trajectory viewer: fetch any PDB ID or load PDB, SDF, MOL2 and XYZ files, view as cartoon, surface or ball-and-stick, play multi-model trajectories, measure distances and export PNGs — no install.',
      url: 'vamd.html', button: 'Open VAMD' },
    { name: 'Scientific Unit Converter', subtitle: 'Unit Conversion for Molecular Dynamics',
      desc: 'Everyday MD quantities with exact SI definitions and CODATA 2018 constants: k<sub>B</sub>T at any temperature, box volumes, molecules or ions for a target concentration, and ΔG° ⇄ K<sub>d</sub>.',
      url: 'Scientific Unit Converter.html', button: 'Open Unit Converter' },
    { name: 'VIBGYOR Color Studio', subtitle: 'Step 1 · Pick Your Colours',
      desc: 'A colour library for choosing individual colours. Browse every shade in rainbow order, each graded A / B / C for contrast on white, see it as colour-blind and grayscale readers would, then export your picks to matplotlib, VMD, PyMOL, ChimeraX, CSS or JSON.',
      url: 'VIBGYOR.html', button: 'Open Color Studio' },
    { name: 'Figure Palette Lab', subtitle: 'Step 2 · Check the Whole Figure',
      desc: 'A checker for a finished plot. Give each data series a colour, watch a live figure preview, and let the publication check flag any two series that clash for colour-blind readers and fix them. Adds viridis / cividis-style colormaps for energy and contact maps; export SVG or 600-dpi PNG.',
      url: 'Palette_Lab.html', button: 'Open Palette Lab' }
  ],

  // links: list of [button text, url]
  // External resources are shown in these groups, in this order (each resource's group: must match one of them)
  resourceGroups: ['MD Engines &amp; Tutorials', 'System Setup &amp; Force Fields', 'Analysis, Sampling &amp; Free Energy',
                   'Structures &amp; Protein Prediction', 'Writing &amp; Science News'],
  resources: [
    { group: 'MD Engines &amp; Tutorials', tag: 'MD Simulations', title: 'GROMACS Tutorials', desc: 'Step-by-step molecular dynamics tutorials for beginners and advanced users.', links: [['Open Resource', 'http://www.mdtutorials.com/gmx/']] },
    { group: 'MD Engines &amp; Tutorials', tag: 'MD Simulations', title: 'AmberTools Tutorials', desc: 'Amber is a suite of biomolecular simulation programs.', links: [['Open Resource', 'https://ambermd.org/tutorials/']] },
    { group: 'MD Engines &amp; Tutorials', tag: 'MD Simulations', title: 'LAMMPS Tutorials', desc: 'Official tutorials, examples, and user guides for molecular dynamics simulations using LAMMPS.', links: [['Open Resource', 'https://docs.lammps.org/']] },
    { group: 'MD Engines &amp; Tutorials', tag: 'MD Simulations', title: 'OpenMM Tutorials', desc: 'Step-by-step molecular dynamics tutorials and documentation for beginners and advanced OpenMM users.', links: [['Open Resource', 'https://openmm.org/']] },
    { group: 'MD Engines &amp; Tutorials', tag: 'GROMACS', title: 'All GROMACS Versions', desc: 'Official archive containing all released versions of GROMACS.', links: [['Download', 'https://ftp.gromacs.org/pub/gromacs/']] },
    { group: 'Analysis, Sampling &amp; Free Energy', tag: 'Visualization', title: 'VMD / QwikMD Tutorials', desc: 'Learn molecular visualization, trajectory analysis, and simulation setup.', links: [['Open Tutorial', 'https://www.ks.uiuc.edu/Training/Tutorials/']] },
    { group: 'Analysis, Sampling &amp; Free Energy', tag: 'MD Analysis', title: 'MDAnalysis Tutorials', desc: 'Python module for post-processing, analyzing, and visualizing molecular dynamics trajectories and simulation data.', links: [['Open Resource', 'https://www.mdanalysis.org/']] },
    { group: 'System Setup &amp; Force Fields', tag: 'Force Field Generation', title: 'Force Field', desc: 'Generate topology and parameter files for small molecules using AMBER, OPLS-AA, CHARMM, and GROMOS force fields.', links: [
        ['ACPYPE (AMBER)', 'https://www.bio2byte.be/acpype/'],
        ['AmberTools', 'https://ambermd.org/'],
        ['LigParGen (OPLS-AA)', 'https://traken.chem.yale.edu/ligpargen/'],
        ['CHARMM', 'https://academiccharmm.org/'],
        ['CHARMM-GUI Ligand Reader', 'https://www.charmm-gui.org/?doc=input/ligandrm'],
        ['CGenFF (CHARMM)', 'https://cgenff.com/'],
        ['ATB (GROMOS)', 'https://atb.uq.edu.au/']] },
    { group: 'System Setup &amp; Force Fields', tag: 'System Preparation', title: 'Packmol', desc: 'Generate initial configurations for molecular dynamics simulations by packing molecules into simulation boxes using geometric optimization.', links: [['Open Resource', 'https://m3g.github.io/packmol/']] },
    { group: 'Analysis, Sampling &amp; Free Energy', tag: 'gmx_MMPBSA', title: 'gmx_MMPBSA Tutorials', desc: "gmx_MMPBSA is a tool based on AMBER's MMPBSA.py, built to perform end-state free energy calculations with GROMACS files.", links: [['Open Resource', 'https://valdes-tresanco-ms.github.io/gmx_MMPBSA/dev/']] },
    { group: 'System Setup &amp; Force Fields', tag: 'Amino Acid Mutation', title: 'PMX Tutorials', desc: 'Generate hybrid structures and topologies for amino acid mutations and perform alchemical free energy calculations using PMX.', links: [['Open Resource', 'https://github.com/deGrootLab/pmx']] },
    { group: 'MD Engines &amp; Tutorials', tag: 'Coarse-Grained MD', title: 'MARTINI Tutorials', desc: 'Tutorials and examples for MARTINI coarse-grained simulations.', links: [['Open Tutorial', 'https://cgmartini.nl']] },
    { group: 'Structures &amp; Protein Prediction', tag: 'RCSB Protein Data Bank', title: 'RCSB PDB', desc: 'Single worldwide archive of structural data of biological macromolecules.', links: [['Open Website', 'https://www.rcsb.org/']] },
    { group: 'System Setup &amp; Force Fields', tag: 'System Builder', title: 'CHARMM-GUI', desc: 'Web-based platform for preparing simulation-ready biomolecular systems.', links: [['Open Website', 'https://www.charmm-gui.org']] },
    { group: 'Structures &amp; Protein Prediction', tag: 'Protein Structure', title: 'AlphaFold Database', desc: 'Predicted protein structures generated using AlphaFold.', links: [['Browse Database', 'https://alphafold.ebi.ac.uk']] },
    { group: 'Writing &amp; Science News', tag: 'Chemistry News', title: 'C&amp;EN', desc: 'Latest news and developments in chemistry and related sciences.', links: [['Read News', 'https://cen.acs.org']] },
    { group: 'Writing &amp; Science News', tag: 'LaTeX', title: 'Tables Generator', desc: 'Create publication-quality LaTeX tables online.', links: [['Open Tool', 'https://www.tablesgenerator.com']] },
    { group: 'Writing &amp; Science News', tag: 'LaTeX', title: 'Special Characters Guide', desc: 'Reference for LaTeX symbols and special character formatting.', links: [['View Guide', 'https://en.wikibooks.org/wiki/LaTeX/Special_Characters']] },
    { group: 'System Setup &amp; Force Fields', tag: 'Nucleic Acids', title: 'Build DNA/RNA Structures', desc: 'Create custom DNA and RNA PDB structures from user-defined sequences.', links: [['NAFlex', 'https://mmb.irbbarcelona.org/NAFlex/']] },
    { group: 'System Setup &amp; Force Fields', tag: 'Nucleic Acids', title: 'DNA Builder', desc: 'Generate canonical DNA structures for simulations and modeling.', links: [['Open Tool', 'https://scfbio-iitd.res.in/software/drugdesign/bdna.jsp']] },
    { group: 'Structures &amp; Protein Prediction', tag: 'Protein Analysis', title: 'MetaDisorder', desc: 'Predict intrinsically disordered regions in proteins.', links: [['Run Prediction', 'https://iimcb.genesilico.pl/metadisorder/']] },
    { group: 'Structures &amp; Protein Prediction', tag: 'Phase Separation', title: 'PSPredictor', desc: 'Predict liquid–liquid phase separation propensity of proteins.', links: [['Run Prediction', 'http://www.pkumdl.cn:8000/PSPredictor/']] },
    { group: 'System Setup &amp; Force Fields', tag: 'Force Fields', title: 'CHARMM FF for GROMACS', desc: 'Official CHARMM force-field distributions compatible with GROMACS.', links: [['Download FF', 'http://mackerell.umaryland.edu/charmm_ff.shtml#gromacs']] },
    { group: 'Analysis, Sampling &amp; Free Energy', tag: 'Enhanced Sampling', title: 'PLUMED Documentation', desc: 'Comprehensive documentation for collective variables and enhanced sampling methods.', links: [['Read Docs', 'https://www.plumed.org/doc-v2.10/user-doc/html/index.html']] }
  ],

  /* =================== COLLABORATORS PAGE =================== */
  // photo and link are optional (without a photo, initials are shown)
  collaborators: [
    { name: 'Anirban Bhunia', inst: 'Bose Institute · India', photo: 'abhunia.jpg',
      link: 'https://sites.google.com/site/dranirbanbhuniaslab/website-builder', linkLabel: 'Lab Website →' }
  ],

  /* =================== CONTACT PAGE =================== */
  // icon: an emoji, or 'pin' for the map-pin icon. style: optional extra CSS for the value
  contact: [
    { icon: 'pin', label: 'Address', value: 'Department of Chemical &amp; Biological Sciences<br>S. N. Bose National Centre for Basic Sciences<br>JD Block, Sector III, Salt Lake<br>Kolkata — 700 106, West Bengal, India' },
    { icon: '✉️', label: 'Email (Personal)',  value: '<a href="mailto:abdulazizcaluniv@gmail.com">abdulazizcaluniv@gmail.com</a>' },
    { icon: '✉️', label: 'Email (Institute)', value: '<a href="mailto:abdulaziz.mandal@bose.res.in">abdulaziz.mandal@bose.res.in</a>' },
    // { icon: '📞', label: 'Phone', value: '+91-…' },   ← add your number and remove the // to show it
    { icon: '🔬', label: 'Institution', value: '<a href="https://www.bose.res.in" target="_blank">www.bose.res.in</a>' },
    { icon: '👁️', label: 'Profile Views', style: 'margin-top: 4px;',
      value: '<img src="https://api.visitorbadge.io/api/visitors?path=https%3A%2F%2Fazizsimx.github.io&label=VISITORS&labelColor=%231e293b&countColor=%232563eb&style=flat" alt="Visitor Count" />' }
  ]
};
