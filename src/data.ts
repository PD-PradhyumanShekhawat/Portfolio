export type ChamberId = 'computing' | 'space' | 'mechanical' | 'projects'

export const chambers: {
  id: ChamberId
  tab: string
  index: string
  kicker: string
}[] = [
  { id: 'computing', tab: 'Computer Science', index: '01', kicker: 'University of Florida' },
  { id: 'space', tab: 'Space Engineering', index: '02', kicker: 'DLR · University of Bremen' },
  { id: 'mechanical', tab: 'Mechanical Engineering', index: '03', kicker: 'Design, analysis, production' },
  { id: 'projects', tab: 'Personal Projects', index: '04', kicker: 'ADS · AOA · DOSP' },
]

export const profile = {
  name: 'Pradhyuman Singh Shekhawat',
  short: 'Pradhyuman',
  monogram: 'PSS',
  location: 'Gainesville, Florida',
  now: 'M.Sc. Computer Science, University of Florida · barista (part-time)',
  phones: [{ label: 'US', value: '+1 352-328-0589' }],
  emails: [{ label: 'Email', value: 'pradhyuman.mailme@gmail.com' }],
  linkedin: 'https://www.linkedin.com/in/pradhyuman-shekhawat',
  languages: [
    { name: 'English', level: 'Fluent / C1' },
    { name: 'German', level: 'B1–B2, working' },
    { name: 'Hindi', level: 'Native' },
  ],
}

export const education = [
  {
    school: 'University of Florida',
    place: 'Gainesville, FL',
    credential: 'M.Sc. Computer Science',
    dates: 'Aug 2026 – Present',
    notes: 'Advanced Data Structures · Analysis of Algorithms · Distributed Operating System Principles',
  },
  {
    school: 'University of Bremen',
    place: 'Bremen, Germany',
    credential: 'M.Sc. Space Engineering',
    dates: 'Oct 2019 – Jul 2024',
    notes: 'Thesis at DLR. Product Assurance & Space Technology. Concurrent Engineering.',
  },
  {
    school: 'Sikkim Manipal University',
    place: 'Sikkim, India',
    credential: 'B.Tech. Mechanical Engineering',
    dates: 'Jul 2014 – Aug 2018',
    notes: 'Foundations in design, manufacturing, and thermofluids.',
  },
]

export const mechanical = {
  manifesto:
    'B.Tech. Mechanical Engineering, with later work in production quality, structural analysis, and propulsion hardware. Includes plant-floor coordination at Mercedes-Benz and injector, tank, and hot-fire support at Astra Bremen.',
  roles: [
    {
      org: 'Mercedes-Benz',
      place: 'Bremen, Germany',
      title: 'Production Quality Engineer & Group Coordinator',
      dates: 'Sep 2025 – Aug 2026',
      points: [
        'Coordinated daily work for a team of 10–12 as group manager: assignment, bottlenecks, and flow.',
        'Trained new members on procedures, quality requirements, and production processes.',
        'Inspected, flagged, and closed day-to-day quality issues inside plant safety rules.',
      ],
    },
    {
      org: 'Astra Bremen e.V.',
      place: 'Bremen, Germany',
      title: 'Structural Design & Simulation Engineer',
      dates: 'Jun 2022 – Apr 2024',
      points: [
        'Designed an oxidizer tank for ~90 bar (ASME-oriented), then lived with it through leak and pressure tests.',
        'Cut injector-plate mass by about 50% with transient FEA in ANSYS / HyperWorks without giving up the duty cycle.',
        'Structural and thermal work on chamber liner, nozzle, and injector; CFRP chambers and tanks by filament winding; fiberglass nosecone.',
        'Hot-fire support: ~3.2 kN thrust, 32 bar chamber, 61 bar oxidizer, 8-second burn. NCR discussions, not just plots.',
      ],
    },
    {
      org: 'Simulation Lab (SRDC)',
      place: 'Remote',
      title: 'CAE Engineer — Product Development',
      dates: 'Jan 2023 – Mar 2023',
      points: [
        'Subsonic wing-flap CFD in ANSYS. Reported ~15% lift-to-drag improvement under the studied conditions.',
        'Mapped alpha/beta sensitivities so the recommendation was a curve, not a single pretty screenshot.',
      ],
    },
  ],
  tools: [
    'ANSYS (FEA / CFD / magnetostatics)',
    'HyperWorks / Hypermesh',
    'SolidWorks, Inventor, Fusion 360, CATIA, AutoCAD',
    'CFRP filament winding',
    'ASME-oriented pressure design',
  ],
}

export const space = {
  manifesto:
    'M.Sc. Space Engineering. Master’s thesis at DLR on LEO station-keeping, plus hybrid-rocket hardware at Astra Bremen e.V.: oxidizer tank, injector, CFRP, and hot-fire support. Earlier work includes CubeSat configuration and reaction-wheel magnetics.',
  thesis: {
    title: 'Design and Simulation of an Orbit Control System',
    org: 'German Aerospace Center (DLR) · University of Bremen',
    dates: 'Sep 2023 – Jul 2024',
    abstract:
      'Station-keeping for LEO under realistic GNSS, thruster, and dynamics error. Functional models in Scilab/Xcos for positioning, orbit determination, and electric propulsion. Gain-scheduled LQR versus Clohessy–Wiltshire guidance. Monte Carlo maps of accuracy, Δv, and thruster chatter — including initial state errors up to 2,500 m and control intervals from 10–2,000 s.',
    results: [
      '6-DoF satellite library with J2, fuel burn, and frame hops; reported < 5 m RMS versus Vallado on the validation cases used.',
      '500-run Monte Carlo; Δt–Δv Pareto for the two controllers.',
      'Python and C++ modules for maneuver execution, data processing, and validation against the simulation framework.',
      'ECSS-minded report: assumptions, test cases, traces — written to be reviewed, not merely submitted.',
    ],
  },
  astra: {
    org: 'Astra Bremen e.V.',
    place: 'Bremen, Germany',
    title: 'Structural Design & Simulation Engineer',
    dates: 'Jun 2022 – Apr 2024',
    points: [
      'Designed an oxidizer tank for ~90 bar (ASME-oriented), then lived with it through leak and pressure tests.',
      'Cut injector-plate mass by about 50% with transient FEA in ANSYS / HyperWorks without giving up the duty cycle.',
      'Structural and thermal work on chamber liner, nozzle, and injector; CFRP chambers and tanks by filament winding; fiberglass nosecone.',
      'Hot-fire support on the KARMA hybrid: ~3.2 kN thrust, 32 bar chamber, 61 bar oxidizer, 8-second burn. NCR discussions, not just plots.',
    ],
  },
  videos: [
    {
      id: 'L6nsRWGhqtA',
      title: 'A Day in the Life of the ASTRA Team',
      note: 'Workshop and campaign footage from the ASTRA Bremen channel.',
    },
    {
      id: 'EGUFQF3Adtk',
      title: 'Does the KARMA engine finally work? The 10 s burn',
      note: 'Hot-fire campaign toward a 10-second hybrid burn.',
    },
    {
      id: '2DTNsmQzpNc',
      title: 'Hot Fire Testing KARMA',
      note: 'KARMA hybrid hot-fire testing at ASTRA Bremen.',
    },
  ],
  channel: {
    label: 'ASTRA Bremen on YouTube',
    url: 'https://www.youtube.com/@ASTRABremen/videos',
  },
  roles: [
    {
      org: 'ZARM Technik AG',
      place: 'Bremen, Germany',
      title: 'Design & Simulation Engineer — Master Project',
      dates: 'May 2020 – Sep 2021',
      points: [
        '3D FEM electromagnetic models of reaction-wheel magnetics in ANSYS, ECSS-oriented.',
        'Halbach array and stranded-source winding; honeycomb winding study to cut modeling error.',
        'Closed the loop with measured data in MATLAB; ~15% better magnetic-flux agreement on the reported cases.',
        'Wrote the magnetostatics 3D simulation guide later used as internal protocol. Scrum-paced delivery.',
      ],
    },
    {
      org: 'GRETASAT',
      place: 'University of Bremen',
      title: 'Lead Designer — 3U CubeSat',
      dates: 'Oct 2020 – Mar 2021',
      points: [
        'Structural/configuration design for a greenhouse-gas tracking CubeSat in concurrent engineering.',
        'Deck-mount + slot layout for instrument FOV, mass, and CoM. Inventor + GD&T. Early-phase budgets.',
      ],
    },
    {
      org: 'LSSAD',
      place: 'University of Bremen',
      title: 'Mission / Project Lead',
      dates: 'Apr 2021 – Sep 2021',
      points: [
        'Two 12U satellites, rendezvous and structural docking, deployable solar shields. Phase 0/A through disposal thinking.',
        'WBS, Gantt, and the unglamorous work of making a multidisciplinary student team share one clock.',
      ],
    },
    {
      org: 'Brahmastra Aerospace Systems',
      place: 'Remote',
      title: 'Drone Project Trainee',
      dates: 'Oct 2022 – Nov 2022',
      points: [
        'ArduPilot Mission Planner SITL: plan, fly in software, argue about feasibility before anyone risks airframes.',
      ],
    },
  ],
}

export const computing = {
  manifesto:
    'M.Sc. Computer Science at the University of Florida (in progress). Coursework in advanced data structures, analysis of algorithms, and distributed operating system principles. Independent projects in cloud architecture, CI/CD, and infrastructure as code. AWS Certified Solutions Architect – Associate.',
  now: [
    {
      title: 'M.Sc. Computer Science',
      org: 'University of Florida',
      dates: 'Aug 2026 – Present',
      points: [
        'Advanced Data Structures, Analysis of Algorithms, Distributed Operating System Principles.',
        'Building the software depth on top of a decade of physical systems.',
      ],
    },
    {
      title: 'Barista',
      org: 'Part-time student job',
      dates: 'Present',
      points: [
        'Part-time student job used to fund the semester.',
      ],
    },
  ],
  projects: [
    {
      title: 'Azure SQL restore & Front Door hardening',
      dates: '2022–2023',
      points: [
        'Independent delivery lab: 80 GB .bacpac restores via sqlpackage + SAS in GitHub Actions. GUI restore was 16–20 h; CLI path ~8 h (about 50–60% faster).',
        'DTU and chunk-upload tuning; runbook written for >100 GB migrations.',
        'Isolated Azure Front Door WAF 942100 noise, then a targeted Terraform policy so APIs moved while OWASP 3.2 stayed on.',
      ],
    },
    {
      title: 'Orbit-control software pipeline',
      dates: '2023–2024',
      points: [
        'Python/NumPy + Scilab analysis, C++ modules for maneuver and data paths, Docker, GitLab.',
        'Monte Carlo harness, CSV export, LaTeX-ready plots. The thesis is also a software product.',
      ],
    },
  ],
  roles: [
    {
      org: 'Independent professional practice',
      place: 'Self-directed',
      title: 'Cloud & delivery systems',
      dates: '2021 – 2023',
      points: [
        'Built and maintained CI/CD on GitHub Actions, GitLab CI, and Jenkins; provisioned AWS (EC2, S3, VPC) and Azure labs.',
        'Infrastructure as code with Terraform and Ansible; container workflows with Docker and Kubernetes; monitoring with Prometheus and Grafana.',
      ],
    },
    {
      org: 'Independent professional practice',
      place: 'Self-directed',
      title: 'Infrastructure automation lab',
      dates: '2018 – 2019',
      points: [
        'Jenkins pipelines, Docker on AWS, CloudWatch, and Chef for Linux agents.',
      ],
    },
  ],
  skills: {
    languages: ['Python', 'C++', 'C', 'MATLAB / Scilab', 'Bash', 'SQL'],
    cloud: ['AWS', 'Azure', 'Terraform', 'Ansible', 'Docker', 'Kubernetes'],
    cicd: ['Git', 'GitHub Actions', 'GitLab CI', 'Jenkins'],
    data: ['SQL Server / SSMS', 'Azure SQL', 'PostgreSQL', 'NumPy'],
  },
  cert: {
    name: 'AWS Certified Solutions Architect – Associate (SAA-C03)',
    date: '22 Feb 2025',
    until: '22 Feb 2028',
  },
}

export const personalProjects = {
  manifesto:
    'University of Florida coursework from Fall 2026, plus a personal workout app.',
  groups: [
    {
      dates: 'Aug – Sep 2026',
      course: 'Advanced Data Structures (COP 5536)',
      title: 'Job scheduler',
      url: 'https://github.com/PD-PradhyumanShekhawat/ads-job-scheduler',
      links: [{ label: 'Repository', url: 'https://github.com/PD-PradhyumanShekhawat/ads-job-scheduler' }],
      points: [
        'C++ scheduler with a custom AVL tree on job ID and a custom max-heap for waiting jobs.',
        'Insert, extract, cancel, update priority, short-job mode, status output, and final reports.',
      ],
    },
    {
      dates: 'Aug – Sep 2026',
      course: 'Advanced Data Structures (COP 5536)',
      title: 'Huffman coding lab',
      url: 'https://github.com/PD-PradhyumanShekhawat/advanced-data-structures-lab',
      links: [{ label: 'Repository', url: 'https://github.com/PD-PradhyumanShekhawat/advanced-data-structures-lab' }],
      points: [
        'Huffman tree, min-heap, bit I/O, CRC32, and a small archive format in C++.',
        'Codec tests plus entropy and runtime benchmarks.',
      ],
    },
    {
      dates: 'Sep – Oct 2026',
      course: 'Distributed Operating System Principles (COP 5615)',
      title: 'Bitcoin miner',
      url: 'https://github.com/PD-PradhyumanShekhawat/DOSP-Project-1-bitcoin-miner',
      links: [{ label: 'Repository', url: 'https://github.com/PD-PradhyumanShekhawat/DOSP-Project-1-bitcoin-miner' }],
      points: [
        'Erlang actors: a boss hands SHA-256 search ranges to workers on local cores or other machines.',
        'Finds hashes with a given number of leading zeroes; work-unit and CPU-time benchmarks.',
      ],
    },
    {
      dates: 'Oct 2026',
      course: 'Distributed Operating System Principles (COP 5615)',
      title: 'Gossip simulator',
      url: 'https://github.com/PD-PradhyumanShekhawat/DOSP-Project-2-Gossip-Simulator',
      links: [{ label: 'Repository', url: 'https://github.com/PD-PradhyumanShekhawat/DOSP-Project-2-Gossip-Simulator' }],
      points: [
        'Gossip and Push-Sum in Erlang on four network topologies.',
        'Each node is an actor; the coordinator records convergence time and success rate.',
      ],
    },
    {
      dates: 'Oct – Nov 2026',
      course: 'Distributed Operating System Principles (COP 5615)',
      title: 'Pastry overlay',
      url: '',
      links: [],
      points: [
        'Erlang Pastry DHT: 128-bit IDs, routing tables, leaf sets, join, and closest-key lookup.',
        'PUT/GET object store with replication, hop counts, and experiments from 100 to 1,000 peers, including node-failure cases.',
      ],
    },
    {
      dates: 'Oct 2026',
      course: 'Analysis of Algorithms (COT 5405)',
      title: 'Graph algorithms',
      url: 'https://github.com/PD-PradhyumanShekhawat/AOA-graph-algorithm',
      links: [{ label: 'Repository', url: 'https://github.com/PD-PradhyumanShekhawat/AOA-graph-algorithm' }],
      points: [
        'Connected components, cycle detection, and shortest paths on adjacency lists.',
        'Bonus: NASA HIRENASD mesh, about 5.7 million vertices after deduplication.',
      ],
    },
    {
      dates: 'Oct – Nov 2026',
      course: 'Analysis of Algorithms (COT 5405)',
      title: 'Greedy scheduling and FFT',
      url: 'https://github.com/PD-PradhyumanShekhawat/AOA-project1',
      links: [{ label: 'Repository', url: 'https://github.com/PD-PradhyumanShekhawat/AOA-project1' }],
      points: [
        'Earliest-finish-time greedy selection of non-overlapping antenna intervals.',
        'Radix-2 Cooley–Tukey FFT on sampled vibration data.',
      ],
    },
    {
      dates: 'Nov – Dec 2026',
      course: 'Analysis of Algorithms (COT 5405)',
      title: 'Network flow and bin packing',
      url: 'https://github.com/PD-PradhyumanShekhawat/AOA-DP-problem',
      links: [{ label: 'Repository', url: 'https://github.com/PD-PradhyumanShekhawat/AOA-DP-problem' }],
      points: [
        'Dinic maximum flow for a water-distribution network with supply and demand limits.',
        'First Fit Decreasing packing of cloud workloads onto fixed-capacity servers.',
      ],
    },
    {
      dates: 'Nov 2026',
      course: 'Distributed Operating System Principles (COP 5615)',
      title: 'Reddit clone — engine and simulator',
      url: 'https://github.com/PD-PradhyumanShekhawat/DOSP-Project-4.1-Reddit_Clone',
      links: [{ label: 'Repository', url: 'https://github.com/PD-PradhyumanShekhawat/DOSP-Project-4.1-Reddit_Clone' }],
      points: [
        'Erlang engine for accounts, subreddits, posts, nested comments, votes, karma, and DMs.',
        'Client simulator with Zipf membership; 62 EUnit tests.',
      ],
    },
    {
      dates: 'Nov – Dec 2026',
      course: 'Distributed Operating System Principles (COP 5615)',
      title: 'Reddit clone — REST layer',
      url: 'https://github.com/PD-PradhyumanShekhawat/project4.2',
      links: [{ label: 'Repository', url: 'https://github.com/PD-PradhyumanShekhawat/project4.2' }],
      points: [
        'REST client and server over the Reddit engine.',
        'HTTP access to the same accounts, posts, and feeds from Project 4.1.',
      ],
    },
    {
      dates: 'Oct 2026',
      course: 'Distributed Operating System Principles (COP 5615)',
      title: 'Bully leader election',
      url: 'https://github.com/PD-PradhyumanShekhawat/COP5615-Weekly-assignment-8',
      links: [{ label: 'Repository', url: 'https://github.com/PD-PradhyumanShekhawat/COP5615-Weekly-assignment-8' }],
      points: [
        'Bully election in Erlang: higher IDs contest, the highest live process becomes coordinator.',
        'Tests cover failed processes, different initiators, and the all-failed case.',
      ],
    },
    {
      dates: 'Nov 2026',
      course: 'Distributed Operating System Principles (COP 5615)',
      title: 'HMAC API authentication',
      url: 'https://github.com/PD-PradhyumanShekhawat/DOSP-weekly-assignment-13',
      links: [{ label: 'Repository', url: 'https://github.com/PD-PradhyumanShekhawat/DOSP-weekly-assignment-13' }],
      points: [
        'HMAC-SHA256 request signing in Erlang, with timestamps, nonces, and replay checks.',
        'Per-client rate limit; invalid MACs still count toward the window.',
      ],
    },
    {
      dates: '2026',
      course: 'Personal',
      title: 'STÕN Fitness',
      url: '',
      links: [],
      points: [
        'Local-first workout tracker: accounts, exercise library, routines, live logging, history, and a PWA shell.',
        'Node.js and SQLite, no paid APIs; Docker image for local or LAN use.',
      ],
    },
  ],
}

export const fitness = {
  manifesto:
    'Current training is strength work. Running and swimming were earlier endurance sports.',
  disciplines: [
    {
      name: 'Lift',
      status: 'Current',
      copy: 'The main practice. Progressive iron: squat, hinge, press, pull. Quiet consistency over theatre.',
    },
    {
      name: 'Run',
      status: 'Former, still in the legs',
      copy: 'Road and track work that taught pacing and the difference between tired and done.',
    },
    {
      name: 'Swim',
      status: 'Former, still in the lungs',
      copy: 'Laps for aerobic patience. Water does not care about your schedule.',
    },
  ],
  creed: [
    'Show up when the work is unremarkable.',
    'Recover like it is part of the program.',
    'Strength is a systems problem: sleep, protein, load, repeat.',
  ],
}

export const archive = {
  manifesto:
    'Education, research, part-time jobs, and independent technical projects in one timeline.',
  jobs: [
    {
      org: 'Amazon Logistics',
      title: 'Warehouse associate — packaging & fulfillment',
      dates: 'Sep 2023 – Oct 2023',
      points: [
        'Part-time logistics: packaging, sortation, and keeping units moving under shift targets.',
      ],
    },
    {
      org: 'DHL',
      title: 'Logistics associate',
      dates: 'Sep 2020 – Jan 2021',
      points: [
        'Part-time parcel and warehouse operations: handling, packing, and throughput on a live network.',
      ],
    },
  ],
  timeline: [
    { dates: 'Aug 2026 –', title: 'M.Sc. Computer Science', org: 'University of Florida' },
    { dates: 'Present', title: 'Barista (part-time)', org: 'Student job, Gainesville' },
    { dates: 'Sep 2025 – Aug 2026', title: 'Production Quality Engineer & Group Coordinator', org: 'Mercedes-Benz, Bremen' },
    { dates: 'Feb 2025', title: 'AWS Solutions Architect – Associate', org: 'Certification (valid to Feb 2028)' },
    { dates: 'Sep 2023 – Jul 2024', title: 'Master’s thesis — orbit control', org: 'DLR / University of Bremen' },
    { dates: 'Sep 2023 – Oct 2023', title: 'Warehouse associate — packaging & fulfillment', org: 'Amazon Logistics (part-time)' },
    { dates: 'Jun 2022 – Apr 2024', title: 'Structural design & simulation', org: 'Astra Bremen e.V.' },
    { dates: '2021 – 2023', title: 'Cloud & delivery systems', org: 'Independent professional practice' },
    { dates: 'Jan–Mar 2023', title: 'CAE / CFD internship', org: 'Simulation Lab (SRDC)' },
    { dates: 'Oct–Nov 2022', title: 'UAV SITL internship', org: 'Brahmastra Aerospace' },
    { dates: 'May 2020 – Sep 2021', title: 'Reaction-wheel magnetics', org: 'ZARM Technik AG' },
    { dates: 'Apr–Sep 2021', title: 'LSSAD mission lead', org: 'University of Bremen' },
    { dates: 'Oct 2020 – Mar 2021', title: 'GRETASAT lead designer', org: 'University of Bremen' },
    { dates: 'Sep 2020 – Jan 2021', title: 'Logistics associate', org: 'DHL (part-time)' },
    { dates: 'Oct 2019 – Jul 2024', title: 'M.Sc. Space Engineering', org: 'University of Bremen' },
    { dates: '2018 – 2019', title: 'Infrastructure automation lab', org: 'Independent professional practice' },
    { dates: 'Jul 2014 – Aug 2018', title: 'B.Tech. Mechanical Engineering', org: 'Sikkim Manipal University' },
  ],
  notes: [
    'Cloud and DevOps work is independent professional practice — not company employment.',
    'Thesis PDF and AWS certificate stay off the public tree until you decide they should be downloadable.',
    'Primary contact: pradhyuman.mailme@gmail.com',
  ],
}
