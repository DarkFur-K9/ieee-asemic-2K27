/**
 * IEEE Societies & Affinity Groups Configuration
 * Matches the 7 society directories present in project:
 * ComSoc, CS, PES, Photonics, SIGHT, SPS, WIE
 */
export const societiesData = [
  {
    id: "cs",
    code: "CS",
    name: "IEEE Computer Society",
    shortName: "Computer Society",
    folder: "CS",
    logoColor: "#0072CE",
    accentColor: "from-blue-600 to-indigo-700",
    description: "Empowering computational visionaries through algorithmic mastery, distributed systems, deep learning breakthroughs, and open-source innovation.",
    leadDepartment: "Computer Science & Engineering",
    collaboratingDepartments: ["CSE", "Information Technology", "AI & Data Science"],
    eventsCount: 2,
    isPlaceholder: true
  },
  {
    id: "comsoc",
    code: "ComSoc",
    name: "IEEE Communications Society",
    shortName: "Communications Society",
    folder: "ComSoc",
    logoColor: "#00833E",
    accentColor: "from-emerald-600 to-teal-700",
    description: "Fostering technological excellence in next-generation 5G/6G wireless networks, optical communications, and resilient satellite telemetry systems.",
    leadDepartment: "Electronics & Communication Engineering",
    collaboratingDepartments: ["ECE", "Telecommunications"],
    eventsCount: 2,
    isPlaceholder: true
  },
  {
    id: "pes",
    code: "PES",
    name: "IEEE Power & Energy Society",
    shortName: "Power & Energy Society",
    folder: "PES",
    logoColor: "#C39B2E",
    accentColor: "from-amber-500 to-orange-600",
    description: "Driving clean energy transitions, micro-grid autonomy, electric vehicle powertrain engineering, and high-efficiency smart grid automation.",
    leadDepartment: "Electrical & Electronics Engineering",
    collaboratingDepartments: ["EEE", "Energy Engineering"],
    eventsCount: 1,
    isPlaceholder: true
  },
  {
    id: "photonics",
    code: "Photonics",
    name: "IEEE Photonics Society",
    shortName: "Photonics Society",
    folder: "Photonics",
    logoColor: "#E03C31",
    accentColor: "from-rose-500 to-red-700",
    description: "Advancing light-driven science: quantum photonics, optoelectronic sensors, nanophotonic circuits, and fiber-optic telemetry.",
    leadDepartment: "Electronics & Communication Engineering",
    collaboratingDepartments: ["ECE", "Applied Physics"],
    eventsCount: 1,
    isPlaceholder: true
  },
  {
    id: "sight",
    code: "SIGHT",
    name: "IEEE SIGHT",
    shortName: "Special Interest Group on Humanitarian Technology",
    folder: "SIGHT",
    logoColor: "#00A3E0",
    accentColor: "from-cyan-500 to-blue-600",
    description: "Harnessing frugal and empathetic technology to solve pressing community challenges, assistive diagnostics, disaster mitigation, and rural electrification.",
    leadDepartment: "Interdisciplinary Research Cell",
    collaboratingDepartments: ["CSE", "ECE", "Biomedical Engineering"],
    eventsCount: 1,
    isPlaceholder: true
  },
  {
    id: "sps",
    code: "SPS",
    name: "IEEE Signal Processing Society",
    shortName: "Signal Processing Society",
    folder: "SPS",
    logoColor: "#702082",
    accentColor: "from-purple-600 to-indigo-800",
    description: "Innovating at the core of perceptual engineering: speech acoustics, computer vision filtering, biomedical biosignal modeling, and radar signal processing.",
    leadDepartment: "Electronics & Communication Engineering",
    collaboratingDepartments: ["ECE", "AI & Data Science"],
    eventsCount: 1,
    isPlaceholder: true
  },
  {
    id: "wie",
    code: "WIE",
    name: "IEEE Women in Engineering",
    shortName: "WIE Affinity Group",
    folder: "WIE",
    logoColor: "#7B2382",
    accentColor: "from-fuchsia-600 to-purple-700",
    description: "Championing women scientists and engineers through cutting-edge technical competitions, leadership mentorship, and transformative technological endeavors.",
    leadDepartment: "Academic Leadership Council",
    collaboratingDepartments: ["CSE", "ECE", "IT", "EEE"],
    eventsCount: 2,
    isPlaceholder: true
  }
];
