import { useRef, useState, type KeyboardEvent } from 'react';
import { FiArrowUpRight, FiDownload, FiGithub, FiLock } from 'react-icons/fi';
import { ModelViewer } from '../components/ModelViewer';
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

  // Arrow keys move between tabs, as in a standard ARIA tablist
  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = projectCategories.length - 1;
    let next: number | null = null;
    if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1;
    else if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    if (next === null) return;
    event.preventDefault();
    setActive(projectCategories[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <Section id="projects" label="Selected work" title="Projects">
      <div className="project-tabs" role="tablist" aria-label="Project areas">
        {projectCategories.map((category, index) => {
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
            </button>
          );
        })}
      </div>

      <div className="project-list" role="tabpanel" id="project-panel" aria-labelledby={`tab-${active}`} key={active}>
        {projects.map((project, index) => (
          <article
            key={project.title}
            className={`project${project.image || project.model3d ? ' has-image' : ''}`}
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
                      <dd>{metric.value}</dd>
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
              <figure className="project-figure project-figure-3d">
                <ModelViewer src={project.model3d.src} label={`3D model: ${project.model3d.caption}`} />
                <figcaption>
                  <span>{project.model3d.caption}</span>
                  <a href={project.model3d.downloadUrl} download>
                    <FiDownload aria-hidden="true" /> STEP file
                  </a>
                </figcaption>
              </figure>
            ) : null}

            {project.image ? (
              <figure className="project-figure">
                <img src={project.image.src} alt={project.image.alt} loading="lazy" decoding="async" />
              </figure>
            ) : null}
          </article>
        ))}
      </div>
    </Section>
  );
}
