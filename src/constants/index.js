import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  fsl,
  carrent,
  jobit,
  tripguide,
  threejs,
  db
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Native Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Database Design",
    icon: db,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "Assistant Manager",
    company_name: "Firstsource",
    icon: fsl,
    iconBg: "#dadeeeff",
    date: "May 2025 - Present",
    points: [
      "Leading design and development of GenAI-powered web applications.",
      "Spearheading cross-functional collaboration between teams.",
      "Mentoring junior developers and promoting coding best practices.",
      "Managing end-to-end project lifecycles for AI-driven tools.",
      "Driving innovation in AI product delivery using OpenAI APIs and automation tools",
    ],
  },
  {
    title: "Senior Software Engineer",
    company_name: "Firstsource",
    icon: fsl,
    iconBg: "#E6DEDD",
    date: "May 2024 - April 2025",
    points: [
      "Developed and deployed Generative AI models in enterprise applications.",
      "Architected scalable backend solutions using ASP.NET MVC and Entity Framework.",
      "Contributed to Cognitive Search and Email Automation platforms.",
      "Collaborated on CI/CD setup using Azure DevOps",
      "Achieved 40% process efficiency improvement.",
    ],
  },
  {
    title: "Junior Software Engineer",
    company_name: "Firstsource.com",
    icon: fsl,
    iconBg: "#ccccccff",
    date: "September 2021 - April 2024",
    points: [
      "Built Issue Management System and Escalation Platform using .NET Framework.",
      "Ensured seamless integration of REST APIs and web services.",
      "Conducted comprehensive unit and integration testing.",
      "Reduced defects by 25% through quality assurance practices.",
      "Worked on client-specific deliverables under tight deadlines.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Pratik proved me wrong.",
    name: "Batakeswar Panda",
    designation: "Director",
    company: "Geostrata",
    image: "https://randomuser.me/api/portraits/men/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Pratik does.",
    name: "Priya Banerjee",
    designation: "Advocate",
    company: "Calcutta High Court",
    image: "https://randomuser.me/api/portraits/women/5.jpg",
  },
  {
    testimonial:
      "After Pratik optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Rahul Kach",
    designation: "CTO",
    company: "Dairy Delights",
    image: "https://randomuser.me/api/portraits/men/6.jpg",
  },
];

const projects = [
  {
    name: "Car Rent",
    description:
      "Web-based platform that allows users to search, book, and manage car rentals from various providers, providing a convenient and efficient solution for transportation needs.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "https://github.com/",
  },
  {
    name: "Job IT",
    description:
      "Web application that enables users to search for job openings, view estimated salary ranges for positions, and locate available jobs based on their current location.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/",
  },
  {
    name: "Trip Guide",
    description:
      "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "supabase",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/",
  },
];

export { services, technologies, experiences, testimonials, projects };
