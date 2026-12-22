import { useRef, useState, type KeyboardEvent } from 'react';
import { FiArrowUpRight, FiDownload, FiGithub, FiLock } from 'react-icons/fi';
import { AnimatePresence, m } from 'motion/react';
import { ModelViewer } from '../components/ModelViewer';
import { ease } from '../components/ease';
import { GlowFigure, NumberTicker } from '../components/motion';
import { Section } from '../components/Section';
import { portfolio, projectCategories, projectKindLabels, type Project, type ProjectCategory } from '../data/portfolio';

function ProjectLinks({ project }: { project: Project }) {
  if (project.confidential) {
    return (
      <p className="project-note">
        <FiLock aria-hidden="true" />
        Code is proprietary (under NDA)
      </p>
    );
  }

  return (
    <div className="project-links">
      {project.demoUrl ? (
        <a className="button button-primary" href={project.demoUrl} target="_blank" rel="noreferrer">
          {project.demoLabel ?? 'Live demo'} <FiArrowUpRight aria-hidden="true" />
        </a>
      ) : null}
      {project.githubUrl ? (
        <a className="button" href={project.githubUrl} target="_blank" rel="noreferrer">
          <FiGithub aria-hidden="true" /> Source
        </a>
      ) : null}
    </div>
  );
}

export function Projects() {
  const [active, setActive] = useState<ProjectCategory | 'all'>('all');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const inTab = (project: Project, tab: ProjectCategory | 'all') => tab === 'all' || project.category === tab;
  const projects = portfolio.projects.filter((project) => inTab(project, active));
  // A tab only shows when it has projects, so removing the last one in an area hides its tab
  const visibleCategories = projectCategories.filter((category) => portfolio.projects.some((project) => inTab(project, category.id)));

  // Arrow keys move between tabs, as in a standard ARIA tablist
  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = visibleCategories.length - 1;
    let next: number | null = null;
    if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1;
    else if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    if (next === null) return;
    event.preventDefault();
    setActive(visibleCategories[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <Section id="projects" label="Selected work" title="Projects">
      <div className="project-tabs" role="tablist" aria-label="Project areas">
        {visibleCategories.map((category, index) => {
          const selected = category.id === active;
          const count = portfolio.projects.filter((project) => inTab(project, category.id)).length;
          return (
            <button
              key={category.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${category.id}`}
              aria-selected={selected}
              aria-controls="project-panel"
              tabIndex={selected ? 0 : -1}
              className="project-tab"
              onClick={() => setActive(category.id)}
              onKeyDown={(event) => onTabKey(event, index)}
            >
              {category.label}
              <span aria-hidden="true">{count}</span>
              {selected ? (
                <m.span
                  className="project-tab-indicator"
                  layoutId="project-tab-indicator"
                  transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                />
              ) : null}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
      <m.div
        className="project-list"
        role="tabpanel"
        id="project-panel"
        aria-labelledby={`tab-${active}`}
        key={active}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.12 } }}
        transition={{ duration: 0.2 }}
      >
        {projects.map((project, index) => (
          <m.article
            key={project.title}
            className={`project${project.image || project.model3d ? ' has-image' : ''}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -8% 0px' }}
            transition={{ duration: 0.6, ease, delay: Math.min(index, 2) * 0.08 }}
          >
            <div className="project-text">
              <p className="project-index">
                {String(index + 1).padStart(2, '0')}
                <strong className={`project-kind project-kind-${project.kind}`}>{projectKindLabels[project.kind]}</strong>
                {project.date ? <span>{project.date}</span> : null}
                {project.context ? <span>{project.context}</span> : null}
              </p>
              <h3>{project.title}</h3>
              <p className="project-summary">{project.summary}</p>

              {project.metrics.length > 0 ? (
                <dl className="metrics">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dt>{metric.label}</dt>
                      <dd>
                        <NumberTicker value={metric.value} />
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}

              <ul className="project-details">
                {project.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>

              <ul className="tags" aria-label="Tech stack">
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>

              <ProjectLinks project={project} />
            </div>

            {project.model3d ? (
              <GlowFigure className="project-figure project-figure-3d">
                <ModelViewer src={project.model3d.src} label={`3D model: ${project.model3d.caption}`} />
                <figcaption>
                  <span>{project.model3d.caption}</span>
                  <a href={project.model3d.downloadUrl} download>
                    <FiDownload aria-hidden="true" /> STEP file
                  </a>
                </figcaption>
              </GlowFigure>
            ) : null}

            {project.image ? (
              <GlowFigure className={`project-figure${project.image.fit === 'contain' ? ' project-figure-contain' : ''}`}>
                {project.image.fit === 'contain' ? (
                  // Charts are small at card size, so they open full size in a new tab
                  <a href={project.image.src} target="_blank" rel="noreferrer" aria-label={`${project.image.alt} (opens full size)`}>
                    <img src={project.image.src} alt="" width={1430} height={585} loading="lazy" decoding="async" />
                  </a>
                ) : (
                  <img src={project.image.src} alt={project.image.alt} loading="lazy" decoding="async" />
                )}
              </GlowFigure>
            ) : null}
          </m.article>
        ))}
      </m.div>
      </AnimatePresence>
    </Section>
  );
}
