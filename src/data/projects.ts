export interface Project {
  id: string;
  number: string;
  name: string;
  year: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
  featured?: boolean;
  bullets?: string[];
}

export const projects: Project[] = [
  {
    id: "interview-iq",
    number: "01",
    name: "InterviewIQ — AI Interview Preparation Platform",
    year: "2025",
    description:
      "A full-stack AI-powered SaaS platform enabling users to practice interviews with personalized questions and intelligent feedback. Features a credit-based access model to control API usage.",
    bullets: [
      "Built a MERN-based AI SaaS platform for interview practice with AI-generated questions and feedback.",
      "Developed a resume-driven question generation system (PDF parsing + AI logic) for personalized technical and HR rounds.",
      "Designed a credit-based access model to manage usage and optimize Gemini API costs.",
      "Enabled secure authentication using Firebase Google Auth and JWT-based access control.",
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Gemini API", "Firebase", "JWT"],
    liveUrl: "#", // placeholder
    githubUrl: "https://github.com/kshitiz0310",
    image: "/interview-iq.png",
    featured: true,
  },
  {
    id: "exam-notes",
    number: "02",
    name: "AI Exam Notes Generator",
    year: "2025",
    description:
      "A production-ready AI-powered web application for generating exam-oriented notes, study materials, summaries, and key questions in one click using optimized prompt structures.",
    bullets: [
      "Engineered a MERN-based AI web platform generating structured notes, diagrams, charts, and key questions.",
      "Integrated Gemini API with structured prompt engineering for highly accurate, syllabus-aligned outputs.",
      "Implemented usage-limiting credit gates and JWT-based authorization rules to control API billing.",
      "Secured onboarding workflows using Firebase Google Authentication.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini API", "Firebase", "JWT"],
    liveUrl: "#",
    githubUrl: "https://github.com/kshitiz0310",
  },
  {
    id: "bus-booking",
    number: "03",
    name: "Smart Bus Booking System",
    year: "2025",
    description:
      "A full-stack online bus ticket booking and seat management system engineered as a collaborative capstone project, providing a secure, real-time travel coordination experience.",
    bullets: [
      "Created an interactive, real-time seat selection grid interface using React.",
      "Implemented immediate booking state updates on the backend to prevent concurrent double-booking conflicts.",
      "Engineered role-based access rules supporting separate passenger dashboards and admin panels.",
      "Integrated secure mock payment module to handle ticket checkout safely.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "CSS", "Git", "GitHub"],
    liveUrl: "#",
    githubUrl: "https://github.com/kshitiz0310",
  },
];
