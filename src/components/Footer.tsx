import { DEVELOPER } from '../data/portfolio';
import styles from './Footer.module.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.copy}>
          © {year} {DEVELOPER.name}. Built with React &amp; modular CSS.
        </p>
      </div>
    </footer>
  );
}
