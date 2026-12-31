import { existsSync } from "node:fs";
import { join } from "node:path";
import { Cover, Icon } from "./art";
import { about, certificates, education, jobs, person, projects, services } from "./content";

// Shows the logo once public/dinetrack-logo.png exists, and the name until then.
const hasLogo = existsSync(join(process.cwd(), "public", "dinetrack-logo.png"));

function Tags({ items }: { items: string[] }) {
  return <ul className="tags">{items.map((x) => <li key={x}>{x}</li>)}</ul>;
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="bar">
        <div className="wrap top">
          <a className="name" href="#top">{person.name}</a>
          <nav aria-label="Main">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="wrap hero" id="top">
          <h1>{person.headline}</h1>
          <div className="intro">
            <p>{person.intro}</p>
            <div>
              <p className="actions">
                <a className="button" href="#projects">See my projects</a>
                <a className="button plain" href={`mailto:${person.email}`}>Email me</a>
              </p>
              <p className="social">
                <a href={person.github}>GitHub</a>
                <a href={person.linkedin}>LinkedIn</a>
              </p>
            </div>
          </div>
        </section>

        <section className="tint" id="about">
          <div className="wrap section split">
            <h2>About me</h2>
            <div className="story">{about.map((x) => <p key={x}>{x}</p>)}</div>
          </div>
        </section>

        <section className="wrap section" id="skills">
          <h2>Skills</h2>
          <div className="services">
            {services.map((x) => (
              <article key={x.id}>
                <Icon id={x.id} />
                <h3>{x.name}</h3>
                <p>{x.text}</p>
                <Tags items={x.tools.split(", ")} />
              </article>
            ))}
          </div>
        </section>

        <section className="tint" id="projects">
          <div className="wrap section">
            <h2>Projects</h2>
            <div className="projects">
              {projects.map((p) => (
                <article key={p.id}>
                  <Cover id={p.id} />
                  <div className="body">
                    <h3>{p.id === "dinetrack" && hasLogo ? <img className="logo" src="/dinetrack-logo.png" alt={p.name} /> : p.name}</h3>
                    <p className="quiet">{p.kind}</p>
                    <p className="lead">{p.text}</p>
                    <h4>My role</h4>
                    <p>{p.role}</p>
                    <h4>Key features</h4>
                    <ul className="points">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
                    <Tags items={p.stack} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="wrap section" id="experience">
          <h2>Experience</h2>
          <ol className="jobs">
            {jobs.map((j) => (
              <li key={j.role}>
                <span className="dates">{j.dates}</span>
                <div>
                  <h3>{j.role}</h3>
                  <p className="quiet">{j.place}</p>
                  <p>{j.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="tint" id="education">
          <div className="wrap section study">
            <div>
              <h2>Education</h2>
              <h3>{education.degree}</h3>
              <p>{education.school}</p>
              <p className="quiet">{education.dates}</p>
            </div>
            <div>
              <h2>Certificates</h2>
              <ul>{certificates.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="wrap section">
          <h2>Get in touch</h2>
          <p className="invite">Have a project or a role in mind? Send me an email.</p>
          <a className="mail" href={`mailto:${person.email}`}>{person.email}</a>
          <div className="end">
            <span>© 2026 {person.name}</span>
            <span className="links">
              <a href={person.github}>GitHub</a>
              <a href={person.linkedin}>LinkedIn</a>
              <a href="#top">Back to top</a>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
