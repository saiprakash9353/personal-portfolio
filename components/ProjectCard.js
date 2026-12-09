"use client";

import { useState } from "react";
import { ExternalLink, Github } from "./Icons";

export default function ProjectCard({ project }) {
  const [linkNotice, setLinkNotice] = useState("");

  const handlePlaceholderClick = (label) => {
    setLinkNotice(
      `${label} link is a placeholder. Add the real URL for "${project.title}" in data/projects.js.`
    );
  };

  return (
    <article className="glass-card project-card">
      <div className="project-preview">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          width={800}
          height={480}
        />
        <span className="project-category-badge">{project.category}</span>
      </div>

      <div className="project-body">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>

        <div className="project-stack" aria-label="Technologies used">
          {project.techStack.map((tech) => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-actions">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <Github size={15} />
              <span>GitHub</span>
            </a>
          ) : (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => handlePlaceholderClick("GitHub repository")}
            >
              <Github size={15} />
              <span>GitHub</span>
            </button>
          )}

          {project.liveDemoUrl ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <ExternalLink size={15} />
              <span>Live Demo</span>
            </a>
          ) : (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => handlePlaceholderClick("Live Demo")}
            >
              <ExternalLink size={15} />
              <span>Live Demo</span>
            </button>
          )}
        </div>

        {linkNotice ? (
          <p className="project-link-note" role="status">
            {linkNotice}
          </p>
        ) : null}
      </div>
    </article>
  );
}
