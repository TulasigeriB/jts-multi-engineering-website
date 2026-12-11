// Company content. Source: JTS Multi Engineering Profile (PDF). See CONTENT_MAP.md for page references.

export const company = {
  name: "JTS Multi Engineering Solutions",
  tagline: "Precision machining. Practical partnership.",
  established: 2013,
  location: "Rajajinagar Industrial Town, Bengaluru",
  productLines: ["Mould bases", "Injection moulds", "Die-casting dies", "Precision machining"],
  heroSummary:
    "Building on a precision tooling legacy established in 2013, we manufacture precision mould bases, plastic injection moulds, die-casting dies and precision machined components at Rajajinagar Industrial Town.",
  overview: [
    "Founded in 2013 by Mr. P. Ganesh Rathinam, the facility grew from mould bases and conventional machining into an end-to-end tooling and precision machining partner.",
    "In 2026 it entered a new era as JTS Multi Engineering Solutions, led by Owner & Managing Head Mr. Shivarajkumar Kammar: proven shop-floor precision combined with expanded multi-engineering capabilities.",
  ],
  quality: "ISO 9001:2015, renewal in progress",
} as const;

export interface Stat {
  /** Numeric value for the animated counter. Omit to show `display` as static text. */
  value?: number;
  display: string;
  prefix?: string;
  label: string;
}

export const stats: Stat[] = [
  { value: 5300, display: "5,300", label: "sq ft shop floor" },
  { display: "3 + 1", label: "VMCs + CNC turning" },
  { value: 20, display: "20", prefix: "Up to", label: "mould bases / month" },
  { display: "3–4", label: "injection moulds / month" },
  { display: "3–4", label: "die-casting dies / month" },
];

export const strengths = [
  { title: "Design input to delivery", text: "DFM review, machining, fitting, trials and inspection, all in-house." },
  { title: "Quality system", text: "WIP, stage and final inspection. ISO 9001:2015 renewal in progress." },
  { title: "Location advantage", text: "Rajajinagar Industrial Town, close to Bengaluru's manufacturing hubs." },
  { title: "Expansion 2027", text: "Aluminium die casting and a Turn-Mill facility are planned." },
];

export interface Milestone {
  year: number;
  title: string;
  text: string;
  planned?: boolean;
}

export const journey: Milestone[] = [
  { year: 2013, title: "Foundation", text: "Established by Mr. P. Ganesh Rathinam at Rajajinagar Industrial Town. Mould bases and conventional machining." },
  { year: 2015, title: "Tool-room setup", text: "DRO milling, jig boring and surface grinding added. Injection mould making begins." },
  { year: 2018, title: "Die-casting dies", text: "Die-casting die manufacturing added." },
  { year: 2021, title: "CNC expansion", text: "VMCs (AWEA, BFW, EUMACH) and CNC turning installed, with Renishaw tool probing." },
  { year: 2026, title: "New leadership", text: "Taken over by Mr. Shivarajkumar Kammar and rebranded as JTS Multi Engineering Solutions." },
  { year: 2027, title: "Next chapter", text: "Aluminium die casting and Turn-Mill facility.", planned: true },
];

export const roadmap = [
  {
    title: "Aluminium pressure die casting",
    points: [
      "Pressure die casting of aluminium components, as an in-house extension.",
      "Single window: die design, die making and casting under one roof.",
      "Shorter lead times and faster die trials and corrections.",
    ],
  },
  {
    title: "Turn-Mill facility",
    points: [
      "Turned and milled features completed in a single setup.",
      "Better accuracy, concentricity and shorter cycle times on complex parts.",
      "For automotive, industrial and defence components.",
    ],
  },
];

export const leadership = {
  name: "Mr. Shivarajkumar Kammar",
  role: "Owner & Managing Head",
  intro:
    "Following the takeover of the 2013-established tooling facility, JTS is led by Mr. Shivarajkumar Kammar, who brings 19+ years with leading OEMs in purchase, supply chain and procurement.",
  experienceYears: 19,
  groups: [
    {
      title: "Experience",
      items: [
        "Senior Manager, SCM, Ebara Machinery India (2024–2025)",
        "Lead, SCM, Ace Designers Ltd. (2007–2024)",
        "Head of Purchase, SCM & Procurement functions",
      ],
    },
    {
      title: "Education & technical skills",
      items: [
        "B.E. Mechanical (UVCE)",
        "Diploma in Tool & Die Making (GT&TC)",
        "Manufacturing of press tools, moulds and dies",
      ],
    },
    {
      title: "Certifications",
      items: [
        "Advanced Executive Certification in SCM, IIT Guwahati",
        "International Procurement Professional & Manager (IPSCMI), USA",
        "Six Sigma Green Belt · GD&T (AMIL) · Gears (IMTMA)",
      ],
    },
  ],
  statement:
    "A strong vendor and material-sourcing network, disciplined cost and delivery planning, and a supply-chain mindset applied to every die, mould and machined part we build. Your parts are built by a team that has bought, inspected and approved them for leading OEMs.",
  promise: "Right first time, on schedule, at a competitive cost.",
};

export const processSteps = [
  { title: "Drawing review", text: "Verify geometry, material and critical tolerances." },
  { title: "Feasibility check", text: "Confirm machine envelope, tooling and gauges." },
  { title: "Schedule alignment", text: "Agree lead time, risks and acceptance criteria." },
  { title: "First article & production", text: "Sample / T1 trials or batch production, with full inspection reports." },
];

export const processCommitment =
  "Every job: clear feasibility feedback before we quote, agreed acceptance criteria, and inspection reports with each delivery.";

export const mouldRoute = ["DFM review", "Machining", "Fitting", "T1 trial"];

export const qualityControl = {
  teamSize: 3,
  stages: ["WIP", "Stage", "Final"],
  instruments: [
    { name: "Digital height gauge", spec: "500 mm & 600 mm" },
    { name: "Bore gauge", spec: "Up to 150 mm" },
    { name: "Micrometers", spec: "Up to 200 mm" },
    { name: "Vernier caliper", spec: "Up to 600 mm" },
    { name: "Surface plate", spec: "1000 × 600 mm" },
    { name: "Slip gauge set", spec: "Available" },
    { name: "Dial indicators", spec: "Available" },
  ],
  certification: "ISO 9001:2015 certification renewal in progress.",
};

export const industries = [
  { name: "Automotive", note: "Injection moulds and machined components." },
  { name: "Medical devices", note: "Precision engineering goods and moulds." },
  { name: "Plastics & packaging", note: "Injection moulds and precision engineering goods." },
  { name: "Consumer goods", note: "Plastic injection moulds." },
  { name: "Machine tools", note: "Machine-tool parts, plates and fixtures." },
  { name: "Motor industries", note: "Precision engineering goods." },
  { name: "R&D organisations & research institutions", note: "Prototype parts, development trials and small sub-assemblies." },
  { name: "Aerospace & defence", note: "UAV components, precision parts and sub-assemblies." },
];

export const engagements = [
  {
    sector: "Aerospace & UAV systems",
    client: "Mecwin Technologies",
    text: "Drone motor and UAV component development.",
  },
  {
    sector: "Defence & scientific research",
    client: "Government organisation",
    text: "Manufacturing support for a leading public research university engaged in advanced scientific and technological research: precision components and small sub-assemblies. Tier-1 vendor for the defence sector.",
  },
];

export const customers = ["MacPro", "Healthium", "Omni Matrix", "Mecwin", "Komtech Plastic", "G Plast", "CNH Moulds", "TAFE", "LECS"];

export const contact = {
  person: "Mr. Shivarajkumar Kammar",
  role: "Owner & Managing Head",
  phones: [
    { display: "+91 96864 56414", href: "tel:+919686456414" },
    { display: "+91 99806 46633", href: "tel:+919980646633" },
  ],
  email: "shivarajsourceindia@gmail.com",
  addressLines: ["#10, 4th Cross, 4th Main", "Rajajinagar Industrial Town", "Bengaluru 560010, India"],
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("4th Cross, 4th Main, Rajajinagar Industrial Town, Bengaluru 560010"),
};
