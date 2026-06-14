export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  link?: string;
}

export const certificationsData: Certification[] = [
  {
    id: "oracle-genai",
    title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    issuer: "Oracle Certified Professional",
    date: "Oct 2025",
    description:
      "Advanced certification focusing on designing, training, deploying, and managing generative AI models, LLMs, and retrieval-augmented generation (RAG) architectures on Oracle Cloud.",
  },
  {
    id: "scaler-dbms",
    title: "DBMS Course — Fundamentals & Advanced Concepts",
    issuer: "Scaler Academy",
    date: "Nov 2024",
    description:
      "Rigorous coursework mastering SQL, transaction isolation levels, indexing, normalization, and relational schema design.",
  },
  {
    id: "futureskills-prime",
    title: "Prompt Engineering: Parameters and Use Cases",
    issuer: "Futureskills Prime",
    date: "2025",
    description:
      "Hands-on certification in optimizing prompt structures, parameters (temperature, top-k/p), and implementing prompt design for production-grade AI applications.",
  },
];
