import {
  BookOpen,
  Code2,
  Compass,
  FolderGit2,
  TrendingUp,
} from "./Icons";
import Reveal from "./Reveal";

const ICON_MAP = {
  BookOpen,
  Code2,
  FolderGit2,
  Compass,
  TrendingUp,
};

export default function Experience({ learning }) {
  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">
              {learning.statusLabel} • Learning &amp; Development
            </span>
            <h2 className="section-title">Learning &amp; Development</h2>
            <p className="section-subtitle">{learning.subtitle}</p>
          </div>
        </Reveal>

        <div className="learning-grid">
          {learning.tracks.map((track, index) => {
            const Icon = ICON_MAP[track.iconName] || Code2;
            return (
              <Reveal key={track.id} delay={index * 80}>
                <article className="glass-card learning-card">
                  <div className="learning-card-top">
                    <div className="learning-icon" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                    <span className="tag">{track.tag}</span>
                  </div>
                  <h3>{track.title}</h3>
                  <p>{track.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
