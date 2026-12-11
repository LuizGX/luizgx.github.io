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
    "Full-stack developer building software since 2019 on both national and international projects. I'm proficient in ReactJS and Java and used to working in agile (Scrum) teams, maintaining and evolving enterprise systems with RESTful APIs, automated testing and CI/CD. I care about clean code, responsive design and collaboration in distributed teams.\n\nProficient in Portuguese and English, with the ability to collaborate in multicultural and international environments.",
  contactMessage:
    "I'm open to new opportunities, freelance work and collaborations. Whether you have a question or just want to say hi, my inbox is always open.",
  skills: ["React", "Angular", "ExtJS", "JavaScript", "HTML5", "CSS3", "SCSS", "Bootstrap", "Java", "Node.js", "Python", "Flutter", "Ionic", "Git", "CI/CD", "Figma"],
  projects: [
    {
      name: "Portfolio",
      description:
        "This site: a personal portfolio built with Astro and Tailwind CSS, deployed to GitHub Pages with GitHub Actions.",
      link: "https://github.com/LuizGX/LuizGX.github.io",
      skills: ["Astro", "Tailwind CSS", "TypeScript"],
    },
  ],
  experience: [
    {
      company: "QAT Global",
      title: "Programmer Analyst",
      dateRange: "2021 - 2025",
      bullets: [
        "Maintained and evolved a multinational requirements management system (Jama Software).",
        "Migrated legacy ExtJS code to ReactJS with a focus on responsive design.",
        "Built reusable components for an internal framework using ReactJS and Storybook.",
        "Created and maintained RESTful APIs in Java.",
        "Wrote unit and integration tests with Jasmine and Karma on the front end and JUnit on the back end.",
        "Automated CI/CD pipelines for builds, tests and deployments.",
        "Applied front-end best practices (CSS BEM, pull requests, code reviews) and gave technical presentations (desk reviews) in English to the U.S. team.",
      ],
    },
    {
      company: "Oficina5",
      title: "Trainee",
      dateRange: "2019",
      bullets: [
        "Developed an Ionic app for registering underprivileged children, used by volunteers across Brazil.",
        "Developed a Flutter IoT app for real-time monitoring of industrial machines, with Firebase notifications and support for both internet and intranet environments.",
      ],
    },
  ],
  education: [
    {
      school: "Federal Institute of Triângulo Mineiro (IFTM)",
      degree: "Associate Degree in Systems Analysis and Development",
      dateRange: "2018 - 2021",
      achievements: [] as string[],
    },
    {
      school: "Federal Institute of Triângulo Mineiro (IFTM)",
      degree: "Bachelor's in Computer Engineering",
      dateRange: "2015 - 2018 (not completed)",
      achievements: [] as string[],
    },
  ],
};
