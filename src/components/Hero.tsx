import { DEVELOPER } from '../data/portfolio';
import { ArrowRightIcon } from './Icons';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section id="top" className={styles.hero} aria-label="Introduction">
      <div className={`container ${styles.layout}`}>
        <div className={styles.content}>
          <span className={styles.greeting}>Hello, I&apos;m</span>
          <h1 className={styles.heading}>{DEVELOPER.name}</h1>
          <p className={styles.role}>{DEVELOPER.role}</p>
          <p className={styles.intro}>{DEVELOPER.heroIntro}</p>

          <div className={styles.actions}>
            <a href="#projects" className="btn btn-primary">
              <span>View Projects</span>
              <ArrowRightIcon />
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>
        </div>

        <aside className={styles.visualCard} aria-label="Developer overview">
          <div className={styles.visualBar}>
            <div className={styles.windowControls} aria-hidden="true">
              <span className={`${styles.windowDot} ${styles.windowDotAccent}`} />
              <span className={styles.windowDot} />
              <span className={styles.windowDot} />
            </div>
            <span className={styles.fileName}>profile.summary</span>
          </div>

          <div className={styles.visualBody}>
            <div className={styles.specGroup}>
              <span className={styles.specLabel}>Focus</span>
              <span className={styles.specValue}>Responsive UI &amp; Vibe Coding</span>
            </div>

            <div className={styles.divider} />

            <div className={styles.specGroup}>
              <span className={styles.specLabel}>Core Stack</span>
              <div className={styles.stackRow}>
                <span>HTML</span>
                <span className={styles.separator} aria-hidden="true">
                  ·
                </span>
                <span>CSS</span>
                <span className={styles.separator} aria-hidden="true">
                  ·
                </span>
                <span>JavaScript</span>
                <span className={styles.separator} aria-hidden="true">
                  ·
                </span>
                <span>React</span>
              </div>
            </div>

            <div className={styles.divider} />

            <div className={styles.specGroup}>
              <span className={styles.specLabel}>Workflow</span>
              <span className={styles.specValue}>Semantic Markup, Clean State &amp; Fast Iteration</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
