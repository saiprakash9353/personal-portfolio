/**
 * Centralized Projects Data for Sai Prakash
 * -----------------------------------------
 * Add, edit, or delete projects directly in the `projectsData` array below.
 *
 * Fields:
 * - id: Unique string slug
 * - title: Project display title
 * - category: Short label shown on the card
 * - description: Concise summary of the project
 * - techStack: Array of technology names (automatically drives the filter bar!)
 * - image: Path to preview image inside /public/images/
 * - githubUrl: Leave "" until your repository URL is ready (shows placeholder state)
 * - liveDemoUrl: Leave "" until your live demo URL is ready (shows placeholder state)
 */

export const projectsData = [
  {
    id: "karnataka-tourism",
    title: "Karnataka Tourism Website",
    category: "Web Platform",
    description:
      "A web-based tourism platform designed to showcase Karnataka's tourist destinations and provide visitors with useful travel information.",
    techStack: ["HTML", "CSS", "JavaScript"],
    image: "/images/project-karnataka-tourism.svg",
    githubUrl: "",
    liveDemoUrl: "",
  },
  {
    id: "nammagram",
    title: "Nammagram – Community Application",
    category: "Community Web App",
    description:
      "A community-focused web application designed to connect local users, support community interactions, and provide a platform for sharing useful local information.",
    techStack: ["React", "JavaScript", "CSS"],
    image: "/images/project-nammagram.svg",
    githubUrl: "",
    liveDemoUrl: "",
  },
  {
    id: "smart-startups",
    title: "Smart Startups – AI Founder Productivity Suite",
    category: "AI Productivity Concept",
    description:
      "An AI-powered productivity platform concept designed to help startup founders manage workflows, improve productivity, and organize important business activities.",
    techStack: ["Next.js", "React", "JavaScript", "CSS"],
    image: "/images/project-smart-startups.svg",
    githubUrl: "",
    liveDemoUrl: "",
  },
];
