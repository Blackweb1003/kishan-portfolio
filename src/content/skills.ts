type SkillGroup = {
  category: string;
  skills: readonly string[];
};

export const skillGroups = [
  { category: "Languages", skills: ["Python", "JavaScript", "TypeScript", "SQL"] },
  { category: "Backend", skills: ["FastAPI", "Node.js", "Express.js", "REST APIs", "SQLAlchemy", "Pydantic", "JWT"] },
  { category: "Frontend", skills: ["React", "Tailwind CSS", "HTML", "CSS"] },
  { category: "Databases", skills: ["PostgreSQL", "SQLite"] },
  { category: "AI and ML", skills: ["NLP", "Sentence Transformers", "scikit-learn"] },
  { category: "Tools and infrastructure", skills: ["Git", "GitHub", "Docker", "Linux", "Postman", "AWS fundamentals"] },
] as const satisfies readonly SkillGroup[];
