"use client";

import { useMemo, useState } from "react";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

export default function Projects({ projects }) {
  const [selectedTech, setSelectedTech] = useState("All");

  const technologies = useMemo(() => {
    const unique = new Set();
    projects.forEach((project) => {
      project.techStack.forEach((tech) => unique.add(tech));
    });
    return ["All", ...Array.from(unique)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedTech === "All") return projects;
    return projects.filter((project) =>
      project.techStack.includes(selectedTech)
    );
  }, [projects, selectedTech]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">Projects</span>
            <h2 className="section-title">Featured Applications &amp; Concepts</h2>
            <p className="section-subtitle">
              Practical web projects showcasing my journey in frontend engineering, user experience design, and problem solving. Filter by technology below.
            </p>
          </div>
        </Reveal>

        <div
          className="filter-bar"
          role="group"
          aria-label="Filter projects by technology"
        >
          {technologies.map((tech) => (
            <button
              key={tech}
              type="button"
              className={`filter-btn ${selectedTech === tech ? "active" : ""}`}
              aria-pressed={selectedTech === tech}
              onClick={() => setSelectedTech(tech)}
            >
              {tech}
            </button>
          ))}
        </div>

        <Reveal>
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
