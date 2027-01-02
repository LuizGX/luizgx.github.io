// Site content. Shared data lives in `shared`; anything with words in it has
// an English (`en`) and Portuguese (`pt`) version. Components call
// getConfig(Astro.currentLocale) to get the right one.

export const languages = {
  en: { label: "EN", name: "English", htmlLang: "en", path: "/" },
  pt: { label: "PT", name: "Português", htmlLang: "pt-BR", path: "/pt/" },
} as const;
export type Lang = keyof typeof languages;

const shared = {
  name: "Luiz Gustavo",
  accentColor: "#1d4ed8",
  // Leave any of these out to hide its icon.
  social: {
    github: "https://github.com/LuizGX",
    email: "luizxvr@hotmail.com",
    linkedin: "https://www.linkedin.com/in/luizgx/",
    // twitter: "https://x.com/yourhandle",
  } as { github?: string; email?: string; linkedin?: string; twitter?: string },
  skills: ["React", "Java", "Figma", "JavaScript", "Node.js", "Flutter"],
};

type Project = {
  name: string;
  description: string;
  link?: string;
  /** Playable/live version, opened in a new tab from a "Play" button. */
  demo?: string;
  /** "play" (default) for games; "demo" shows "Live demo" instead. */
  demoKind?: "play" | "demo";
  /** No demo yet: show the Play button disabled, with a "Coming soon" tooltip. */
  comingSoon?: boolean;
  skills: string[];
  /** Year it was made, as shown on the card, e.g. "2019". */
  date?: string;
  /** File name in src/assets/projects/, e.g. "damas-ionic.png". Shown as a
   * square (center-cropped), so 1:1 at 480x480 or larger works best. */
  image?: string;
  imageAlt?: string;
  /** Animated preview in src/assets/projects/, shown over the image on hover. */
  hoverImage?: string;
};
type Job = { company: string; title: string; dateRange: string; bullets: string[] };
type School = { school: string; degree: string; dateRange: string; achievements: string[] };

const content = {
  en: {
    title: "Mid-level Software Developer",
    description: "Portfolio website of Luiz Gustavo",
    aboutMe:
      "Full-stack developer with experience since 2019 on national and international projects. I specialize in React and Java and build and maintain enterprise systems with RESTful APIs, automated testing and CI/CD pipelines. I'm used to agile (Scrum) teams, and I care about clean code, responsive design and working well with distributed teams.\n\nI'm fluent in Portuguese and English and comfortable working in multicultural, international environments.",
    contactMessage:
      "I'm open to new full-time opportunities and collaborations. If you have a question or just want to say hi, feel free to reach out. My inbox is always open.",
    projects: [
      {
        name: "Magic Chess",
        date: "2027",
        description:
          "Chess with a deck of cards: spend mana to summon pieces, shield them, curse squares or turn a bishop into a rook, then make your move. Play against an AI with four difficulty levels, build your own 20-card decks, or print the cards and play on a real board. The interface is in Portuguese.",
        link: "https://github.com/LuizGX/Magic-Chess",
        demo: "https://luizgx.dev/Magic-Chess/",
        skills: ["JavaScript", "Web Workers", "SVG"],
        image: "magic-chess.png",
        hoverImage: "magic-chess-hover.webp",
        imageAlt: "Magic Chess board in the middle of a game, with two enchanted knights outlined in gold and a hand of five cards below it",
      },
      {
        name: "Strain Contain",
        date: "2026",
        demo: "https://luizgx.dev/strain-contain/",
        description:
          "Arcade-style game where stripes slide across the board. Press a row's key at the right moment to smash the viruses with your petri dishes, but be careful not to hit the chasing lab-grown red cells. It features four difficulty levels, high scores, stats, keyboard and controller support. P2P online mode, Computer versus and local versus mode. Don't forget to browse the themes!",
        skills: ["JavaScript", "Canvas", "Web Audio", "PeerJS"],
        image: "strain-contain.png",
        hoverImage: "strain-contain-hover.webp",
        imageAlt: "Strain Contain game board on a dark metal grid: four rows of petri dishes, with two stripes of green viruses and red cells sliding in across the board from opposite sides, plus score, lives, speed and combo panels",
      },
      {
        name: "Component Library",
        date: "2025",
        description:
          "Reusable React component library documented in Storybook: components, variants and live, editable props. Built to speed up new applications and to practise front-end best practices.",
        link: "https://github.com/LuizGX/component-library",
        demo: "https://luizgx.dev/component-library/",
        demoKind: "demo",
        skills: ["React", "Storybook", "Sass"],
        image: "component-library.png",
        hoverImage: "component-library-hover.webp",
        imageAlt: "Component library overview showing text inputs, primary buttons in three states, checkboxes, an actions menu, a select and a search field",
      },
      {
        name: "Checkers Game",
        date: "2019",
        description:
          "Two-player checkers game for mobile, built with Ionic and Angular. Tapping a piece highlights its possible moves, players take turns, and pieces capture by jumping over the opponent's.",
        link: "https://github.com/LuizGX/damas_Ionic",
        demo: "https://luizgx.dev/damas_Ionic/",
        skills: ["Ionic", "Angular", "TypeScript"],
        image: "damas-ionic.png",
        hoverImage: "damas-ionic-hover.webp",
        imageAlt: "Checkers board with blue pieces at the top and red pieces at the bottom",
      },
    ] as Project[],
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
    ] as Job[],
    education: [
      {
        school: "Federal Institute of Triângulo Mineiro (IFTM)",
        degree: "Associate Degree in Systems Analysis and Development",
        dateRange: "2018 - 2021",
        achievements: [],
      },
      {
        school: "Federal Institute of Triângulo Mineiro (IFTM)",
        degree: "Bachelor's in Computer Engineering",
        dateRange: "2015 - 2018 (not completed)",
        achievements: [],
      },
    ] as School[],
    ui: {
      hello: "Hello! 👋",
      iAm: "I'm",
      home: "Home",
      about: "About",
      aboutHeading: "About Me",
      projects: "Projects",
      experience: "Experience",
      education: "Education",
      contact: "Contact",
      sayHello: "Say hello",
      email: "Email",
      rights: "All rights reserved.",
      mainNav: "Main",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      toNight: "Switch to night mode",
      toDay: "Switch to day mode",
      language: "Language",
      play: "Play",
      demo: "Live demo",
      code: "Code",
      comingSoon: "Coming soon",
      newTab: "opens in a new tab",
    },
  },

  pt: {
    title: "Desenvolvedor de Software Pleno",
    description: "Portfólio de Luiz Gustavo",
    aboutMe:
      "Desenvolvedor full-stack com experiência desde 2019 em projetos nacionais e internacionais. Sou especializado em React e Java e desenvolvo e mantenho sistemas corporativos com APIs RESTful, testes automatizados e pipelines de CI/CD. Estou acostumado a trabalhar em times ágeis (Scrum) e me importo com código limpo, design responsivo e uma boa colaboração com times distribuídos.\n\nSou fluente em português e inglês e me sinto à vontade trabalhando em ambientes multiculturais e internacionais.",
    contactMessage:
      "Estou aberto a novas oportunidades em tempo integral e a colaborações. Se você tiver alguma dúvida ou só quiser dar um oi, fique à vontade para entrar em contato. Minha caixa de entrada está sempre aberta.",
    projects: [
      {
        name: "Magic Chess",
        date: "2027",
        description:
          "Xadrez com um deck de cartas: gaste mana para invocar peças, protegê-las com escudos, amaldiçoar casas ou transformar um bispo em torre, e depois faça seu lance. Jogue contra uma IA com quatro níveis de dificuldade, monte seus próprios decks de 20 cartas ou imprima as cartas para jogar em um tabuleiro de verdade.",
        link: "https://github.com/LuizGX/Magic-Chess",
        demo: "https://luizgx.dev/Magic-Chess/",
        skills: ["JavaScript", "Web Workers", "SVG"],
        image: "magic-chess.png",
        hoverImage: "magic-chess-hover.webp",
        imageAlt: "Tabuleiro do Magic Chess no meio de uma partida, com dois cavalos encantados contornados em dourado e uma mão de cinco cartas embaixo",
      },
      {
        name: "Strain Contain",
        date: "2026",
        demo: "https://luizgx.dev/strain-contain/",
        description:
          "Jogo estilo arcade em que faixas deslizam pelo tabuleiro. Aperte a tecla da fileira no momento certo para esmagar os vírus com suas placas de Petri, mas cuidado para não acertar as células vermelhas cultivadas em laboratório que vêm logo atrás. Tem quatro níveis de dificuldade, recordes, estatísticas e suporte a teclado e controle. Modo online P2P, versus contra o computador e versus local. Não deixe de explorar os temas!",
        skills: ["JavaScript", "Canvas", "Web Audio", "PeerJS"],
        image: "strain-contain.png",
        hoverImage: "strain-contain-hover.webp",
        imageAlt: "Tabuleiro do jogo Strain Contain sobre uma grade de metal escura: quatro fileiras de placas de Petri, com duas faixas de vírus verdes e células vermelhas atravessando o tabuleiro por lados opostos, além dos painéis de pontuação, vidas, velocidade e combo",
      },
      {
        name: "Biblioteca de Componentes",
        date: "2025",
        description:
          "Biblioteca de componentes React reutilizáveis documentada no Storybook: componentes, variações e propriedades editáveis ao vivo. Criada para agilizar novas aplicações e praticar boas práticas de front-end.",
        link: "https://github.com/LuizGX/component-library",
        demo: "https://luizgx.dev/component-library/",
        demoKind: "demo",
        skills: ["React", "Storybook", "Sass"],
        image: "component-library.png",
        hoverImage: "component-library-hover.webp",
        imageAlt: "Visão geral da biblioteca de componentes com campos de texto, botões primários em três estados, checkboxes, menu de ações, select e campo de busca",
      },
      {
        name: "Jogo de Damas",
        date: "2019",
        description:
          "Jogo de damas para dois jogadores em dispositivos móveis, feito com Ionic e Angular. Ao tocar em uma peça, os movimentos possíveis são destacados; os jogadores alternam as jogadas e capturam peças adversárias pulando sobre elas.",
        link: "https://github.com/LuizGX/damas_Ionic",
        demo: "https://luizgx.dev/damas_Ionic/",
        skills: ["Ionic", "Angular", "TypeScript"],
        image: "damas-ionic.png",
        hoverImage: "damas-ionic-hover.webp",
        imageAlt: "Tabuleiro de damas com peças azuis em cima e vermelhas embaixo",
      },
    ] as Project[],
    experience: [
      {
        company: "QAT Global",
        title: "Analista Programador",
        dateRange: "2021 - 2025",
        bullets: [
          "Manutenção e evolução de um sistema multinacional de gestão de requisitos (Jama Software).",
          "Migração de código legado em ExtJS para ReactJS, com foco em design responsivo.",
          "Desenvolvimento de componentes reutilizáveis para um framework interno com ReactJS e Storybook.",
          "Criação e manutenção de APIs RESTful em Java.",
          "Testes unitários e de integração com Jasmine e Karma no front-end e JUnit no back-end.",
          "Automação de pipelines de CI/CD para builds, testes e deploys.",
          "Aplicação de boas práticas de front-end (CSS BEM, pull requests, code reviews) e apresentações técnicas (desk reviews) em inglês para o time dos EUA.",
        ],
      },
      {
        company: "Oficina5",
        title: "Trainee",
        dateRange: "2019",
        bullets: [
          "Desenvolvimento de um app em Ionic para cadastro de crianças em situação de vulnerabilidade, usado por voluntários em todo o Brasil.",
          "Desenvolvimento de um app IoT em Flutter para monitoramento em tempo real de máquinas industriais, com notificações via Firebase e suporte a ambientes de internet e intranet.",
        ],
      },
    ] as Job[],
    education: [
      {
        school: "Instituto Federal do Triângulo Mineiro (IFTM)",
        degree: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
        dateRange: "2018 - 2021",
        achievements: [],
      },
      {
        school: "Instituto Federal do Triângulo Mineiro (IFTM)",
        degree: "Bacharelado em Engenharia de Computação",
        dateRange: "2015 - 2018 (incompleto)",
        achievements: [],
      },
    ] as School[],
    ui: {
      hello: "Olá! 👋",
      iAm: "Eu sou",
      home: "Início",
      about: "Sobre",
      aboutHeading: "Sobre Mim",
      projects: "Projetos",
      experience: "Experiência",
      education: "Formação",
      contact: "Contato",
      sayHello: "Diga olá",
      email: "E-mail",
      rights: "Todos os direitos reservados.",
      mainNav: "Principal",
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
      toNight: "Mudar para o modo noturno",
      toDay: "Mudar para o modo diurno",
      language: "Idioma",
      play: "Jogar",
      demo: "Ver demo",
      code: "Código",
      comingSoon: "Em breve",
      newTab: "abre em uma nova aba",
    },
  },
};

export function getConfig(locale: string | undefined) {
  const lang: Lang = locale === "pt" ? "pt" : "en";
  return { ...shared, ...content[lang], lang };
}

// Brand colours for the social icons (hero, contact cards, footer).
export const socialColors = {
  email: "#EA4335",
  linkedin: "#0A66C2",
  twitter: "#000000",
  github: "var(--color-github)",
};
