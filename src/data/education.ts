export interface Education {
  id: string;
  degree: string;
  school: string;
  period: string;
  location: string;
  details: string[];
}

export const educationData: Education[] = [
  {
    id: "gla-university",
    degree: "Bachelor of Technology in Computer Science (B.Tech CSE)",
    school: "GLA University",
    period: "Sep 2023 — May 2027 (Expected)",
    location: "Mathura, UP",
    details: [
      "Specializing in Full Stack Software Development and AI integration.",
      "Key Core Coursework: Data Structures & Algorithms (DSA), Object-Oriented Programming (OOP), Database Management Systems (DBMS).",
      "Maintained a strong academic record, actively participating in developer student groups and coding contests.",
    ],
  },
  {
    id: "high-school",
    degree: "High School & Intermediate (PCM)",
    school: "Ambika Devi High School",
    period: "June 2018 — May 2022",
    location: "Mirzapur, UP",
    details: [
      "Completed secondary education and Intermediate board with focus on Physics, Chemistry, and Mathematics (PCM).",
    ],
  },
];
