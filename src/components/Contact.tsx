import { type FormEvent, useEffect, useRef, useState } from 'react';
import { DEVELOPER } from '../data/portfolio';
import { useInView } from '../hooks/useInView';
import { CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons';
import styles from './Contact.module.css';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export function Contact() {
  const { ref, isVisible } = useInView<HTMLElement>();
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<FormStatus>('idle');
  const [feedback, setFeedback] = useState('');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(DEVELOPER.email);
      } else {
        const temp = document.createElement('textarea');
        temp.value = DEVELOPER.email;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const accessKey = String(formData.get('access_key') ?? '').trim();

    if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      setStatus('error');
      setFeedback(
        'Form is ready for Web3Forms! Add your real access key in src/data/portfolio.ts to enable live email delivery.'
      );
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const result = (await response.json()) as { success?: boolean; message?: string };

      if (response.ok && result.success) {
        setStatus('success');
        setFeedback('Thanks for reaching out! Your message has been sent.');
        form.reset();
      } else {
        setStatus('error');
        setFeedback(result.message || 'Something went wrong. Please try again or email me directly.');
      }
    } catch {
      setStatus('error');
      setFeedback('Network error while sending your message. Please try again later.');
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="section-header">
          <h2 id="contact-heading" className="section-title">
            Get in Touch
          </h2>
          <p className="section-subtitle">
            Have a junior developer role, collaboration idea, or website project in mind? Send a
            quick note below.
          </p>
        </div>

        <div className={styles.layout}>
          <div className={styles.info}>
            <p className={styles.lead}>
              I&apos;m currently open to junior frontend opportunities, freelance web projects, and
              connecting with other builders who love clean UI and vibe coding.
            </p>

            <div className={styles.emailBlock}>
              <span className={styles.emailLabel}>
                <MailIcon />
                <span>Direct email</span>
              </span>
              <span className={styles.emailAddress}>{DEVELOPER.email}</span>
              <div className={styles.copyWrap}>
                <button
                  type="button"
                  className={styles.copyBtn}
                  onClick={handleCopyEmail}
                  aria-label="Copy email address to clipboard"
                >
                  {copied ? <CheckIcon /> : <CopyIcon />}
                  <span>{copied ? 'Copied!' : 'Copy Email'}</span>
                </button>
                <span
                  className={`${styles.tooltip} ${copied ? styles.tooltipVisible : ''}`}
                  role="status"
                  aria-live="polite"
                  aria-hidden={!copied}
                >
                  Copied!
                </span>
              </div>
            </div>

            <div className={styles.socialLinks}>
              <a
                href={DEVELOPER.githubUrl}
                target="_blank"
                rel="noreferrer"
                className={styles.socialLink}
              >
                <GitHubIcon />
                <span>GitHub</span>
              </a>
              <a
                href={DEVELOPER.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className={styles.socialLink}
              >
                <LinkedInIcon />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className={styles.formCard}>
            <form
              className={styles.form}
              action="https://api.web3forms.com/submit"
              method="POST"
              onSubmit={handleSubmit}
            >
              {/* Replace placeholder key in src/data/portfolio.ts with your Web3Forms access key */}
              <input type="hidden" name="access_key" value={DEVELOPER.web3formsKey} />
              <input
                type="hidden"
                name="subject"
                value={`New Portfolio Message for ${DEVELOPER.name}`}
              />
              <input
                type="hidden"
                name="from_name"
                value={`${DEVELOPER.name} Portfolio`}
              />
              <input
                type="checkbox"
                name="botcheck"
                className={styles.honeypot}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className={styles.field}>
                <label htmlFor="contact-name" className={styles.label}>
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  className={styles.input}
                  placeholder="Your name"
                  autoComplete="name"
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-email" className={styles.label}>
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  className={styles.input}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-message" className={styles.label}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className={styles.textarea}
                  placeholder="Tell me about your project or role..."
                  required
                />
              </div>

              <button
                type="submit"
                className={`btn btn-primary ${styles.submitBtn}`}
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>

              {status !== 'idle' && status !== 'submitting' && feedback && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`${styles.statusMessage} ${
                    status === 'success' ? styles.statusSuccess : styles.statusError
                  }`}
                >
                  {feedback}
                </p>
              )}

              <p className={styles.hint}>
                Powered by Web3Forms — swap <code>YOUR_WEB3FORMS_ACCESS_KEY</code> in{' '}
                <code>src/data/portfolio.ts</code> when deploying.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
