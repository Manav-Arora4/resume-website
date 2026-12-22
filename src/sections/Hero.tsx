import { FiArrowUpRight, FiFileText } from 'react-icons/fi';
import { m, type Variants } from 'motion/react';
import { ease } from '../components/ease';
import { portfolio } from '../data/portfolio';

// The hero plays once on load: kicker, then the headline word by word, then the intro and facts.
const rise: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: (delay: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, ease, delay } })
};
const words: Variants = { show: { transition: { staggerChildren: 0.045, delayChildren: 0.12 } } };
const word: Variants = {
  hidden: { opacity: 0, y: '0.45em' },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease } }
};

export function Hero() {
  const [currentRole] = portfolio.experience;
  const { education } = portfolio;

  return (
    <section id="top" className="hero">
      <m.div className="container" initial="hidden" animate="show">
        <m.h1 className="hero-name" variants={rise} custom={0.05}>
          {portfolio.name}
        </m.h1>
        <m.p className="hero-kicker" variants={rise}>
          {portfolio.title} <span aria-hidden="true">·</span> {portfolio.location}
        </m.p>
        <m.p className="hero-title" variants={words}>
          <span className="visually-hidden">{portfolio.headline}</span>
          <span aria-hidden="true">
            {portfolio.headline.split(' ').map((w, i) => (
              <m.span key={`${w}-${i}`} className="hero-word" variants={word}>
                {w}{' '}
              </m.span>
            ))}
          </span>
        </m.p>

        <div className="hero-grid">
          <m.div variants={rise} custom={0.55}>
            <p className="hero-intro">{portfolio.intro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                See selected work
              </a>
              <a className="button" href={portfolio.resumeUrl} target="_blank" rel="noreferrer">
                <FiFileText aria-hidden="true" />
                Résumé (PDF)
              </a>
            </div>
          </m.div>

          <m.dl className="hero-facts" variants={rise} custom={0.7}>
            <div>
              <dt>Now</dt>
              <dd>
                {currentRole.role}, {currentRole.company}
                <span>{currentRole.period}</span>
              </dd>
            </div>
            <div>
              <dt>Available</dt>
              <dd>
                {portfolio.availableFrom}
                <span>Applied ML, LLM and recommender roles</span>
              </dd>
            </div>
            <div>
              <dt>Studying</dt>
              <dd>
                Final year, B.Tech CS (AI &amp; ML)
                <span>
                  {education.school} · {education.grade}
                </span>
              </dd>
            </div>
            <div>
              <dt>Elsewhere</dt>
              <dd className="hero-links">
                <a href={portfolio.links.github} target="_blank" rel="noreferrer">
                  GitHub <FiArrowUpRight aria-hidden="true" />
                </a>
                <a href={portfolio.links.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn <FiArrowUpRight aria-hidden="true" />
                </a>
                <a href={`mailto:${portfolio.email}`}>Email</a>
              </dd>
            </div>
          </m.dl>
        </div>
      </m.div>
    </section>
  );
}
