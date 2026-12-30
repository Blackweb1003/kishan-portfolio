type Profile = {
  fullName: string;
  displayName: string;
  title: string;
  specialization: string;
  intro: string;
  about: readonly string[];
  education: {
    degree: string;
    college: string;
    startYear: number;
    endYear: number;
    status: "Completed";
  };
  email: string;
  resume: `/resume/${string}.pdf`;
  links: {
    github: `https://github.com/${string}`;
    linkedin: `https://www.linkedin.com/in/${string}`;
  };
};

export const profile = {
  fullName: "Kishan Narendra Malkam",
  displayName: "Kishan Malkam",
  title: "Full-Stack Developer",
  specialization: "Backend Engineering and Applied AI",
  intro: "I build web applications from API to interface, with a focus on backend engineering and applied AI.",
  about: [
    "My background is in artificial intelligence and data science. In full-stack development, I’m drawn to what happens behind the interface: how data is modeled and what makes an API straightforward to use.",
    "I’m particularly interested in using natural language processing for practical tasks, such as matching resumes to job descriptions.",
  ],
  education: {
    degree: "B.E. in Artificial Intelligence and Data Science",
    college: "D.Y. Patil Institute of Technology, Pimpri, Pune",
    startYear: 2022,
    endYear: 2026,
    status: "Completed",
  },
  email: "kishanmalkam255@gmail.com",
  resume: "/resume/Kishan_Malkam_Portfolio_Resume.pdf",
  links: {
    github: "https://github.com/Blackweb1003",
    linkedin: "https://www.linkedin.com/in/kishan-malkam-a3a361298",
  },
} as const satisfies Profile;
