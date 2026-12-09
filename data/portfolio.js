/**
 * Centralized Portfolio Configuration for Sai Prakash
 * ---------------------------------------------------
 * Edit this file to update personal information, links, education,
 * skills, learning & development highlights, and achievements/certifications.
 *
 * Guidelines:
 * - Leave social URLs or resume path empty/placeholder until ready.
 * - For skills, `level` is optional. Use only "Beginner", "Learning", or "Familiar"
 *   if you want a label shown, or keep `null` to omit proficiency labels.
 * - Add real achievements or certifications to the respective arrays when earned.
 */

export const portfolioData = {
  personal: {
    fullName: "Sai Prakash",
    initials: "SP",
    professionalTitle: "Computer Science Engineering Student",
    heroHeadline: "Computer Science Engineering Student | Aspiring Software Developer",
    heroIntroduction:
      "Transforming ideas into practical digital experiences through code, creativity, and continuous learning.",
    availabilityStatus: "Open to Learning Opportunities",
    experienceStatus: "Fresher / Student",
    location: "India",
    email: "psai62824@gmail.com",
    phone: "9353093563",
    // Replace with your real photo path inside /public/images/ (e.g. "/images/sai-prakash.jpg")
    profileImage: "/images/profile-placeholder.svg",
    profileImageIsPlaceholder: true,
    // Place your PDF in /public/resume/Sai-Prakash-Resume.pdf and keep this path updated
    resumePath: "/resume/Sai-Prakash-Resume.pdf",
    typingRoles: [
      "Computer Science Student",
      "Java Developer",
      "Frontend Developer",
      "Aspiring Full Stack Developer",
      "Problem Solver",
    ],
  },

  socials: {
    github: {
      label: "GitHub",
      // Replace "" with your full GitHub profile URL, e.g. "https://github.com/yourusername"
      url: "",
      handle: "github.com/your-username",
    },
    linkedin: {
      label: "LinkedIn",
      // Replace "" with your full LinkedIn profile URL, e.g. "https://linkedin.com/in/yourprofile"
      url: "",
      handle: "linkedin.com/in/your-profile",
    },
  },

  about: {
    summary:
      "I hold a Diploma in Automobile Engineering and have transitioned into Computer Science to pursue my passion for technology and software development. I am currently pursuing B.E. in Computer Science and Engineering, continuously developing my programming, problem-solving, and full-stack development skills. I enjoy building practical applications and exploring innovative technologies.",
    careerGoal:
      "To become a skilled software developer, build impactful technology solutions, and pursue opportunities in software development and engineering.",
    transitionStages: [
      {
        stage: "01",
        title: "Automobile Engineering",
        subtitle: "Foundation in Systems & Mechanics",
        description:
          "Completed a Diploma in Automobile Engineering, building structured analytical thinking, hardware-level troubleshooting, and engineering discipline.",
        iconName: "Cog",
      },
      {
        stage: "02",
        title: "Computer Science Engineering",
        subtitle: "Transition into Computing",
        description:
          "Moved into B.E. Computer Science and Engineering at Sahyadri College of Engineering & Management to channel engineering curiosity into software and algorithms.",
        iconName: "Cpu",
      },
      {
        stage: "03",
        title: "Software Development",
        subtitle: "Building Practical Digital Solutions",
        description:
          "Focusing on programming fundamentals, responsive frontend engineering with React & Next.js, and full-stack problem solving.",
        iconName: "Code2",
      },
    ],
    highlights: [
      {
        title: "Engineering Mindset",
        description:
          "Combining hands-on mechanical problem-solving from my diploma with structured software design.",
      },
      {
        title: "Passion for Technology",
        description:
          "Driven by curiosity to understand how modern web platforms, interfaces, and software systems work end-to-end.",
      },
      {
        title: "Continuous Growth",
        description:
          "Dedicated to consistent daily coding practice, building real applications, and preparing for engineering opportunities.",
      },
    ],
  },

  education: [
    {
      id: "be-cse",
      degree: "B.E. Computer Science and Engineering",
      institution: "Sahyadri College of Engineering & Management",
      institutionNote: "Autonomous Institution",
      status: "Second Year – Third Semester",
      badge: "Current",
      description:
        "Building strong foundations in core computer science, programming languages, data structures, and modern web application development.",
      iconName: "GraduationCap",
    },
    {
      id: "diploma-auto",
      degree: "Diploma in Automobile Engineering",
      institution: "Previous Technical Education",
      institutionNote: "Completed prior to transitioning to Computer Science",
      status: "Completed",
      badge: "Foundation",
      description:
        "Developed practical engineering discipline, technical troubleshooting skills, and systematic problem-solving before pivoting to software engineering.",
      iconName: "Wrench",
    },
  ],

  skillCategories: [
    {
      id: "languages",
      title: "Programming Languages",
      description: "Core languages used for logic, problem solving, and application development.",
      iconName: "Terminal",
      skills: [
        { name: "Java", iconKey: "java", level: null },
        { name: "C", iconKey: "c", level: null },
        { name: "C++", iconKey: "cpp", level: null },
        { name: "JavaScript", iconKey: "javascript", level: null },
      ],
    },
    {
      id: "frontend",
      title: "Frontend Development",
      description: "Technologies for crafting clean, responsive, and interactive user interfaces.",
      iconName: "Layout",
      skills: [
        { name: "HTML", iconKey: "html", level: null },
        { name: "CSS", iconKey: "css", level: null },
        { name: "React", iconKey: "react", level: null },
        { name: "Next.js", iconKey: "nextjs", level: null },
      ],
    },
    {
      id: "tools",
      title: "Tools & Environment",
      description: "Version control, editors, and developer workflows I use every day.",
      iconName: "Wrench",
      skills: [
        { name: "Git", iconKey: "git", level: null },
        { name: "GitHub", iconKey: "github", level: null },
        { name: "VS Code", iconKey: "vscode", level: null },
        { name: "Antigravity", iconKey: "antigravity", level: null },
      ],
    },
  ],

  learningAndDevelopment: {
    statusLabel: "Fresher / Student",
    subtitle:
      "Actively building engineering depth through academic coursework, self-directed programming, and hands-on personal projects.",
    tracks: [
      {
        id: "academic-learning",
        title: "Academic Learning",
        tag: "B.E. CSE Coursework",
        description:
          "Pursuing B.E. in Computer Science and Engineering at Sahyadri College of Engineering & Management (2nd Year, 3rd Semester), strengthening fundamentals in computing and software design.",
        iconName: "BookOpen",
      },
      {
        id: "programming-practice",
        title: "Programming Practice",
        tag: "Core Languages",
        description:
          "Practicing structured problem solving and algorithmic thinking across Java, C, C++, and JavaScript to build clean, reliable code.",
        iconName: "Code2",
      },
      {
        id: "personal-projects",
        title: "Personal Projects",
        tag: "Applied Learning",
        description:
          "Designing and developing practical web applications—such as Karnataka Tourism Website, Nammagram, and Smart Startups—to translate concepts into working interfaces.",
        iconName: "FolderGit2",
      },
      {
        id: "tech-exploration",
        title: "Technology Exploration",
        tag: "Modern Web & AI",
        description:
          "Exploring React, Next.js App Router, responsive CSS architecture, and AI-assisted productivity workflows using modern developer tools.",
        iconName: "Compass",
      },
      {
        id: "continuous-development",
        title: "Continuous Skill Development",
        tag: "Long-Term Focus",
        description:
          "Applying the persistence gained from transitioning from Automobile Engineering to Computer Science toward becoming a well-rounded full-stack software developer.",
        iconName: "TrendingUp",
      },
    ],
  },

  achievementCategories: [
    {
      id: "certifications",
      title: "Certifications",
      iconName: "Award",
      emptyMessage: "No certifications added yet.",
      placeholderHint: "Add completed course or technical certification details in data/portfolio.js.",
      items: [],
    },
    {
      id: "hackathons",
      title: "Hackathons",
      iconName: "Zap",
      emptyMessage: "No hackathon entries added yet.",
      placeholderHint: "Add hackathon participations, team projects, or outcomes in data/portfolio.js.",
      items: [],
    },
    {
      id: "technical-events",
      title: "Technical Events",
      iconName: "Calendar",
      emptyMessage: "No technical events added yet.",
      placeholderHint: "Add coding contests, tech fests, or symposium participations in data/portfolio.js.",
      items: [],
    },
    {
      id: "workshops",
      title: "Workshops",
      iconName: "Presentation",
      emptyMessage: "No workshops added yet.",
      placeholderHint: "Add hands-on workshops or bootcamps attended in data/portfolio.js.",
      items: [],
    },
    {
      id: "awards",
      title: "Awards",
      iconName: "Trophy",
      emptyMessage: "No awards added yet.",
      placeholderHint: "Add recognitions or honors earned in data/portfolio.js.",
      items: [],
    },
    {
      id: "academic-achievements",
      title: "Academic Achievements",
      iconName: "GraduationCap",
      emptyMessage: "No academic achievements added yet.",
      placeholderHint: "Add academic milestones or honors in data/portfolio.js.",
      items: [],
    },
  ],

  navigation: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "education", label: "Education" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "achievements", label: "Achievements" },
    { id: "contact", label: "Contact" },
  ],
};
