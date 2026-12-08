import { useEffect, useMemo, useState } from 'react'
import { OrbitField } from './OrbitField'
import {
  archive,
  chambers,
  computing,
  education,
  fitness,
  mechanical,
  profile,
  space,
  type ChamberId,
} from './data'

const ids = chambers.map((c) => c.id)

function isChamber(value: string): value is ChamberId {
  return ids.includes(value as ChamberId)
}

export default function App() {
  const fromHash = window.location.hash.replace('#', '')
  const [chamber, setChamber] = useState<ChamberId>(
    isChamber(fromHash) ? fromHash : 'computing',
  )

  useEffect(() => {
    const onHash = () => {
      const next = window.location.hash.replace('#', '')
      if (isChamber(next)) setChamber(next)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((event.target as HTMLElement).tagName)) return
      const n = Number(event.key)
      if (n >= 1 && n <= 5) {
        open(ids[n - 1])
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const open = (id: ChamberId) => {
    setChamber(id)
    history.replaceState(null, '', `#${id}`)
  }

  const meta = useMemo(() => chambers.find((c) => c.id === chamber)!, [chamber])

  return (
    <div className={`shell chamber-${chamber}`}>
      <div className="grain" aria-hidden="true" />
      <header className="mast">
        <a className="monogram" href="#computing" onClick={() => open('computing')}>
          {profile.monogram}
        </a>
        <p className="mast-now">{profile.now}</p>
        <nav className="mast-contact">
          <a href={`mailto:${profile.emails[0].value}`}>{profile.emails[0].value}</a>
          <span>{profile.location}</span>
        </nav>
      </header>

      <main className="stage">
        <section className="cover">
          <h1>
            <span className="given">{profile.name.split(' ').slice(0, 1)}</span>
            <span className="family">{profile.name.split(' ').slice(1).join(' ')}</span>
          </h1>
          <p className="lede">
            M.S. Computer Science student at the University of Florida. Background in
            space engineering and mechanical engineering. AWS Certified Solutions
            Architect – Associate.
          </p>
          <ul className="signals">
            <li>M.S. Computer Science, University of Florida, Gainesville, Florida, US</li>
            <li>M.Sc. Space Engineering, University of Bremen / DLR, Bremen, Germany</li>
            <li>B.Tech. Mechanical Engineering, Sikkim Manipal University, Sikkim, India</li>
            <li>AWS Certified Solutions Architect – Associate, Feb 2025</li>
          </ul>
        </section>

        <section className="dossier" aria-labelledby="chamber-title">
          <div className="dossier-head">
            <span className="idx">{meta.index}</span>
            <div>
              <p className="chamber-kicker">{meta.kicker}</p>
              <h2 id="chamber-title">{meta.tab}</h2>
            </div>
          </div>
          {chamber === 'mechanical' && <Mechanical />}
          {chamber === 'space' && <Space />}
          {chamber === 'computing' && <Computing />}
          {chamber === 'fitness' && <Fitness />}
          {chamber === 'archive' && <Archive />}
        </section>
      </main>

      <nav className="rail" aria-label="Chambers">
        {chambers.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`tab tab-${item.id} ${chamber === item.id ? 'is-open' : ''}`}
            onClick={() => open(item.id)}
            aria-current={chamber === item.id ? 'page' : undefined}
          >
            <span className="tab-index">{item.index}</span>
            <span className="tab-name">{item.tab}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}

function Mechanical() {
  return (
    <div className="panel">
      <p className="manifesto">{mechanical.manifesto}</p>
      <div className="grid">
        {mechanical.roles.map((role) => (
          <article className="card" key={role.org + role.title}>
            <p className="when">{role.dates}</p>
            <h3>{role.title}</h3>
            <p className="org">
              {role.org} · {role.place}
            </p>
            <ul>
              {role.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="chips">
        {mechanical.tools.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </div>
  )
}

function Space() {
  return (
    <div className="panel space-panel">
      <OrbitField accent="#8ec8d4" />
      <p className="manifesto">{space.manifesto}</p>
      <article className="card featured">
        <p className="when">{space.thesis.dates}</p>
        <h3>{space.thesis.title}</h3>
        <p className="org">{space.thesis.org}</p>
        <p className="supervisors">{space.thesis.supervisors}</p>
        <p>{space.thesis.abstract}</p>
        <ul>
          {space.thesis.results.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </article>
      <div className="grid">
        {space.roles.map((role) => (
          <article className="card" key={role.org + role.title}>
            <p className="when">{role.dates}</p>
            <h3>{role.title}</h3>
            <p className="org">
              {role.org} · {role.place}
            </p>
            <ul>
              {role.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  )
}

function Computing() {
  return (
    <div className="panel">
      <p className="manifesto">{computing.manifesto}</p>
      <div className="grid">
        {computing.now.map((role) => (
          <article className="card" key={role.title}>
            <p className="when">{role.dates}</p>
            <h3>{role.title}</h3>
            <p className="org">{role.org}</p>
            <ul>
              {role.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </article>
        ))}
        <article className="card cert">
          <p className="when">{computing.cert.date}</p>
          <h3>{computing.cert.name}</h3>
          <p className="org">Valid through {computing.cert.until}</p>
        </article>
      </div>
      <h3 className="subhead">Selected software work</h3>
      <div className="grid">
        {computing.projects.map((project) => (
          <article className="card" key={project.title}>
            <p className="when">{project.dates}</p>
            <h3>{project.title}</h3>
            <ul>
              {project.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </article>
        ))}
        {computing.roles.map((role) => (
          <article className="card" key={role.title}>
            <p className="when">{role.dates}</p>
            <h3>{role.title}</h3>
            <p className="org">
              {role.org} · {role.place}
            </p>
            <ul>
              {role.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="chips">
        {Object.values(computing.skills)
          .flat()
          .map((t) => (
            <span key={t}>{t}</span>
          ))}
      </div>
    </div>
  )
}

function Fitness() {
  return (
    <div className="panel fitness-panel">
      <p className="manifesto">{fitness.manifesto}</p>
      <div className="plates" aria-hidden="true">
        <i />
        <i />
        <i />
        <b />
        <i />
        <i />
        <i />
      </div>
      <div className="grid three">
        {fitness.disciplines.map((d) => (
          <article className="card" key={d.name}>
            <p className="when">{d.status}</p>
            <h3>{d.name}</h3>
            <p>{d.copy}</p>
          </article>
        ))}
      </div>
      <ul className="creed">
        {fitness.creed.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </div>
  )
}

function Archive() {
  return (
    <div className="panel">
      <p className="manifesto">{archive.manifesto}</p>
      <h3 className="subhead">Part-time jobs</h3>
      <div className="grid">
        {archive.jobs.map((job) => (
          <article className="card" key={job.org}>
            <p className="when">{job.dates}</p>
            <h3>{job.title}</h3>
            <p className="org">{job.org}</p>
            <ul>
              {job.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <h3 className="subhead">Timeline</h3>
      <ol className="timeline">
        {archive.timeline.map((row) => (
          <li key={row.dates + row.title}>
            <span className="when">{row.dates}</span>
            <strong>{row.title}</strong>
            <span className="org">{row.org}</span>
          </li>
        ))}
      </ol>
      <div className="edu">
        {education.map((e) => (
          <article className="card" key={e.school}>
            <p className="when">{e.dates}</p>
            <h3>{e.credential}</h3>
            <p className="org">
              {e.school} · {e.place}
            </p>
            <p>{e.notes}</p>
          </article>
        ))}
      </div>
      <ul className="notes">
        {archive.notes.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
      <footer className="colophon">
        <div>
          {profile.emails.map((e) => (
            <a key={e.value} href={`mailto:${e.value}`}>
              {e.value}
            </a>
          ))}
        </div>
        <div>
          {profile.phones.map((p) => (
            <span key={p.value}>
              {p.label} {p.value}
            </span>
          ))}
        </div>
        <div>
          {profile.languages.map((l) => (
            <span key={l.name}>
              {l.name} · {l.level}
            </span>
          ))}
        </div>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </footer>
    </div>
  )
}
