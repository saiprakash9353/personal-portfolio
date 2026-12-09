"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from "./Icons";

export default function Hero({ personal, socials }) {
  const roles = personal.typingRoles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState(roles[0] || "");
  const [isDeleting, setIsDeleting] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [checkingResume, setCheckingResume] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !roles.length) {
      return;
    }

    const currentRole = roles[roleIndex];
    let timeoutDelay = isDeleting ? 45 : 85;

    if (!isDeleting && displayText === currentRole) {
      timeoutDelay = 1700;
    } else if (isDeleting && displayText === "") {
      timeoutDelay = 300;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setIsDeleting(true);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else if (isDeleting) {
        setDisplayText(currentRole.slice(0, displayText.length - 1));
      } else {
        setDisplayText(currentRole.slice(0, displayText.length + 1));
      }
    }, timeoutDelay);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, roles]);

  const handleResumeDownload = async () => {
    setFeedback("");
    if (!personal.resumePath) {
      setFeedback(
        "Resume file path is not configured yet. Add your PDF to public/resume/Sai-Prakash-Resume.pdf."
      );
      return;
    }

    setCheckingResume(true);
    try {
      const response = await fetch(personal.resumePath, { method: "HEAD" });
      if (response.ok) {
        const link = document.createElement("a");
        link.href = personal.resumePath;
        link.download = "Sai-Prakash-Resume.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setFeedback("Downloading resume...");
      } else {
        setFeedback(
          "Resume PDF not added yet. Place your file at public/resume/Sai-Prakash-Resume.pdf to enable downloads."
        );
      }
    } catch {
      setFeedback(
        "Resume PDF not added yet. Place your file at public/resume/Sai-Prakash-Resume.pdf to enable downloads."
      );
    } finally {
      setCheckingResume(false);
    }
  };

  const handlePlaceholderSocial = (platformName) => {
    setFeedback(
      `${platformName} profile link is a placeholder. Add your actual ${platformName} URL in data/portfolio.js.`
    );
  };

  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid" />
        <div className="hero-orb" />
      </div>

      <div className="container hero-grid-layout">
        <div>
          <div className="pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{personal.availabilityStatus}</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m{" "}
            <span className="hero-title-accent">{personal.fullName}</span>
          </h1>

          <p className="hero-subtitle">{personal.heroHeadline}</p>

          <div className="hero-typing-row" aria-live="polite">
            <Terminal size={16} aria-hidden="true" />
            <span>&gt;</span>
            <span className="typing-text">{displayText}</span>
            <span className="typing-cursor" aria-hidden="true" />
          </div>

          <p className="hero-intro">{personal.heroIntroduction}</p>

          <div className="hero-cta-group">
            <a href="#projects" className="btn btn-primary">
              <span>View My Projects</span>
              <ArrowRight size={17} />
            </a>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleResumeDownload}
              disabled={checkingResume}
            >
              <Download size={17} />
              <span>{checkingResume ? "Checking..." : "Download Resume"}</span>
            </button>

            <a href="#contact" className="btn btn-ghost">
              <Mail size={17} />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="hero-meta-row">
            {socials.github.url ? (
              <a
                href={socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="GitHub Profile"
                title="GitHub"
              >
                <Github size={18} />
              </a>
            ) : (
              <button
                type="button"
                className="icon-btn"
                onClick={() => handlePlaceholderSocial("GitHub")}
                aria-label="GitHub Profile Placeholder"
                title="GitHub (Placeholder)"
              >
                <Github size={18} />
              </button>
            )}

            {socials.linkedin.url ? (
              <a
                href={socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            ) : (
              <button
                type="button"
                className="icon-btn"
                onClick={() => handlePlaceholderSocial("LinkedIn")}
                aria-label="LinkedIn Profile Placeholder"
                title="LinkedIn (Placeholder)"
              >
                <Linkedin size={18} />
              </button>
            )}

            <span className="tag">
              <MapPin size={13} style={{ marginRight: 6 }} />
              {personal.location}
            </span>

            <span className="tag">{personal.experienceStatus}</span>
          </div>

          {feedback && (
            <p className="inline-feedback" role="status">
              {feedback}
            </p>
          )}
        </div>

        <aside className="glass-card hero-profile-card" aria-label="Profile card">
          <div className="hero-profile-frame">
            <img
              src={personal.profileImage}
              alt={`${personal.fullName} profile`}
              className="hero-profile-img"
              width={420}
              height={460}
            />
          </div>
          <div className="hero-profile-footer">
            <div className="hero-profile-meta">
              <strong>{personal.fullName}</strong>
              <span>{personal.professionalTitle}</span>
            </div>
            <span className="tag">
              {personal.profileImageIsPlaceholder ? "Photo Placeholder" : "CSE"}
            </span>
          </div>
        </aside>
      </div>
    </section>
  );
}
