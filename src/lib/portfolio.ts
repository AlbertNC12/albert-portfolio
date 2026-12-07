import { Cloud, Code2, Orbit, ScanLine, Server, ShieldCheck } from "lucide-react";

export const email = "albert.nicholaschandra@gmail.com";
export const github = "https://github.com/AlbertNC12";
export const linkedin = "https://id.linkedin.com/in/albert-nicholas-chandra-35461043a";
export const resume = "/Albert-Nicholas-Chandra-CV.pdf";

export const filters = [
  { id: "all", label: "All" },
  { id: "backend", label: "Backend & Infra" },
  { id: "ml", label: "AI / ML Systems" },
  { id: "security", label: "Security" },
] as const;

export const projects = [
  {
    title: "KitaBisa",
    label: "AI / ML Systems",
    categories: ["backend", "ml"],
    icon: ScanLine,
    description:
      "A sign language learning platform with real-time practice feedback. Django runs the web app, and a standalone FastAPI WebSocket service handles MediaPipe and SigLIP inference.",
    details:
      "The Django application handles authentication, lessons, quizzes, progress tracking, and community features. Webcam practice streams through a WebSocket to the inference service so learners can get feedback on their gestures as they practice.",
    stack: ["Django", "FastAPI", "WebSockets", "MediaPipe", "SigLIP"],
    highlight: "Real-time inference",
    link: { label: "GitHub", href: `${github}/KitaBisa` },
  },
  {
    title: "High-Throughput Go URL Shortener",
    label: "Backend & Infra",
    categories: ["backend"],
    icon: Server,
    description:
      "A containerized Go microservice for creating short links and resolving redirects. Redis handles fast lookups, and Docker packages the service and its dependencies.",
    details:
      "The REST API creates short links and resolves them to their original destinations. Redis provides in-memory storage and fast lookup on the redirect path.",
    stack: ["Go", "Redis", "Docker", "REST"],
    highlight: "Redis-backed redirects",
    link: { label: "GitHub", href: `${github}/urlshortener` },
  },
  {
    title: "Phishing Website Detection",
    label: "Security Research",
    categories: ["ml", "security"],
    icon: ShieldCheck,
    accent: "violet",
    description:
      "An IEEE research manuscript on a dual-granularity model that combines a 1D CNN and an LSTM to detect phishing from raw website HTML.",
    details:
      "Word-level and character-level preprocessing capture different signals in the same HTML. The training set included approximately 12,900 raw HTML files. The original project reported 92.3% accuracy.",
    stack: ["1D-CNN", "LSTM", "Static HTML Analysis"],
    highlight: "~12.9k HTML training files",
    link: { label: "Research materials", href: "https://shorturl.at/3P3ZI" },
  },
  {
    title: "NASA ICESat-2 Weather Probability Dashboard",
    label: "Cloud Data",
    categories: ["backend"],
    icon: Orbit,
    accent: "amber",
    description:
      "A weather probability dashboard backed by a Python pipeline that accesses NASA ICESat-2 data and reads cloud-hosted HDF5 datasets.",
    details:
      "The pipeline uses earthaccess to access NASA Earth science data and h5pyd to read remote HDF5 datasets for the dashboard.",
    stack: ["Python", "earthaccess", "h5pyd", "HDF5"],
    highlight: "Cloud-hosted HDF5",
  },
];

export const additionalProjects = [
  {
    title: "NASA Space Apps Weather App",
    description:
      "A NASA POWER API project with rainfall prediction, JSON export, and a Leaflet map.",
    label: "GitHub",
    href: `${github}/nasa_space_app_challenge_2025`,
  },
  {
    title: "Formula 1 API",
    description: "A REST API for historical Formula 1 race results, drivers, teams, and standings.",
    label: "GitHub",
    href: `${github}/F1API`,
  },
  {
    title: "Cancer Detection AI",
    description: "A skin-lesion classification project using ResNet-50 and transfer learning.",
    label: "Project materials",
    href: "https://shorturl.at/IkdCw",
  },
];

export const skills = [
  { title: "Languages", icon: Code2, items: ["Go", "Python", "SQL", "Bash", "PowerShell"] },
  { title: "Backend & APIs", icon: Server, items: ["FastAPI", "Django", "WebSockets", "REST"] },
  {
    title: "Cloud, DevOps & Data",
    icon: Cloud,
    items: [
      "Docker",
      "Terraform",
      "Microsoft Azure",
      "PostgreSQL",
      "Redis",
      "Linux / GRUB",
      "GitHub Actions / CI/CD",
    ],
  },
  {
    title: "Testing & Security",
    icon: ShieldCheck,
    items: ["go test", "pytest", "Application Security", "Static HTML Threat Analysis"],
  },
];
