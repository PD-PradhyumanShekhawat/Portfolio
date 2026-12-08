import { useEffect, useMemo, useState } from 'react'
import { OrbitField } from './OrbitField'
import {
  archive,
  chambers,
  computing,
  mechanical,
  personalProjects,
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
      if (n >= 1 && n <= ids.length) {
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
            M.Sc. Computer Science student at the University of Florida. Background in
            space engineering and mechanical engineering. AWS Certified Solutions
            Architect – Associate.
          </p>
          <ul className="signals">
            <li>
              <strong>M.Sc. Computer Science</strong>, University of Florida,
              Gainesville, Florida, US
            </li>
            <li>
              <strong>M.Sc. Space Engineering</strong>, University of Bremen / DLR,
              Bremen, Germany
            </li>
            <li>
              <strong>B.Tech. Mechanical Engineering</strong>, Sikkim Manipal
              University, Sikkim, India
            </li>
            <li>AWS Certified Solutions Architect – Associate, Feb 2025</li>
          </ul>
          <h3 className="subhead cover-sub">Timeline</h3>
          <ol className="timeline cover-timeline">
            {archive.timeline.map((row) => (
              <li key={row.dates + row.title}>
                <span className="when">{row.dates}</span>
                <strong>{row.title}</strong>
                <span className="org">{row.org}</span>
              </li>
            ))}
          </ol>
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
          {chamber === 'projects' && <Projects />}
        </section>
      </main>

      <nav className="rail" aria-label="Sections">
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
        <p>{space.thesis.abstract}</p>
        <ul>
          {space.thesis.results.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </article>
      <article className="card featured">
        <p className="when">{space.astra.dates}</p>
        <h3>{space.astra.title}</h3>
        <p className="org">
          {space.astra.org} · {space.astra.place}
        </p>
        <ul>
          {space.astra.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </article>
      <h3 className="subhead">Hot-fire and workshop video</h3>
      <div className="video-grid">
        {space.videos.map((video) => (
          <a
            key={video.id}
            className="video-card"
            href={`https://www.youtube.com/watch?v=${video.id}`}
            target="_blank"
            rel="noreferrer"
          >
            <span className="video-thumb">
              <img
                src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                alt=""
              />
              <span className="play" aria-hidden="true" />
            </span>
            <span className="video-title">{video.title}</span>
            <span className="org">{video.note}</span>
          </a>
        ))}
      </div>
      <p className="channel-link">
        More from the team:{' '}
        <a href={space.channel.url} target="_blank" rel="noreferrer">
          {space.channel.label}
        </a>
      </p>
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

function Projects() {
  return (
    <div className="panel">
      <p className="manifesto">{personalProjects.manifesto}</p>
      <div className="grid">
        {personalProjects.groups.map((group) => (
          <article className="card" key={group.title}>
            <p className="when">{group.dates}</p>
            <h3>
              {group.url ? (
                <a href={group.url} target="_blank" rel="noreferrer">
                  {group.title}
                </a>
              ) : (
                group.title
              )}
            </h3>
            <p className="org">{group.course}</p>
            {group.links.length > 0 && (
              <p className="repo-links">
                {group.links.map((link) => (
                  <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                ))}
              </p>
            )}
            <ul>
              {group.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  )
}
