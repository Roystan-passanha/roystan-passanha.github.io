import { useEffect, useRef, useState } from 'react';
import Scene from './Scene';
import { education, experience, profile, projects, skills, stats, tools } from './data';

/** Fades a block in the first time it scrolls into view. */
function Reveal({ children, delay = 0, as: Tag = 'div', className = '' }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || !('IntersectionObserver' in window)) { setSeen(true); return undefined; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(node);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal ${seen ? 'is-seen' : ''} ${className}`} style={{ transitionDelay: `${delay}s` }}>{children}</Tag>;
}

/** Counts up to a number once it is on screen. */
function Count({ to }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) { setN(to); return undefined; }
    let frame;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = now => { const k = Math.min(1, (now - start) / 1200); setN(Math.round(to * (1 - (1 - k) ** 3))); if (k < 1) frame = requestAnimationFrame(tick); };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(node);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [to]);
  return <span ref={ref}>{n.toLocaleString('en-US')}</span>;
}

function Heading({ eyebrow, children, note }) {
  return (
    <Reveal className="heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{children}</h2>
      {note ? <p className="heading__note">{note}</p> : null}
    </Reveal>
  );
}

export default function App() {
  // How far the page has scrolled through the first screen, 0 to 1. The big name fades out with it
  // and the name in the top bar fades in, so the name is always on screen somewhere.
  useEffect(() => {
    let frame = 0;
    const set = () => { frame = 0; document.documentElement.style.setProperty('--s', Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.85))).toFixed(3)); };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(set); };
    set();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, []);

  return (
    <>
      <header className="nav">
        <a href="#top" className="nav__logo" aria-label="Roystan Passanha, home"><span className="nav__rp">RP</span><span className="nav__name" aria-hidden="true">{profile.name}</span></a>
        <nav aria-label="Sections">
          <a href="#tools">Tools</a>
          <a href="#work">Analysis</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
        </nav>
        <a href="#contact" className="pillbtn pillbtn--dark nav__cta">Contact</a>
      </header>

      <main id="top">
        <section className="hero">
          <p className="hero__meta"><span className="dot" /> {profile.role} · {profile.location}</p>
          <h1 className="hero__name">
            <span>Roystan</span> <span>Passanha</span>
          </h1>
          <div className="hero__stage">
            <p className="hero__word hero__word--left" aria-label="Slow spreadsheets in, working tools out.">
              <span>Slow</span>
              <span><em>spreadsheets</em></span>
              <span>in.</span>
            </p>
            <div className="pill" aria-hidden="false">
              <Scene />
            </div>
            <p className="hero__word hero__word--right" aria-hidden="true">
              <span>Working</span>
              <span><em>tools</em></span>
              <span>out.</span>
            </p>
          </div>
          <p className="hero__intro">
            I take manual work in Excel and turn it into tools and reports people can use without training. Five of them are live below, so you can try them before you read another word.
          </p>
          <div className="hero__actions">
            <a className="pillbtn pillbtn--dark" href="#tools">Try the tools <span aria-hidden="true">↓</span></a>
            <a className="pillbtn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="pillbtn" href={`mailto:${profile.email}`}>Email me</a>
          </div>
        </section>

        <section className="stats" aria-label="In numbers">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="stat">
              <span className="stat__value"><Count to={s.value} />{s.suffix}</span>
              <span className="stat__label">{s.label}</span>
            </Reveal>
          ))}
        </section>

        <section id="tools" className="section">
          <Heading eyebrow="Open and try" note="Each one runs in your browser. Nothing to install, no sign-up, and the demo data is made up.">Tools you can use <em>right now</em></Heading>
          <div className="tools">
            {tools.map((t, i) => (
              <Reveal key={t.slug} as="article" className={`tool ${i === 0 ? 'tool--wide' : ''}`} delay={(i % 2) * 0.08}>
                <a className="tool__shot" href={t.url} target="_blank" rel="noreferrer" aria-label={`Open ${t.title}`}>
                  <img src={t.shot} alt={`${t.title} screenshot`} loading="lazy" width="1280" height="800" />
                </a>
                <div className="tool__body">
                  <p className="chip">{t.kind}</p>
                  <h3>{t.title}</h3>
                  <p>{t.summary}</p>
                  <p className="tool__try">{t.try}</p>
                  <div className="tool__links">
                    <a className="pillbtn pillbtn--dark" href={t.url} target="_blank" rel="noreferrer">Open the live tool <span aria-hidden="true">↗</span></a>
                    <a className="pillbtn" href={t.code} target="_blank" rel="noreferrer">Code</a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="work" className="section">
          <Heading eyebrow="Analysis and automation">Projects with <em>numbers</em> behind them</Heading>
          <div className="grid">
            {projects.map((p, i) => (
              <Reveal key={p.title} as="article" className="card" delay={(i % 2) * 0.08}>
                <p className="chip">{p.tag}</p>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <p className="card__result">{p.result}</p>
                {p.repo ? <a className="card__link" href={`${profile.github}/${p.repo}`} target="_blank" rel="noreferrer">View the code <span aria-hidden="true">→</span></a> : <span className="card__link card__link--off">Private repository</span>}
              </Reveal>
            ))}
          </div>
        </section>

        <section id="experience" className="section">
          <Heading eyebrow="Experience">Where I've <em>worked</em></Heading>
          <ol className="timeline">
            {experience.map(e => (
              <Reveal as="li" key={e.org + e.when}>
                <p className="timeline__when">{e.when}</p>
                <div>
                  <h3>{e.title} <span>· {e.org}</span></h3>
                  <p>{e.what}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </section>

        <section id="skills" className="section">
          <Heading eyebrow="Toolkit">Skills</Heading>
          <div className="skills">
            {skills.map((g, i) => (
              <Reveal key={g.group} className="skills__group" delay={i * 0.05}>
                <h3>{g.group}</h3>
                <ul>{g.items.map(item => <li key={item} className="chip">{item}</li>)}</ul>
              </Reveal>
            ))}
          </div>
          <Reveal className="education">
            <h3>Education</h3>
            <ul>{education.map(e => <li key={e}>{e}</li>)}</ul>
          </Reveal>
        </section>

        <section id="contact" className="contact">
          <Reveal className="contact__pill">
            <p className="eyebrow">Contact</p>
            <h2>Have a slow process? <em>Send it over.</em></h2>
            <p>I'm in Dubai. Email is the fastest way to reach me.</p>
            <a className="pillbtn pillbtn--light pillbtn--lg" href={`mailto:${profile.email}`}>{profile.email}</a>
          </Reveal>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href={profile.github} target="_blank" rel="noreferrer">github.com/Roystan-passanha</a>
      </footer>
    </>
  );
}
