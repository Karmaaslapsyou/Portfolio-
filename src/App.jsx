import { useEffect, useState } from 'react'
import { guideLines, nav, facts, projects, jobs, learning, journey, links } from './data'

const base = import.meta.env.BASE_URL
// One avatar image per section. Missing files fall back to avatar.png, so you can add poses one at a time.
const poses = { home: 'avatar.png', about: 'public/hand on chest.png', projects: 'avatar-projects.png', experience: 'avatar-experience.png', learning: 'avatar-experience.png', journey: 'avatar-experience.png', contact: 'avatar-contact.png' }
const ids = ['home', 'about', 'projects', 'experience', 'learning', 'journey', 'contact']

function useActive() {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    ids.forEach((id) => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return active
}

function Guide({ active, text, onTap }) {
  return (
    <button className={'guide' + (active === 'home' ? ' hero' : '')} onClick={onTap} aria-label="Harshal's guide. Click to say hi.">
      <span className="bubble" key={text} role="status">{text}</span>
      <img src={base + (poses[active] || 'avatar.png')} alt="Cartoon avatar of Harshal"
        onError={(e) => { if (!e.currentTarget.src.endsWith('/avatar.png')) e.currentTarget.src = base + 'avatar.png' }} />
    </button>
  )
}

export default function App() {
  const active = useActive()
  const [override, setOverride] = useState(null)
  const say = (t, ms) => { setOverride(t); if (ms) setTimeout(() => setOverride(null), ms) }
  const text = override ?? guideLines[active]

  return (
    <>
      <header className="nav">
        <a href="#home" className="logo" ><strong > 🙏 नमस्कार मंडळी ...</strong></a>
        <nav aria-label="Sections">
          {nav.map(([id, label]) => <a key={id} href={'#' + id} className={active === id ? 'on' : ''}>{label}</a>)}
        </nav>
        <a className="btn small" href={base + 'resume.pdf'} target="_blank" rel="noreferrer"
           onMouseEnter={() => say(guideLines.resume)} onMouseLeave={() => say(null)}>Resume</a>
      </header>

      <main>
        <section id="home" className="hero-sec">
          <h1>Harshal<br />Here!!</h1>
          <p className="lede"> A Java Full Stack Developer, who builds real projects and love to document HimSELF :)</p>
          <div className="row">
            <a className="btn" href="#projects">See what I've built</a>
            <a className="btn ghost" href="#contact">Say hello</a>
          </div>
        </section>

        <section id="about">
          <h2>About</h2>
          <div className="about">
            <figure className="idcard">
              <img src={base + 'public/blackbg.png'} alt="Portrait of Harshal Jawale" />
              <figcaption><strong>Harshal Jawale</strong><span>Computer Engineering, Nashik</span></figcaption>
            </figure>
            <div>
              <p className="big">I'm a final-year Computer Engineering student working toward becoming a Java full stack developer. I like building apps that solve a real need, like the expense tracker I made because I wanted one for myself.</p>
              <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </div>
          </div>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <ul className="plist">
            {projects.map((p) => (
              <li key={p.name}>
                <div className="meta"><b>{p.when}</b><span>{p.status}</span></div>
                <div><h3>{p.name}</h3><p>{p.text}</p>
                  <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  {p.links.length > 0 && <p className="plinks">{p.links.map(([l, u]) => <a key={l} href={u} target="_blank" rel="noreferrer">{l}</a>)}</p>}</div>
              </li>
            ))}
          </ul>
        </section>

        <section id="experience">
          <h2>Experience</h2>
          <ol className="timeline">
            {jobs.map((j) => (
              <li key={j.org}>
                <span className="when">{j.when}</span>
                <h3>{j.role}, {j.org}</h3>
                <small>{j.place}</small>
                <p>{j.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="learning">
          <h2>Learning and tools</h2>
          <div className="grid">
            {learning.filter(([, d]) => !d.startsWith('TODO')).map(([t, d]) => <article key={t}><h3>{t}</h3><p>{d}</p></article>)}
          </div>
        </section>

        <section id="journey">
          <h2>The long way here</h2>
          <ol className="timeline">
            {journey.map(([w, t]) => <li key={w}><span className="when">{w}</span><p>{t}</p></li>)}
          </ol>
          <p className="soon">This page will keep growing with photos, stories and everything outside code.</p>
        </section>

        <section id="contact">
          <h2>Let's talk</h2>
          <p className="big">Looking for a Java Full Stack Developer role. Happy to talk about anything I've built.</p>
          <a className="mail" href={'mailto:' + links.email}>{links.email}</a>
          <div className="row">
            <a className="btn ghost" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn ghost" href={links.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn ghost" href={links.contact} target="_blank" rel="noreferrer">Direct Contact ?</a>
          </div>
        </section>
      </main>

      <footer>© Created with 🧡 BY Developer: Harshal</footer>
      <Guide active={active} text={text} onTap={() => say(guideLines.click, 3000)} />
    </>
  )
}
