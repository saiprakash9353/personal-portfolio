import {
  Award,
  Calendar,
  GraduationCap,
  Presentation,
  Trophy,
  Zap,
} from "./Icons";
import Reveal from "./Reveal";

const ICON_MAP = {
  Award,
  Zap,
  Calendar,
  Presentation,
  Trophy,
  GraduationCap,
};

export default function Achievements({ categories }) {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">Achievements &amp; Certifications</span>
            <h2 className="section-title">
              Milestones, Certifications &amp; Events
            </h2>
            <p className="section-subtitle">
              Structured sections ready to document verified certifications, hackathons, workshops, and academic milestones as I earn them.
            </p>
          </div>
        </Reveal>

        <div className="achievements-grid">
          {categories.map((category, index) => {
            const Icon = ICON_MAP[category.iconName] || Award;
            const hasItems = category.items && category.items.length > 0;

            return (
              <Reveal key={category.id} delay={index * 70}>
                <article className="glass-card achievement-card">
                  <div className="achievement-head">
                    <div className="achievement-title-wrap">
                      <div className="achievement-icon" aria-hidden="true">
                        <Icon size={19} />
                      </div>
                      <h3>{category.title}</h3>
                    </div>
                    <span className="tag">
                      {hasItems ? `${category.items.length} Added` : "Ready"}
                    </span>
                  </div>

                  {hasItems ? (
                    <ul className="achievement-list">
                      {category.items.map((item, idx) => (
                        <li key={idx} className="achievement-list-item">
                          <strong>{item.title}</strong>
                          {item.meta ? (
                            <p className="achievement-empty-hint">{item.meta}</p>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="achievement-empty">
                      <p className="achievement-empty-title">
                        {category.emptyMessage}
                      </p>
                      <p className="achievement-empty-hint">
                        {category.placeholderHint}
                      </p>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
