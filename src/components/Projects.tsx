import {
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { useInView } from '../hooks/useInView';
import { ChevronLeftIcon, ChevronRightIcon, ExternalLinkIcon, GitHubIcon } from './Icons';
import { ProjectPreview } from './ProjectPreview';
import styles from './Projects.module.css';

const TOTAL = PROJECTS.length;
const SLOT_OFFSETS = [-2, -1, 0, 1, 2];

function wrapIndex(index: number) {
  return ((index % TOTAL) + TOTAL) % TOTAL;
}

function getLayoutMetrics(viewportWidth: number) {
  if (viewportWidth <= 0) {
    return { slideWidth: 560, gap: 28 };
  }
  if (viewportWidth >= 1024) {
    return {
      slideWidth: Math.min(620, Math.round(viewportWidth * 0.56)),
      gap: 28,
    };
  }
  if (viewportWidth >= 640) {
    return {
      slideWidth: Math.round(viewportWidth * 0.72),
      gap: 20,
    };
  }
  return {
    slideWidth: Math.round(viewportWidth * 0.8),
    gap: 14,
  };
}

function ProjectCardContent({
  project,
  interactive,
}: {
  project: ProjectItem;
  interactive: boolean;
}) {
  return (
    <article className={styles.card}>
      <ProjectPreview variant={project.previewVariant} title={project.title} />

      <div className={styles.body}>
        <span className={styles.category}>{project.category}</span>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>

        <ul className={styles.tags} aria-label={`${project.title} technologies`}>
          {project.techStack.map((tech) => (
            <li key={tech} className={styles.tag}>
              {tech}
            </li>
          ))}
        </ul>

        <div className={styles.links}>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            tabIndex={interactive ? 0 : -1}
            className={`${styles.link} ${styles.linkPrimary}`}
          >
            <span>Live Demo</span>
            <ExternalLinkIcon />
          </a>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            tabIndex={interactive ? 0 : -1}
            className={styles.link}
          >
            <GitHubIcon />
            <span>GitHub Repo</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const { ref, isVisible } = useInView<HTMLElement>();
  const viewportRef = useRef<HTMLDivElement | null>(null);

  // Continuous integer index — never clamped or reset, so looping is truly infinite.
  const [virtualIndex, setVirtualIndex] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(1120);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragRef = useRef({
    active: false,
    moved: false,
    pointerId: -1,
    startX: 0,
    lastDeltaX: 0,
  });

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }
    const updateWidth = () => {
      setViewportWidth(viewport.clientWidth);
    };
    updateWidth();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateWidth);
      observer.observe(viewport);
      return () => observer.disconnect();
    }
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const { slideWidth, gap } = getLayoutMetrics(viewportWidth);
  const stepWidth = slideWidth + gap;
  const activeRealIndex = wrapIndex(virtualIndex);
  const activeProject = PROJECTS[activeRealIndex];

  const handlePrev = useCallback(() => {
    setVirtualIndex((prev) => prev - 1);
  }, []);

  const handleNext = useCallback(() => {
    setVirtualIndex((prev) => prev + 1);
  }, []);

  const handleDotClick = (targetRealIndex: number) => {
    setVirtualIndex((prev) => {
      const currentReal = wrapIndex(prev);
      let delta = targetRealIndex - currentReal;
      // Always take the shortest circular path around the loop.
      if (delta > TOTAL / 2) {
        delta -= TOTAL;
      } else if (delta < -TOTAL / 2) {
        delta += TOTAL;
      }
      return prev + delta;
    });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) {
      return;
    }
    const target = event.target as HTMLElement;
    if (target.closest('a, button')) {
      return;
    }
    dragRef.current = {
      active: true,
      moved: false,
      pointerId: event.pointerId,
      startX: event.clientX,
      lastDeltaX: 0,
    };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    if (!state.active || event.pointerId !== state.pointerId) {
      return;
    }
    const deltaX = event.clientX - state.startX;
    if (!state.moved && Math.abs(deltaX) > 6) {
      state.moved = true;
      setIsDragging(true);
      event.currentTarget.setPointerCapture?.(event.pointerId);
    }
    if (state.moved) {
      state.lastDeltaX = deltaX;
      setDragOffset(deltaX);
    }
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    if (!state.active || event.pointerId !== state.pointerId) {
      return;
    }
    state.active = false;
    if (state.moved) {
      event.currentTarget.releasePointerCapture?.(event.pointerId);
      setIsDragging(false);
      const threshold = Math.min(90, slideWidth * 0.16);
      const delta = state.lastDeltaX;
      setDragOffset(0);

      if (delta < -threshold) {
        handleNext();
      } else if (delta > threshold) {
        handlePrev();
      }
      window.setTimeout(() => {
        dragRef.current.moved = false;
      }, 0);
    }
  };

  const handleClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (dragRef.current.moved) {
      event.preventDefault();
      event.stopPropagation();
      dragRef.current.moved = false;
    }
  };

  return (
    <section
      id="projects"
      ref={ref}
      className={`section ${styles.projectsSection} reveal ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <div className="section-header">
          <h2 id="projects-heading" className="section-title">
            Selected Projects
          </h2>
          <p className="section-subtitle">
            Slide, use the arrows, or click a neighboring project to explore the gallery.
          </p>
        </div>
      </div>

      <div
        className={styles.galleryWrapper}
        role="region"
        aria-roledescription="carousel"
        aria-label="Selected projects gallery"
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        <button
          type="button"
          className={`${styles.arrowBtn} ${styles.arrowLeft}`}
          onClick={handlePrev}
          aria-label="Previous project"
        >
          <ChevronLeftIcon />
        </button>

        <div
          ref={viewportRef}
          className={`${styles.viewport} ${isDragging ? styles.viewportDragging : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClickCapture={handleClickCapture}
        >
          <div className={styles.edgeFadeLeft} aria-hidden="true" />
          <div className={styles.edgeFadeRight} aria-hidden="true" />

          {/* Invisible flow spacer keeps gallery height synced cleanly to the card */}
          <div
            className={styles.heightSpacer}
            style={{ width: `${slideWidth}px` }}
            aria-hidden="true"
          >
            <ProjectCardContent project={activeProject} interactive={false} />
          </div>

          {SLOT_OFFSETS.map((offset) => {
            const slotIndex = virtualIndex + offset;
            const realIdx = wrapIndex(slotIndex);
            const project = PROJECTS[realIdx];
            const isActive = offset === 0;
            const isVisiblePeek = Math.abs(offset) === 1;
            const translateX = offset * stepWidth + dragOffset;
            const scale = isActive ? 1 : 0.91;
            const opacity = isActive ? 1 : isVisiblePeek ? 0.54 : 0;

            return (
              <div
                key={slotIndex}
                className={`${styles.slide} ${!isDragging ? styles.slideAnimated : ''} ${
                  isActive ? styles.slideActive : styles.slidePeek
                }`}
                style={{
                  width: `${slideWidth}px`,
                  transform: `translate3d(calc(-50% + ${translateX}px), 0, 0) scale(${scale})`,
                  opacity,
                  pointerEvents: Math.abs(offset) <= 1 ? 'auto' : 'none',
                }}
                role="group"
                aria-roledescription="slide"
                aria-label={`${realIdx + 1} of ${TOTAL}: ${project.title}`}
                aria-hidden={!isActive}
                onClick={isVisiblePeek ? () => setVirtualIndex(slotIndex) : undefined}
              >
                <ProjectCardContent project={project} interactive={isActive} />
              </div>
            );
          })}
        </div>

        <button
          type="button"
          className={`${styles.arrowBtn} ${styles.arrowRight}`}
          onClick={handleNext}
          aria-label="Next project"
        >
          <ChevronRightIcon />
        </button>
      </div>

      <div className={styles.pagination} aria-label="Slide indicators">
        {PROJECTS.map((project, idx) => (
          <button
            key={project.id}
            type="button"
            className={`${styles.dotBtn} ${idx === activeRealIndex ? styles.dotBtnActive : ''}`}
            aria-label={`Go to project ${idx + 1}: ${project.title}`}
            aria-current={idx === activeRealIndex ? 'true' : undefined}
            onClick={() => handleDotClick(idx)}
          />
        ))}
      </div>
    </section>
  );
}
