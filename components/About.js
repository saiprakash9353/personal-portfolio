import { Code2, Cog, Cpu, Target } from "./Icons";
import Reveal from "./Reveal";

const ICON_MAP = {
  Cog,
  Cpu,
  Code2,
};

export default function About({ about }) {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">About Me</span>
            <h2 className="section-title">
              From Automobile Engineering to Software Development
            </h2>
            <p className="section-subtitle">
              A deliberate transition built on curiosity, engineering fundamentals, and a passion for crafting useful technology.
            </p>
          </div>
        </Reveal>

        <div className="about-layout">
          <Reveal>
            <div className="glass-card about-story-card">
              <p className="about-story-text">{about.summary}</p>

              <div className="career-goal-box">
                <div className="career-goal-label">
                  <Target size={15} />
                  <span>Career Goal</span>
                </div>
                <p className="career-goal-text">{about.careerGoal}</p>
              </div>

              <div className="about-highlights">
                {about.highlights.map((item) => (
                  <div key={item.title} className="glass-card about-highlight-card">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="journey-stack" aria-label="Educational transition journey">
            {about.transitionStages.map((step, index) => {
              const Icon = ICON_MAP[step.iconName] || Code2;
              return (
                <Reveal key={step.stage} delay={index * 90}>
                  <article className="glass-card journey-step">
                    <div className="journey-icon-box" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                    <div>
                      <div className="journey-step-header">
                        <span className="journey-stage">STEP {step.stage}</span>
                        <h3>{step.title}</h3>
                      </div>
                      <p className="journey-subtitle">{step.subtitle}</p>
                      <p className="journey-desc">{step.description}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
