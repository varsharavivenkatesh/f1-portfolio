// All portfolio copy lives here — edit this file to update the site.

export const driver = {
  first: "Varsha",
  last: "Ravivenkatesh",
  number: "07",
  code: "VAR",
  team: "Iowa State University",
  program: "Computer Science · Honors Program",
  minor: "Minor in Artificial Intelligence",
  disciplines: [
    "Full Stack Engineering",
    "Artificial Intelligence",
    "Product Management",
  ],
  stats: [
    { label: "Qualifying pace", value: "3.98", unit: "GPA" },
    { label: "Seasons raced", value: "5", unit: "roles" },
    { label: "Chequered flag", value: "2028", unit: "May grad" },
  ],
  honours: ["George Washington Carver Scholar", "Honors Program"],
  bio: "Computer Science Honors student at Iowa State who learns by building. I ship full-stack features, poke at machine learning, and care about products people actually enjoy using.",
};

export const links = {
  github: "https://github.com/varsharavivenkatesh",
  linkedin: "https://www.linkedin.com/in/varsha-ravivenkatesh-308a90322/",
  email: "mailto:varsharaviven@gmail.com",
  // Drop your resume into /public/resume.pdf (or change this to a hosted link).
  resume: "resume.pdf",
};

export type Tyre = {
  compound: string;
  label: string;
  color: string; // sidewall stripe color
  skills: string[];
};

export const tyres: Tyre[] = [
  {
    compound: "SOFT",
    label: "Languages",
    color: "#a78bfa",
    skills: [
      "Java",
      "Python",
      "JavaScript (ES6+)",
      "SQL",
      "HTML5 / CSS3",
      "C#",
      ".NET",
      "TypeScript",
    ],
  },
  {
    compound: "MEDIUM",
    label: "Frontend",
    color: "#60a5fa",
    skills: [
      "React.js",
      "Next.js",
      "React Native",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    compound: "HARD",
    label: "Backend & Database",
    color: "#f4f4f5",
    skills: [
      "Node.js",
      "Express.js",
      "Flask",
      "MongoDB",
      "REST APIs",
      "SQL",
      "Spring BOOT",
    ],
  },
  {
    compound: "INTER",
    label: "Tools & AI",
    color: "#c084fc",
    skills: [
      "Git & GitHub",
      "Azure DevOps",
      "Agile / Scrum",
      "Power BI",
      "Machine Unlearning",
      "Uncertainty Quantification",
      "Random Forest Regressors",
    ],
  },
];

export type Sector = {
  id: string;
  sector: string;
  company: string;
  role: string;
  when: string;
  type?: string; // Full-time / Part-time
  where?: string;
  status: "complete" | "next";
  logo?: string; // path in /public, e.g. "logos/kingland.png"
  points: string[];
};

// Ordered as laps around the circuit (oldest → newest).
// Logos: copy the logo files from your old site's /public folder into public/logos with these names.
// Any logo that is missing falls back to an initials badge automatically.
export const sectors: Sector[] = [
  {
    id: "isu",
    sector: "S1",
    company: "Iowa State University",
    role: "Undergraduate Research Assistant",
    when: "Jan 2025 – May 2025",
    type: "Part-time",
    where: "Ames, Iowa · On-site",
    status: "complete",
    logo: "logos/iowa-state.png",
    points: [
      "Developed and implemented AI models using popular machine learning frameworks (e.g., TensorFlow, PyTorch).",
      "Regularly attended and participated in research group meetings, presenting progress, challenges, and findings.",
      "Wrote a research report summarizing the objectives, methods, results, and conclusions of the project.",
    ],
  },
  {
    id: "kingland",
    sector: "S2",
    company: "Kingland",
    role: "Data Research Analyst Intern",
    when: "Jan 2025 – May 2025",
    type: "Part-time",
    where: "On-site",
    status: "complete",
    logo: "logos/kingland.png",
    points: [
      "Researched and entered data on corporations and investment vehicles, ensuring accuracy and validation.",
      "Improved data quality through ongoing clean-up of new and existing datasets.",
      "Maintained data standards and contributed to process automation and efficiency improvements.",
    ],
  },
  {
    id: "datamavenz",
    sector: "S3",
    company: "DataMavenz",
    role: "Software Engineering Intern",
    when: "Jun 2025 – Jul 2025",
    type: "Full-time",
    where: "On-site",
    status: "complete",
    logo: "logos/datamavenz_logo.png",
    points: [
      "Designed and deployed a mobile-responsive website using HTML, CSS, Tailwind, and JavaScript, hosted on Firebase for scalable and reliable access.",
      "Developed an AI-powered virtual assistant to enhance user experience by enabling website navigation, email automation, and real-time responses to company inquiries.",
    ],
  },
  {
    id: "d4",
    sector: "S4",
    company: "Dependable Data Driven Discovery NRT (D4)",
    role: "National Research Trainee",
    when: "Aug 2025 – Apr 2026",
    type: "Part-time",
    where: "On-site",
    status: "complete",
    logo: "logos/d4.jpg",
    points: [
      "Selected for a competitive interdisciplinary AI research traineeship focused on improving trustworthiness in data science lifecycles.",
      "Researched mitigating bias and uncertainty in machine learning models using techniques from statistics, ethics, and model evaluation.",
    ],
  },
  {
    id: "buildertrend",
    sector: "S5",
    company: "Buildertrend",
    role: "Software Engineering Intern",
    when: "May 2026 – Aug 2026",
    type: "Full-time",
    where: "Omaha, NE · On-site",
    status: "complete",
    logo: "logos/buildertrend.png",
    points: [
      "Developed full-stack features using C#, .NET, React, and SQL within an Agile development environment.",
      "Participated in sprint planning, daily standups, and retrospectives to deliver iterative software improvements on a live product.",
      "Resolved bugs and support tickets by diagnosing root causes across the frontend and backend layers of the application.",
      "Collaborated with cross-functional engineering teams to implement, review, and test new functionality in a production codebase.",
    ],
  },
  {
    id: "garmin",
    sector: "NEXT",
    company: "Garmin",
    role: "Software Engineering Intern · Aviation",
    when: "Summer 2027",
    where: "Olathe, KS",
    status: "next",
    logo: "logos/garmin.png",
    points: ["Next season: joining the aviation team."],
  },
];

export type Extra = {
  id: string;
  role: string;
  org: string;
  when: string;
  where?: string;
  current?: boolean;
  logo?: string;
  points: string[];
};

// Shown in the cockpit section.
export const extras: Extra[] = [
  {
    id: "cs-council",
    role: "Computer Science Student Advisory Council Member",
    org: "ISU Department of Computer Science",
    when: "Aug 2026 – Present",
    current: true,
    logo: "logos/isu-cs.png",
    points: [],
  },
  {
    id: "peer-mentor",
    role: "Peer Mentor",
    org: "ISU Department of Computer Science",
    when: "Aug 2026 – Oct 2026",
    where: "Ames, Iowa",
    logo: "logos/isu-cs.png",
    points: [
      "Mentored first-year Computer Science students in academic planning, college transition, and coursework by organizing peer sessions and activities.",
    ],
  },
  {
    id: "rec-board",
    role: "Recreation Services Student Advisory Board Member",
    org: "Iowa State University",
    when: "Aug 2025 – Present",
    where: "Ames, Iowa · On-site",
    current: true,
    logo: "logos/iowa-state.png",
    points: [
      "Selected to represent the student body and provide input on Recreation Services programs, policies, and student engagement.",
      "Participated in monthly board meetings and ongoing discussions to improve campus recreation experiences.",
    ],
  },
  {
    id: "fashion-show",
    role: "Organizing Committee – Digital Media",
    org: "The Fashion Show",
    when: "Jan 2026 – May 2026",
    where: "Ames, Iowa",
    logo: "logos/fashion-show.png",
    points: [
      "Collaborated on website planning and content development to improve branding, user experience, and event communication.",
      "Created and captured digital content, including judging-day and intermission footage, to highlight garment craftsmanship and creative vision.",
      "Supported creative direction by directing podcasts and doing music research aligned with the fashion show's theme.",
    ],
  },
  {
    id: "destination-isu",
    role: "Destination Iowa State Team Leader",
    org: "Iowa State University",
    when: "Aug 2025",
    where: "Ames, Iowa",
    logo: "logos/iowa-state.png",
    points: [
      "Mentored incoming students and supported their transition to college life.",
      "Led activities, facilitated community building, and connected students to campus resources.",
    ],
  },
];

// Project screenshots: drop PNGs into /public/projects with the names below.
// Until a file exists, the bay shows a placeholder instead.
export type Project = {
  bay: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  when?: string;
  featured?: boolean;
  href?: string; // add a repo or live link to show a button
  image?: string; // screenshot in /public/projects, e.g. "projects/gfe.png" (16:10 works best)
};

export const projects: Project[] = [
  {
    bay: "01",
    name: "GFE Bill Auditor",
    image: "projects/gfebill.png",
    tagline: "Audits medical bills against the No Surprises Act",
    description:
      "Client-side rule engine grounded in CFR citations that flags billing violations and generates a 4-page dispute packet with pdf-lib. 21 Vitest tests at 100% line coverage.",
    stack: ["TypeScript", "React", "Vite", "pdf-lib", "Vitest"],
  },
  {
    bay: "02",
    name: "Serverless Job Scheduler",
    image: "projects/jobscheduler.webp",
    tagline: "Exactly-once job execution on AWS",
    description:
      "DynamoDB conditional writes guarantee exactly-once runs; failed jobs retry through an SQS dead-letter queue with exponential backoff, triggered by EventBridge.",
    stack: ["AWS CDK", "TypeScript", "DynamoDB", "SQS", "EventBridge"],
  },
  {
    bay: "03",
    name: "PureNest",
    image: "projects/purenest.jpeg",
    tagline: "Trimester-aware ingredient safety for expecting mothers",
    description:
      "Hackathon build with barcode scanning, a custom EWG-based flagging engine and onboarding with custom SVG illustrations.",
    stack: ["React Native", "Expo", "Supabase", "Gemini API"],
  },
  {
    bay: "04",
    name: "Finally Cooking",
    image: "projects/finallycooking.png",
    tagline: "Matches your kitchen inventory to recipes",
    description:
      "A kitchen tool that matches what you have to what you can cook, cutting down on food waste.",
    stack: ["React", "Tailwind CSS", "Node.js", "Express"],
    when: "Mar – May 2026",
  },
  {
    bay: "05",
    name: "Ingredient Analyzer",
    image: "projects/ingredientanalyzer.png",
    tagline: "Flags non-vegetarian additives from a photo",
    description:
      "Extracts text from food packaging with computer vision, parses it with NLP and maps it to dietary preferences.",
    stack: ["Python", "Flask", "Tesseract", "TextBlob", "Tailwind"],
    when: "Jan – Mar 2025",
  },
  {
    bay: "06",
    name: "Mood Journal Engine",
    image: "projects/moodjournal.png",
    tagline: "Visualizes emotional trends over time",
    description:
      "Automated sentiment scoring with JWT auth and interactive charts of how your mood moves.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Chart.js"],
    when: "Apr – Jun 2025",
  },
];
