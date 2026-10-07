export type FeaturedWorkItem = {
  title: string;
  description: string;
  roles: string[];
  image: string;
};

export type ExperienceItem = {
  title: string;
  year: string;
  bulletPoints: string[];
};

export type EducationItem = {
  date: string;
  title: string;
  subtitle: string;
};

export type ProjectLink = {
  name: string;
  url: string;
};

export const servicesBedge : string[] = [
  "Software Engineering",
  "Full-Stack Development",
  "Backend Development",
  "API Design",
  "Web Applications",
  "Mobile Applications",
  "Database Design",
  "Distributed Systems",
  "System Programming",
  "Performance & Optimization",
  "Clean Architecture"
];

export const featuredWork: FeaturedWorkItem[] = [
  {
    title: "Branding + Web Design for Cleaning Services",
    description:
    "Developed a modern brand identity and a responsive web experience tailored for a professional cleaning company, focused on clarity and usability.",
    roles: ["UX Designer", "Framer Designer"],
    image: "/images/feature-work/feature-img-1.png",
  },
  {
    title: "Brand Identity for a Health Care Company",
    description:
    "Created a distinctive visual identity and design language to build trust and empathy for a forward-thinking health care provider.",
    roles: ["UX Designer", "Framer Designer"],
    image: "/images/feature-work/feature-img-2.png",
  },
];

export const experienceData: ExperienceItem[] = [
  {
    title: "Full-stack mobile app O'ser",
    year: "2026",
    bulletPoints: [
      "This is a mobile application that allows users to order food from local restaurants based on their location, with a focus on user experience and ease of use",
      "Implemented using React Native for the front-end, Node.js and Express for the back-end, and PostgreSQL for the database, with a focus on performance and scalability",
    ],
  },
  {
    title: "Compiler based on RISC-V Assembly",
    year: "2026",
    bulletPoints: [
      "This compiler uses a custom language called axel++ to generate RISC-V assembly code, which is then assembled and executed using the RARS simulator",
      "The compiler supports basic arithmetic operations, control flow, and function calls, with a focus on generating efficient assembly code and many other features",
      "The compiler is designed to be modular and extensible, allowing for easy addition of new features and optimizations",
      "Implemented using C for the compiler front-end and back-end, with RISC-V assembly for the generated code, and python to create project, tests and automate the compilation process",
    ],
  },
  {
    title: "RISC-V Assembly : Bitset library",
    year: "2026",
    bulletPoints: [
      "Full implementation of a low-level Bitset library in RISC-V assembly (dynamic allocation, set operations, cardinality)",
      "Precise memory management (alignment, size computation, system calls) with debugging using RARS and automated tests",
    ],
  },
  {
    title: "Full-stack - Flask app : Food Safety Inspection Data Platform",
    year: "2025",
    bulletPoints: [
      "A data-driven web platform built on top of Montreal's open food inspection records, designed to process, store, and expose inspection violation data for monitored establishments",
      "The system ingests public datasets, structures them into a persistent data model, and provides backend services to query, filter, and manage inspection records",
      "Implemented using Python / Flask",
    ],
  },
  {
    title: "Full-stack - Autograding correction platform",
    year: "2025",
    bulletPoints: [
      "Full academic platform for managing courses, sessions, assignments, groups, and submissions",
      "Architecture based on React, Node.js, MongoDB, and Mongoose",
    ],
  },
  {
    title: "ThreeJS : Sun-Earth-Satellite simulation",
    year: "2025",
    bulletPoints: [
      "Hierarchical modeling of an astronomical system with animated orbits",
      "Implementation of Lagrange points with synchronized orbital motion",
    ],
  },
  {
    title: "Rendering : Textured and animated 3D rendering",
    year: "2025",
    bulletPoints: [
      "This is a Google Maps like web application to visualize a box object in a 360 degree environment",
      "Implemented using ThreeJS",
    ],
  },
  {
    title: "RISC-V Assembly : Mini-libc",
    year: "2025",
    bulletPoints: [
      "Development of a custom libc implementation supporting printf, strcpy, etc.",
    ],
  },
  {
    title: "SDL : The Circles",
    year: "2023",
    bulletPoints: [
      "This game based in C using the SDL library",
      "This is based on the game made by the software engineer Terry Cavanagh",
    ],
  },
  {
    title: "Mobile App : Spotcloud",
    year: "2022",
    bulletPoints: [
      "A comprehensive social network based on the idea that everyone should be able to speak in public while remaining anonymous.",
      "Implemented using React-Native / MongoDB",
    ],
  },
];

export const educationData: EducationItem[] = [
  {
    date: "Sep 2015 - May 2019",
    title: "B.F.A. in Graphic Design",
    subtitle: "Pratt Institute - Brooklyn, NY",
  },
  {
    date: "Mar 2021 - Aug 2021",
    title: "UX Design Certificate",
    subtitle: "Google UX Design - Coursera",
  },
  {
    date: "Jan 2020 - Mar 2020",
    title: "Front-End Web Development Bootcamp",
    subtitle: "General Assembly - New York, NY",
  },
];

export const projectOverview = {
  caseStudies: [
    { name: "Food Inspection", url: "http://18.119.156.48:5000" },
    { name: "ThreeJS orbit", url: "http://18.119.156.48/5171_2/index.html" },
    {
      name: "ThreeJS 3D visualization",
      url: "http://18.119.156.48/5171_3/index.html",
    },
  ] satisfies ProjectLink[],
};
