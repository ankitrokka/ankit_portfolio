// Everything the site says lives here. Edit this file to update the page.

export const person = {
  name: "Ankit Rokka",
  headline: "Full stack software engineer",
  intro:
    "I’m Ankit Rokka, from Kathmandu, Nepal. I build web applications from the screen to the database, using Next.js and React on the front, and NestJS, PostgreSQL and MongoDB behind it.",
  email: "ankitrokka3@gmail.com",
  github: "https://github.com/ankitrokka",
  linkedin: "https://www.linkedin.com/in/ankit-rokka-b50b2617b/",
};

export const about = [
  "I’m a software engineer who works across the whole stack. While studying Computing at Islington College in Kathmandu, I joined Inicrea Technologies, where I moved from intern to Associate Backend Developer.",
  "At Inicrea I worked on a restaurant product, a company-wide HR system and the company’s own website. I also built Nepal Events, a complete platform for booking events and venues.",
  "I like to take a feature all the way through: design the database, build and document the API, connect the interface, and get it running in production.",
];

export const projects = [
  {
    id: "dinetrack",
    name: "DineTrack",
    kind: "Restaurant POS and billing software, Inicrea Technologies",
    text: "A product for restaurants in Nepal that brings tables, orders, billing and staff into one place.",
    role: "Backend developer on the Inicrea team, from database schema to deployment",
    points: ["Full menu upload from one CSV file", "PDF invoice generation", "Real-time seating", "Staff management"],
    stack: ["NestJS", "PostgreSQL", "Swagger"],
  },
  {
    id: "events",
    name: "Nepal Events",
    kind: "Event and venue platform",
    text: "One place to discover, book and manage events and venues across Nepal.",
    role: "Full stack developer: the website, the API and the database",
    points: ["Event and venue discovery", "Online booking", "Event and venue management", "REST API behind a Next.js site"],
    stack: ["Next.js", "NestJS", "PostgreSQL"],
  },
  {
    id: "hr",
    name: "HR and internal management system",
    kind: "Company-wide system, Inicrea Technologies",
    text: "The dev, marketing and HR teams work in one system, with access based on each person’s role.",
    role: "Backend developer: APIs, database design and access control",
    points: ["Role-based access", "Task assignment", "Payroll and leave self-service", "Client and lead tracking"],
    stack: ["MongoDB", "REST APIs", "Docker"],
  },
];

export const jobs = [
  {
    role: "Associate Backend Developer",
    place: "Inicrea Technologies, Kathmandu",
    dates: "Sep 2025 – Sep 2026",
    text: "Built the backend for the company website and its internal management system. Designed the APIs and database schemas, and packaged the services with Docker for deployment.",
  },
  {
    role: "Backend Developer Intern",
    place: "Inicrea Technologies, Kathmandu",
    dates: "Jun 2025 – Sep 2025",
    text: "Worked on DineTrack from schema to production. Improved query efficiency with joins and indexing, and documented the APIs in Swagger.",
  },
  {
    role: "Technical Administrator",
    place: "AAJ Property LLC, Dubai (remote)",
    dates: "Jan 2022 – May 2023",
    text: "Kept property listings and records accurate across platforms, and gave technical support to the teams using them.",
  },
];

export const services = [
  { id: "frontend", name: "Frontend", text: "Responsive pages and dashboards that connect cleanly to the API.", tools: "React, Next.js, TypeScript, JavaScript, HTML, CSS" },
  { id: "backend", name: "Backend", text: "REST APIs with sign-in, roles and clear documentation.", tools: "NestJS, Node.js, Express.js, Django, Swagger" },
  { id: "databases", name: "Databases", text: "Schemas designed around the real work, with fast queries.", tools: "PostgreSQL, MongoDB, MySQL, SQL" },
  { id: "deployment", name: "Deployment", text: "Containerised services, shipped to production.", tools: "Docker, Docker Compose, Git, GitHub" },
];

export const education = {
  degree: "BSc (Hons) Computing",
  school: "Islington College, London Metropolitan University",
  dates: "2023 – 2026",
};

export const certificates = [
  "AWS Academy Cloud Foundations",
  "AWS Academy Data Engineering",
  "AWS Academy Machine Learning Foundations",
  "AWS Academy Machine Learning for NLP",
  "Node.js, LinkedIn Learning",
  "Python and Django (100 hours), Neosphere",
];
