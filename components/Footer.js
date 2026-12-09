import { Github, Linkedin, Mail } from "./Icons";

export default function Footer({ personal, socials }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-copy">
            &copy; {currentYear} &bull; Designed &amp; Developed by{" "}
            {personal.fullName}
          </p>
          <p className="footer-sub">
            {personal.professionalTitle} &bull; {personal.location}
          </p>
        </div>

        <div className="nav-actions">
          <a
            href={`mailto:${personal.email}`}
            className="icon-btn"
            aria-label="Email Sai Prakash"
            title={personal.email}
          >
            <Mail size={17} />
          </a>

          {socials.github.url ? (
            <a
              href={socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="GitHub"
              title="GitHub"
            >
              <Github size={17} />
            </a>
          ) : (
            <a
              href="#contact"
              className="icon-btn"
              aria-label="GitHub Placeholder"
              title="GitHub link placeholder"
            >
              <Github size={17} />
            </a>
          )}

          {socials.linkedin.url ? (
            <a
              href={socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <Linkedin size={17} />
            </a>
          ) : (
            <a
              href="#contact"
              className="icon-btn"
              aria-label="LinkedIn Placeholder"
              title="LinkedIn link placeholder"
            >
              <Linkedin size={17} />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
