export const siteConfig = {
  name: "Luiz Gustavo",
  title: "Mid-level Software Developer",
  description: "Portfolio website of Luiz Gustavo",
  accentColor: "#1d4ed8",
  // Leave any of these out to hide its icon.
  social: {
    github: "https://github.com/LuizGX",
    email: "luizxvr@hotmail.com",
    linkedin: "https://www.linkedin.com/in/luizgx/",
    // twitter: "https://x.com/yourhandle",
  } as { github?: string; email?: string; linkedin?: string; twitter?: string },
  aboutMe:
    "I'm a developer who enjoys turning ideas into real products, from the first sketch to deployment. I like learning new tools, writing maintainable code and solving practical problems.",
  contactMessage:
    "I'm open to new opportunities, freelance work and collaborations. Whether you have a question or just want to say hi, my inbox is always open.",
  skills: ["JavaScript", "TypeScript", "React", "Node.js", "Python", "Git"],
  projects: [
    {
      name: "Portfolio",
      description:
        "This site: a personal portfolio built with Astro and Tailwind CSS, deployed to GitHub Pages with GitHub Actions.",
      link: "https://github.com/LuizGX/LuizGX.github.io",
      skills: ["Astro", "Tailwind CSS", "TypeScript"],
    },
  ],
  // Add entries to show the Experience and Education sections, e.g.
  // { company: "Company", title: "Developer", dateRange: "2024 - Present", bullets: ["..."] }
  experience: [] as { company: string; title: string; dateRange: string; bullets: string[] }[],
  // { school: "University", degree: "B.Sc. Computer Science", dateRange: "2020 - 2024", achievements: ["..."] }
  education: [] as { school: string; degree: string; dateRange: string; achievements: string[] }[],
};
