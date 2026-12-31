import { DEVELOPER, SKILL_GROUPS } from '../data/portfolio';
import { useInView } from '../hooks/useInView';
import styles from './About.module.css';

export function About() {
  const { ref, isVisible } = useInView<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="section-header">
          <h2 id="about-heading" className="section-title">
            About &amp; Skills
          </h2>
          <p className="section-subtitle">
            Frontend fundamentals paired with fast, thoughtful iteration.
          </p>
        </div>

        <div className={styles.layout}>
          <div className={styles.bio}>
            {DEVELOPER.bio.map((paragraph, index) => (
              <p key={index} className={styles.bioText}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className={styles.skillsPanel} aria-label="Technical skills">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category} className={styles.skillGroup}>
                <h3 className={styles.groupTitle}>{group.category}</h3>
                <ul className={styles.badgeList}>
                  {group.skills.map((skill) => (
                    <li key={skill} className={styles.badge}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
