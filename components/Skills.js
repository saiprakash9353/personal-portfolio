import {
  Atom,
  Code,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  Layers,
  Layout,
  Palette,
  Sparkles,
  Terminal,
  Wrench,
} from "./Icons";
import Reveal from "./Reveal";

const CATEGORY_ICONS = {
  Terminal,
  Layout,
  Wrench,
};

const SKILL_ICONS = {
  java: Code,
  c: Terminal,
  cpp: Code,
  javascript: FileCode2,
  html: Globe,
  css: Palette,
  react: Atom,
  nextjs: Layers,
  git: GitBranch,
  github: Github,
  vscode: Code,
  antigravity: Sparkles,
};

export default function Skills({ categories }) {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">Technical Skills</span>
            <h2 className="section-title">Languages, Frontend &amp; Developer Tools</h2>
            <p className="section-subtitle">
              Core technologies and everyday tools I work with as I build projects and deepen my software engineering fundamentals.
            </p>
          </div>
        </Reveal>

        <div className="skills-grid">
          {categories.map((category, index) => {
            const CategoryIcon = CATEGORY_ICONS[category.iconName] || Terminal;
            return (
              <Reveal key={category.id} delay={index * 90}>
                <article className="glass-card skill-category-card">
                  <div className="skill-category-head">
                    <div className="skill-category-icon" aria-hidden="true">
                      <CategoryIcon size={20} />
                    </div>
                    <div>
                      <h3>{category.title}</h3>
                      <p>{category.description}</p>
                    </div>
                  </div>

                  <div className="skill-items-grid">
                    {category.skills.map((skill) => {
                      const SkillIcon = SKILL_ICONS[skill.iconKey] || Code;
                      return (
                        <div key={skill.name} className="skill-item">
                          <span className="skill-item-icon" aria-hidden="true">
                            <SkillIcon size={15} />
                          </span>
                          <div>
                            <span className="skill-item-name">{skill.name}</span>
                            {skill.level ? (
                              <span className="skill-item-level">{skill.level}</span>
                            ) : null}
                          </div>
                        </div>
                      );
                    })}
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
