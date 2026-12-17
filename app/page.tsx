import Reveal from "@/components/Reveal";
import EmailShowcase from "@/components/EmailShowcase";
import Spotlight from "@/components/Spotlight";
import { asset } from "@/lib/asset";
import { profile, platforms, ai, stack, design, crmJobs, earlier, freelance, otherClients, type Tool, type Job } from "./data";

const ToolChip = ({ t }: { t: Tool }) => (
  <span className="chip">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={asset(t.src)} alt="" width={16} height={16} />
    {t.name}
  </span>
);

const ToolTile = ({ t }: { t: Tool }) => (
  <div className="tile">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={asset(t.src)} alt="" />
    <span>{t.name}</span>
  </div>
);

function JobCard({ job, index }: { job: Job; index: number }) {
  return (
    <Reveal delay={index * 40}>
      <article className="job">
        <div className="job-side">
          <span className="period">{job.period}</span>
          {job.place && <span className="place">{job.place}</span>}
        </div>
        <div className="job-body">
          <div className="title"><h3>{job.company}</h3>{job.tags?.map((t) => <span key={t} className="tag">{t}</span>)}</div>
          <p className="role">{job.role}</p>
          <p className="intro">{job.intro}</p>
          {job.stats && <div className="stats">{job.stats.map((x) => <div key={x.label}><strong>{x.value}</strong><span>{x.label}</span></div>)}</div>}
          <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
          {job.note && <p className="note">{job.note}</p>}
          {job.site && (
            <a className="site-card" href={job.site.url} target="_blank" rel="noopener noreferrer">
              <span className="bar"><i /><i /><i /><em>{job.site.label}</em><b>Visit site ↗</b></span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(job.site.img)} alt={`${job.company} website`} loading="lazy" />
            </a>
          )}
          {job.gallery && <EmailShowcase shots={job.gallery} />}
          {job.tools && <div className="chips">{job.tools.map((t) => <ToolChip key={t.name} t={t} />)}</div>}
        </div>
      </article>
    </Reveal>
  );
}

export default function Home() {
  const all = [...platforms, ...ai, ...design, ...stack];
  return (
    <>
      <Spotlight />
      <header className="top">
        <span className="mark">HB</span>
        <nav>
          <a href="#tools">Tools</a>
          <a href="#work">Work</a>
          <a href="#freelance">Freelance</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <Reveal>
            <h1>{profile.name}</h1>
            <p className="tagline">{profile.tagline}</p>
          </Reveal>
          <Reveal delay={120}>
            <p className="summary">{profile.summary}</p>
            <p className="edu">{profile.education}</p>
            <div className="social">
              <a className="btn primary" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset("/logos/linkedin.svg")} alt="" width={16} height={16} /> LinkedIn
              </a>
              <a className="btn" href={profile.links.email}>Email me</a>
            </div>
          </Reveal>
        </section>

        <section id="tools" className="tools">
          <Reveal>
            <h2>What I work with</h2>
          </Reveal>
          <div className="marquee" aria-hidden>
            <div className="track">
              {[...all, ...all].map((t, i) => <ToolTile key={i} t={t} />)}
            </div>
          </div>
          <Reveal>
            <div className="groups">
              <div><h4>CRM &amp; platforms</h4><div className="chips">{platforms.map((t) => <ToolChip key={t.name} t={t} />)}</div></div>
              <div><h4>AI tools</h4><div className="chips">{ai.map((t) => <ToolChip key={t.name} t={t} />)}</div></div>
              <div><h4>Design</h4><div className="chips">{design.map((t) => <ToolChip key={t.name} t={t} />)}</div></div>
              <div><h4>Stack</h4><div className="chips">{stack.map((t) => <ToolChip key={t.name} t={t} />)}</div></div>
            </div>
          </Reveal>
        </section>

        <section id="work" className="work">
          <Reveal>
            <h2>CRM is the thread</h2>
            <p className="lede">Most of my career has been spent inside CRM platforms. These are the roles where it was the job.</p>
          </Reveal>
          <div className="jobs">{crmJobs.map((j, i) => <JobCard key={j.company} job={j} index={i} />)}</div>
        </section>

        <section id="freelance" className="freelance">
          <Reveal>
            <p className="eyebrow">Freelance</p>
            <div className="title big"><h2>{freelance.name}</h2>{freelance.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
            <p className="lede">{freelance.intro}</p>
          </Reveal>
          <div className="pieces">
            {freelance.pieces.map((p, i) => (
              <Reveal key={p.title} delay={i * 60}>
                <div className={`piece ${p.img ? "has-img" : ""}`}>
                  <div className="piece-text">
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                    {p.url && <a className="btn" href={p.url} target="_blank" rel="noopener noreferrer">Open {p.title.includes("editor") ? "the editor" : "the journey"} ↗</a>}
                  </div>
                  {p.url && p.img && (
                    <a className="site-card" href={p.url} target="_blank" rel="noopener noreferrer">
                      <span className="bar"><i /><i /><i /><em>{p.label}</em><b>Open ↗</b></span>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={asset(p.img)} alt={p.title} loading="lazy" />
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
          <div className="clients">
            {otherClients.map((c, i) => (
              <Reveal key={c.name} delay={i * 60}>
                <a className="client" href={c.url} target="_blank" rel="noopener noreferrer">
                  <div className="client-logo">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={asset(c.logo)} alt={`${c.name} logo`} loading="lazy" className={"whiteLogo" in c ? "dark-on-light" : ""} />
                  </div>
                  <span className="period">{c.kind}</span>
                  <div className="title"><h3>{c.name}</h3>{c.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                  <p>{c.text}</p>
                  <div className="chips">{c.tools.map((t) => <ToolChip key={t.name} t={t} />)}</div>
                  <span className="visit">{c.label} ↗</span>
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="earlier">
          <Reveal>
            <h2>Before that</h2>
          </Reveal>
          <div className="earlier-grid">
            {earlier.map((e, i) => (
              <Reveal key={e.company} delay={i * 60}>
                <div className="mini">
                  <span className="period">{e.period}</span>
                  <div className="title"><h3>{e.company}</h3></div>
                  <div className="tags">{e.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                  <p className="role">{e.role}</p>
                  <p>{e.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="contact" className="contact">
          <Reveal>
            <h2>Let&apos;s talk</h2>
            <p className="lede">Open to conversations about CRM, lifecycle email and AI-assisted marketing operations.</p>
            <div className="social">
              <a className="btn primary" href={profile.links.email}>hiagofbranco@gmail.com</a>
              <a className="btn" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </Reveal>
        </section>
      </main>
      <footer>© {new Date().getFullYear()} Hiago Branco · São Paulo</footer>
    </>
  );
}
