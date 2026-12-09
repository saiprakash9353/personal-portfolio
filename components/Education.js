import { GraduationCap, Wrench } from "./Icons";
import Reveal from "./Reveal";

const ICON_MAP = {
  GraduationCap,
  Wrench,
};

export default function Education({ education }) {
  return (
    <section id="education" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">Education</span>
            <h2 className="section-title">Academic Journey &amp; Foundation</h2>
            <p className="section-subtitle">
              Combining hands-on engineering roots with formal computer science education.
            </p>
          </div>
        </Reveal>

        <div className="timeline">
          {education.map((item, index) => {
            const Icon = ICON_MAP[item.iconName] || GraduationCap;
            return (
              <Reveal key={item.id} delay={index * 110}>
                <article className="timeline-item">
                  <div className="timeline-marker" aria-hidden="true">
                    <span className="timeline-marker-core" />
                  </div>

                  <div className="glass-card timeline-card">
                    <div className="timeline-top">
                      <div className="timeline-icon-title">
                        <div className="timeline-icon" aria-hidden="true">
                          <Icon size={20} />
                        </div>
                        <div>
                          <h3 className="timeline-degree">{item.degree}</h3>
                          <p className="timeline-institution">{item.institution}</p>
                        </div>
                      </div>
                      <span className="pill">{item.badge}</span>
                    </div>

                    <p className="timeline-meta">
                      {item.status}
                      {item.institutionNote ? ` • ${item.institutionNote}` : ""}
                    </p>
                    <p className="timeline-desc">{item.description}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
