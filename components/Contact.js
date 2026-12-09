"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  User,
} from "./Icons";
import Reveal from "./Reveal";

const INITIAL_FORM = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact({ personal, socials }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const [socialNotice, setSocialNotice] = useState("");

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = "Full name is required.";
    }
    if (!form.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim()) {
      nextErrors.subject = "Subject is required.";
    }
    if (!form.message.trim()) {
      nextErrors.message = "Message is required.";
    } else if (form.message.trim().length < 10) {
      nextErrors.message = "Please write at least 10 characters.";
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (status) {
      setStatus(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: "error",
        text: "Please review the highlighted fields and fix validation errors before continuing.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const mailtoSubject = encodeURIComponent(form.subject.trim());
      const mailtoBody = encodeURIComponent(
        `Name: ${form.fullName.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
      );
      const mailtoHref = `mailto:${personal.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

      window.location.href = mailtoHref;

      setStatus({
        type: "success",
        text: `Your default email client has been opened with a pre-filled draft to ${personal.email}. Please send the email there to complete delivery (no backend email server is configured).`,
      });
    } catch {
      setStatus({
        type: "error",
        text: `Unable to open your email client automatically. Please email me directly at ${personal.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handlePlaceholderSocial = (platform) => {
    setSocialNotice(
      `${platform} URL is currently a placeholder. Update socials.${platform.toLowerCase()}.url in data/portfolio.js.`
    );
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">Contact</span>
            <h2 className="section-title">Get In Touch</h2>
            <p className="section-subtitle">
              Open to learning opportunities, hackathon collaborations, and entry-level software engineering conversations.
            </p>
          </div>
        </Reveal>

        <div className="contact-layout">
          <Reveal>
            <div className="glass-card contact-info-card">
              <h3>Direct Contact Details</h3>

              <div className="contact-details-list">
                <div className="contact-detail-item">
                  <span className="contact-detail-icon" aria-hidden="true">
                    <User size={18} />
                  </span>
                  <div>
                    <span className="contact-detail-label">Name</span>
                    <span className="contact-detail-value">
                      {personal.fullName}
                    </span>
                  </div>
                </div>

                <a
                  href={`mailto:${personal.email}`}
                  className="contact-detail-item"
                >
                  <span className="contact-detail-icon" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <div>
                    <span className="contact-detail-label">Email</span>
                    <span className="contact-detail-value">
                      {personal.email}
                    </span>
                  </div>
                </a>

                <a
                  href={`tel:${personal.phone}`}
                  className="contact-detail-item"
                >
                  <span className="contact-detail-icon" aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <div>
                    <span className="contact-detail-label">Phone</span>
                    <span className="contact-detail-value">
                      {personal.phone}
                    </span>
                  </div>
                </a>

                <div className="contact-detail-item">
                  <span className="contact-detail-icon" aria-hidden="true">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <span className="contact-detail-label">Location</span>
                    <span className="contact-detail-value">
                      {personal.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="social-placeholder-box">
                <p>Social Profiles (editable in data/portfolio.js)</p>
                <div className="social-links-row">
                  {socials.github.url ? (
                    <a
                      href={socials.github.url}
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
                      onClick={() => handlePlaceholderSocial("GitHub")}
                    >
                      <Github size={15} />
                      <span>GitHub (Placeholder)</span>
                    </button>
                  )}

                  {socials.linkedin.url ? (
                    <a
                      href={socials.linkedin.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <Linkedin size={15} />
                      <span>LinkedIn</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => handlePlaceholderSocial("LinkedIn")}
                    >
                      <Linkedin size={15} />
                      <span>LinkedIn (Placeholder)</span>
                    </button>
                  )}
                </div>
                {socialNotice ? (
                  <p
                    className="project-link-note"
                    style={{ marginTop: 10, marginBottom: 0 }}
                    role="status"
                  >
                    {socialNotice}
                  </p>
                ) : null}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="glass-card contact-form-card">
              <form className="form-grid" onSubmit={handleSubmit} noValidate>
                <div className="form-row-2">
                  <div className="form-field">
                    <label htmlFor="contact-fullName">Full Name</label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      placeholder="Your full name"
                      value={form.fullName}
                      onChange={handleChange}
                      className={`form-control ${errors.fullName ? "invalid" : ""}`}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? "error-fullName" : undefined
                      }
                      required
                    />
                    {errors.fullName ? (
                      <span id="error-fullName" className="field-error">
                        {errors.fullName}
                      </span>
                    ) : null}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                      className={`form-control ${errors.email ? "invalid" : ""}`}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "error-email" : undefined}
                      required
                    />
                    {errors.email ? (
                      <span id="error-email" className="field-error">
                        {errors.email}
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="What would you like to discuss?"
                    value={form.subject}
                    onChange={handleChange}
                    className={`form-control ${errors.subject ? "invalid" : ""}`}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? "error-subject" : undefined
                    }
                    required
                  />
                  {errors.subject ? (
                    <span id="error-subject" className="field-error">
                      {errors.subject}
                    </span>
                  ) : null}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Write your message here..."
                    value={form.message}
                    onChange={handleChange}
                    className={`form-control ${errors.message ? "invalid" : ""}`}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "error-message" : undefined
                    }
                    required
                  />
                  {errors.message ? (
                    <span id="error-message" className="field-error">
                      {errors.message}
                    </span>
                  ) : null}
                </div>

                {status ? (
                  <div
                    className={`form-banner ${status.type}`}
                    role={status.type === "error" ? "alert" : "status"}
                  >
                    {status.type === "success" ? (
                      <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                    ) : (
                      <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                    )}
                    <span>{status.text}</span>
                  </div>
                ) : null}

                <div>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={submitting}
                  >
                    <Send size={16} />
                    <span>
                      {submitting ? "Preparing Email..." : "Compose Email"}
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
