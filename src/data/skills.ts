export interface SkillCategory {
  title: string;
  skills: string[];
}

export const skillColumns: SkillCategory[][] = [
  [
    {
      title: "MERN Stack",
      skills: ["MongoDB", "Express.js", "React.js", "Node.js", "MERN Development"],
    },
    {
      title: "Languages",
      skills: ["Java", "JavaScript", "Python", "SQL"],
    },
  ],
  [
    {
      title: "CS Fundamentals",
      skills: [
        "Data Structures & Algorithms (DSA)",
        "Object-Oriented Programming (OOP)",
        "Database Management (DBMS)",
        "System Design (Basics)",
      ],
    },
    {
      title: "Tools & Platforms",
      skills: ["Git", "GitHub", "VS Code", "Firebase Auth", "JWT Authentication", "Gemini API"],
    },
  ],
];

export const marqueeTech = [
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Java",
  "JavaScript",
  "Python",
  "Data Structures",
  "Algorithms",
  "DBMS",
  "SQL",
  "Firebase",
  "JWT",
  "Git",
  "GitHub",
  "VS Code",
  "Gemini API",
  "SaaS Architectures",
];
