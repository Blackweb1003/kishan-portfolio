type SkillGroup = {
  category: string;
  skills: readonly string[];
};

export const skillGroups = [
  { category: "Languages", skills: ["Python", "JavaScript", "TypeScript", "SQL"] },
  { category: "Backend", skills: ["FastAPI", "REST APIs", "SQLAlchemy", "Pydantic", "JWT"] },
  { category: "Frontend", skills: ["React", "HTML", "CSS"] },
  { category: "Databases", skills: ["PostgreSQL", "SQLite"] },
  { category: "AI and ML", skills: ["NLP", "Sentence Transformers", "scikit-learn"] },
  { category: "Tools and infrastructure", skills: ["Git", "GitHub", "Docker", "Linux", "Postman", "AWS fundamentals"] },
] as const satisfies readonly SkillGroup[];
