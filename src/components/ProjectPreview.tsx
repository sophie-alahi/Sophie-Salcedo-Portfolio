import type { PreviewVariant } from '../data/portfolio';
import styles from './ProjectPreview.module.css';

interface ProjectPreviewProps {
  variant: PreviewVariant;
  title: string;
}

export function ProjectPreview({ variant, title }: ProjectPreviewProps) {
  return (
    <div className={styles.frame} aria-hidden="true">
      <div className={styles.browser} data-preview-card>
        <div className={styles.browserBar}>
          <div className={styles.dots}>
            <span className={`${styles.dot} ${styles.dotAccent}`} />
            <span className={styles.dot} />
            <span className={styles.dot} />
          </div>
          <span className={styles.barTitle}>{title}</span>
        </div>

        <div className={styles.canvas}>
          {variant === 'dashboard' && (
            <>
              <div className={styles.statGrid}>
                <div className={styles.statTile}>
                  <span className={styles.statLabel}>Temp</span>
                  <span className={styles.statNum}>21°C</span>
                </div>
                <div className={styles.statTile}>
                  <span className={styles.statLabel}>Latency</span>
                  <span className={styles.statNum}>84 ms</span>
                </div>
                <div className={styles.statTile}>
                  <span className={styles.statLabel}>Daily</span>
                  <span className={styles.statNum}>+4.2%</span>
                </div>
              </div>
              <div className={styles.chartBox}>
                <svg viewBox="0 0 260 90" className={styles.chartSvg} preserveAspectRatio="none">
                  <line
                    x1="0"
                    y1="25"
                    x2="260"
                    y2="25"
                    stroke="var(--border)"
                    strokeWidth="1"
                  />
                  <line
                    x1="0"
                    y1="55"
                    x2="260"
                    y2="55"
                    stroke="var(--border)"
                    strokeWidth="1"
                  />
                  <path
                    d="M 8 68 C 36 62, 54 38, 86 44 C 118 50, 140 24, 174 30 C 204 36, 224 16, 252 18"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 8 78 C 40 72, 68 60, 96 64 C 132 68, 158 48, 196 52 C 220 54, 238 40, 252 44"
                    fill="none"
                    stroke="var(--text-muted)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                    opacity="0.65"
                  />
                  <circle cx="252" cy="18" r="4" fill="var(--accent)" />
                </svg>
              </div>
            </>
          )}

          {variant === 'planner' && (
            <>
              <div className={styles.plannerHeader}>
                <span className={styles.miniTitle}>Today&apos;s Focus</span>
                <span className={styles.miniMeta}>3 / 4 complete</span>
              </div>
              <div className={styles.progressTrack}>
                <div className={styles.progressFill} />
              </div>
              <div className={styles.taskList}>
                <div className={styles.taskRow}>
                  <span className={styles.taskLeft}>
                    <span className={`${styles.checkBox} ${styles.checkBoxDone}`} />
                    <span>Refactor card grid</span>
                  </span>
                  <span className={styles.taskTime}>09:30</span>
                </div>
                <div className={styles.taskRow}>
                  <span className={styles.taskLeft}>
                    <span className={`${styles.checkBox} ${styles.checkBoxDone}`} />
                    <span>Verify contrast ratios</span>
                  </span>
                  <span className={styles.taskTime}>11:00</span>
                </div>
                <div className={styles.taskRow}>
                  <span className={styles.taskLeft}>
                    <span className={styles.checkBox} />
                    <span>Deploy Pages build</span>
                  </span>
                  <span className={styles.taskTime}>14:15</span>
                </div>
              </div>
            </>
          )}

          {variant === 'editorial' && (
            <div className={styles.editorialGrid}>
              <div className={styles.editorialLead}>
                <div className={styles.editorialCopyGroup}>
                  <span className={styles.editorialHeadline}>
                    Quiet spaces shaped by grid &amp; light
                  </span>
                  <span className={styles.accentRule} />
                </div>
                <div className={styles.editorialLinesGroup}>
                  <span className={styles.copyLine} />
                  <span className={styles.copyLine} />
                  <span className={`${styles.copyLine} ${styles.copyLineShort}`} />
                </div>
                <span className={styles.taskTime}>Feature Essay · 6 min read</span>
              </div>
              <div className={styles.editorialArt}>
                <span className={styles.archShape} />
                <span className={styles.archAccent} />
              </div>
            </div>
          )}

          {variant === 'palette' && (
            <>
              <div className={styles.swatchGrid}>
                <div className={styles.swatch}>
                  <div className={`${styles.swatchColor} ${styles.swatchLight}`} />
                  <span className={styles.swatchCode}>#F8FAFC</span>
                </div>
                <div className={styles.swatch}>
                  <div className={`${styles.swatchColor} ${styles.swatchDark}`} />
                  <span className={styles.swatchCode}>#111113</span>
                </div>
                <div className={styles.swatch}>
                  <div className={`${styles.swatchColor} ${styles.swatchMagenta}`} />
                  <span className={styles.swatchCode}>#DB2777</span>
                </div>
                <div className={styles.swatch}>
                  <div className={`${styles.swatchColor} ${styles.swatchPink}`} />
                  <span className={styles.swatchCode}>#F472B6</span>
                </div>
              </div>
              <div className={styles.tokenSamples}>
                <div className={styles.sampleText}>
                  <span className={styles.sampleHeading}>Accent Contrast</span>
                  <span className={styles.sampleRatio}>WCAG AA ready tokens</span>
                </div>
                <span className={styles.sampleBtn}>Copy CSS</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
