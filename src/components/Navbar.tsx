import { useEffect, useState } from 'react';
import { DEVELOPER, NAV_LINKS } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';
import styles from './Navbar.module.css';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

interface ThemeSwitchProps {
  theme: Theme;
  onToggle: () => void;
  className?: string;
}

function ThemeSwitch({ theme, onToggle, className }: ThemeSwitchProps) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`${styles.themeToggle} ${className ?? ''}`}
      onClick={onToggle}
    >
      <span
        className={`${styles.toggleThumb} ${isDark ? styles.toggleThumbDark : ''}`}
        aria-hidden="true"
      />
      <span
        className={`${styles.toggleIcon} ${!isDark ? styles.toggleIconActive : ''}`}
        aria-hidden="true"
      >
        <SunIcon width="15" height="15" />
      </span>
      <span
        className={`${styles.toggleIcon} ${isDark ? styles.toggleIconActive : ''}`}
        aria-hidden="true"
      >
        <MoonIcon width="15" height="15" />
      </span>
    </button>
  );
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const logoUrl = `${import.meta.env.BASE_URL}assets/aistudio/pixelated-signature-white_fd863fd5.png`;

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#top" className={styles.brand} onClick={handleLinkClick}>
          <span
            className={styles.logoMark}
            style={{
              maskImage: `url("${logoUrl}")`,
              WebkitMaskImage: `url("${logoUrl}")`,
            }}
            aria-hidden="true"
          />
          <span>{DEVELOPER.name}</span>
        </a>

        <nav className={styles.desktopNav} aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className={styles.navLink}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <ThemeSwitch
            theme={theme}
            onToggle={onToggleTheme}
            className={styles.desktopThemeToggle}
          />

          <button
            type="button"
            className={`${styles.iconBtn} ${styles.menuToggle}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        className={`${styles.mobileDrawer} ${menuOpen ? styles.mobileDrawerOpen : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div className={styles.mobileDrawerInner}>
          <div className={styles.mobileMenuContent}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={styles.mobileNavLink}
                tabIndex={menuOpen ? 0 : -1}
                onClick={handleLinkClick}
              >
                {link.label}
              </a>
            ))}

            <div className={styles.mobileThemeRow}>
              <span className={styles.mobileThemeLabel}>
                {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
              </span>
              <ThemeSwitch theme={theme} onToggle={onToggleTheme} />
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
