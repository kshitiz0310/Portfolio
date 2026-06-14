export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  bullets: string[];
  tech: string[];
}

export const experiences: Experience[] = [
  {
    id: "industrial-training",
    role: "Full Stack Web Development Intern (Industrial Training)",
    company: "GLA University (Mathura, UP)",
    period: "June 2025 — July 2025",
    bullets: [
      "Completed intensive job-oriented training covering advanced server design, database management, and UI architecture.",
      "Gained hands-on experience in full-stack architecture including deployment setups, Git workflows, and API design patterns.",
      "Designed and built A Smart Bus Booking System as a capstone project, leading the frontend development team.",
      "Adopted Agile practices, participating in daily standups and incremental feature sprints to manage codebase progress.",
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Git", "Agile Methodologies"],
  },
];
