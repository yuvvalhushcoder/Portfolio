import { useState } from 'react';
import { GitDemo } from './components/GitDemo';
import { Icon } from './components/Icons';
import { ProjectVisual } from './components/ProjectVisual';
import { projects } from './data/projects';

const currentYear = new Date().getFullYear();
const github = 'https://github.com/yuvvalhushcoder';
const linkedin = 'https://www.linkedin.com/in/yuvvalbhasin/';
const navigation = [
  ['Projects', '#projects'], ['About', '#about'], ['Experience', '#experience'], ['Contact', '#contact'],
];
const skills = [
  { title: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'] },
  { title: 'Development tools', items: ['Git', 'GitHub', 'Vite', 'Playwright'] },
  { title: 'Foundations', items: ['Java', 'Data structures', 'Algorithms'] },
  { title: 'Other experience', items: ['Firebase', 'Backend APIs', 'AI-assisted tools'] },
];
const contributions = [
  { name: 'Musical Match Saga', pr: '#714', detail: 'Fixed mobile overflow caused by long storage keys. Checked at 320px and ran 786 tests.', url: 'https://github.com/hannahro15/Musical-Match-Saga/pull/714' },
  { name: 'Primordial', pr: '#33', detail: 'Improved the readability of the JavaScript-disabled fallback message.', url: 'https://github.com/kroy3/primordial-app/pull/33' },
  { name: 'Stopdeck', pr: '#8', detail: 'Added a responsive gradient banner example using CSS clamp().', url: 'https://github.com/tohar241/stopdeck/pull/8' },
];

function SocialLinks() {
  return <div className="social-links">
    <a href={github}><Icon name="github" /> GitHub <Icon name="arrow" className="tiny" /></a>
    <a href={linkedin}><Icon name="linkedin" /> LinkedIn <Icon name="arrow" className="tiny" /></a>
  </div>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <header className="site-header" id="top">
    <div className="container header-inner">
      <a href="#top" className="brand" aria-label="Yuvval Bhasin, home"><span className="brand-mark" aria-hidden="true">YB<span>.</span></span><span>Yuvval Bhasin</span></a>
      <button type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="primary-nav" onClick={() => setMenuOpen(!menuOpen)}>
        <Icon name={menuOpen ? 'close' : 'menu'} /> {menuOpen ? 'Close' : 'Menu'}
      </button>
      <nav id="primary-nav" aria-label="Primary navigation" className={menuOpen ? 'nav open' : 'nav'} onKeyDown={e => { if (e.key === 'Escape') { setMenuOpen(false); document.querySelector<HTMLButtonElement>('.menu-toggle')?.focus(); } }}>
        {navigation.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
      </nav>
    </div>
  </header>;
}

function SectionHeading({ number, label, title }: { number: string; label: string; title: string }) {
  return <div className="section-heading"><div className="eyebrow"><span className="section-number">{number}</span> {label}</div><h2>{title}</h2></div>;
}

export default function App() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header />
    <main id="main">
      <section className="hero container" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> Frontend development · India</div>
          <h1 id="hero-title" aria-label="Yuvval Bhasin">Yuvval<br />Bhasin<span className="accent">.</span></h1>
          <p className="hero-line">I build tools for people learning to code.</p>
          <p className="hero-description">B.Tech CSE (AI) student and Grind Arena co-founder. I build responsive web experiences with React, TypeScript and JavaScript.</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">View projects <Icon name="down" /></a>
            <a className="button secondary" href="#contact">Contact me <Icon name="arrow" /></a>
          </div>
          <SocialLinks />
        </div>
        <GitDemo />
      </section>
      <div className="container"><div className="focus-strip"><span><b>01</b> Frontend engineering</span><span><b>02</b> Developer tools</span><span><b>03</b> Open source</span></div></div>
      <section id="projects" className="section container">
        <SectionHeading number="01" label="Selected work" title="Projects" />
        <div className="project-grid">
          {projects.map((project, i) => <article className="project-card" key={project.id}>
            <ProjectVisual kind={project.id} />
            <div className="project-content">
              <div className="eyebrow"><span className="accent">{String(i + 1).padStart(2, '0')}</span> / {project.category}</div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <p className="contribution"><strong>My contribution</strong> {project.contribution}</p>
              <ul className="tags" aria-label="Technologies">{project.stack.map(tech => <li key={tech}>{tech}</li>)}</ul>
              <a className="text-link" href={project.demo}>Visit {project.name} <Icon name="arrow" /></a>
            </div>
          </article>)}
        </div>
      </section>
      <section id="about" className="section section-tint">
        <div className="container">
          <SectionHeading number="02" label="Background" title="About & skills" />
          <div className="about-grid">
            <div className="about-copy">
              <h3>Learning through building</h3>
              <p>I study Computer Science and Engineering (AI) at Vedam School of Technology, Sushant University. My focus is frontend development, with interests in AI, data structures and software engineering.</p>
              <p>I practise DSA in Java and use projects and open-source contributions to strengthen my development skills.</p>
              <div className="education"><span className="eyebrow">Education</span><strong>B.Tech · CSE (AI)</strong><span>Vedam School of Technology</span></div>
            </div>
            <div className="skill-grid">{skills.map(group => <div className="skill-card" key={group.title}><h3>{group.title}</h3><ul className="tags">{group.items.map(item => <li key={item}>{item}</li>)}</ul></div>)}</div>
          </div>
        </div>
      </section>
      <section id="experience" className="section container">
        <SectionHeading number="03" label="Experience" title="Leadership & contributions" />
        <div className="experience-grid">
          <div>
            <h3 className="column-title">Leadership</h3>
            <div className="entry"><span className="entry-label">Co-founder</span><h4>Grind Arena</h4><p>Co-built a coding profile dashboard and helped improve solve verification and mobile usability.</p><a href="https://grindarena.vercel.app/" className="text-link">Visit Grind Arena <Icon name="arrow" /></a></div>
            <div className="entry"><span className="entry-label">Logistics head</span><h4>Trinetra Tech Club</h4><p>Helped organise an introductory open-source workshop for first-year students.</p></div>
            <div className="entry"><span className="entry-label">Campus ambassador</span><h4>E-Cell IIT Bombay · Optima, Kadapa</h4><p>Campus ambassador roles supporting student event outreach.</p></div>
          </div>
          <div>
            <h3 className="column-title">Merged open-source PRs</h3>
            {contributions.map(item => <div className="entry" key={item.pr}><span className="entry-label">Merged · {item.pr}</span><h4>{item.name}</h4><p>{item.detail}</p><a className="text-link" href={item.url}>View pull request <Icon name="arrow" /></a></div>)}
          </div>
        </div>
      </section>
      <section id="contact" className="contact-section">
        <div className="container contact-inner">
          <div><div className="eyebrow"><span className="section-number">04</span> Contact</div><h2>Let’s connect.</h2><p>Open to remote frontend and software engineering internship opportunities.</p></div>
          <div className="contact-actions"><a className="button primary" href={linkedin}>Contact on LinkedIn <Icon name="arrow" /></a><a className="button secondary" href={github}>GitHub profile <Icon name="arrow" /></a></div>
        </div>
      </section>
    </main>
    <footer className="site-footer"><div className="container footer-inner"><span>© {currentYear} Yuvval Bhasin</span><a href="#top">Back to top ↑</a></div></footer>
  </>;
}
