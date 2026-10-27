import { projects, type Project } from '../content.ts';
import { Reveal, SectionHeading } from './Reveal.tsx';

export function Projects() {
  return (
    <section id="work" className="section">
      <SectionHeading
        index="04"
        eyebrow="Featured builds"
        title={
          <>
            Side projects that get <span className="text-accent">used for real.</span>
          </>
        }
      />
      <div className="flex flex-col gap-24 md:gap-32">
        {projects.map((p, i) => (
          <ProjectRow key={p.name} project={p} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}

function ProjectRow({ project: p, flip }: { project: Project; flip: boolean }) {
  return (
    <div className={`grid items-center gap-12 lg:grid-cols-[1.35fr_1fr] ${flip ? 'lg:grid-cols-[1fr_1.35fr]' : ''}`}>
      <Reveal className={flip ? 'lg:order-2' : ''}>
        <DeviceFrame project={p} />
      </Reveal>

      <Reveal delay={0.15} className={flip ? 'lg:order-1' : ''}>
        <div className="flex items-center gap-3">
          <img src={p.icon} alt="" className="size-12 rounded-xl" />
          <div>
            <h3 className="font-display text-2xl font-bold">{p.name}</h3>
            <p className="font-mono text-xs tracking-widest text-muted uppercase">
              {p.code} · {p.kind}
            </p>
          </div>
        </div>
        <p className="mt-5 text-lg font-medium">{p.tagline}</p>
        <p className="mt-3 text-muted">{p.description}</p>
        <ul className="mt-6 space-y-2">
          {p.features.map((f) => (
            <li key={f} className="flex gap-3 text-sm">
              <span className="mt-1.5 size-1.5 shrink-0 rotate-45 bg-accent" />
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span key={s} className="chip px-2.5 py-1 text-xs">
              {s}
            </span>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={p.live} target="_blank" rel="noreferrer" className="btn-primary">
            Try it live ↗
          </a>
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noreferrer" className="btn-ghost">
              Source on GitHub
            </a>
          )}
        </div>
      </Reveal>
    </div>
  );
}

/** Screenshots in an iPad or browser-window frame; hovering crossfades to the second screen. */
function DeviceFrame({ project: p }: { project: Project }) {
  const screens = (
    <>
      <img
        src={p.screens[0]}
        alt={`${p.name} screenshot`}
        className="absolute inset-0 size-full object-cover object-top transition-opacity duration-700 group-hover:opacity-0"
      />
      <img
        src={p.screens[1]}
        alt=""
        className="absolute inset-0 size-full object-cover object-top opacity-0 transition-opacity duration-700 group-hover:opacity-100"
      />
      <span className="absolute right-3 bottom-3 rounded-full bg-hot px-3 py-1 font-mono text-[10px] tracking-widest text-white uppercase opacity-0 transition-opacity group-hover:opacity-100">
        Open live ↗
      </span>
    </>
  );

  if (p.device === 'browser') {
    const host = new URL(p.live).host;
    return (
      <a
        href={p.live}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${p.name} live`}
        className="group block overflow-hidden rounded-2xl bg-surface shadow-2xl ring-1 ring-line transition-transform duration-500 hover:rotate-1"
      >
        <div className="flex items-center gap-3 border-b border-line bg-bg-alt px-4 py-2.5">
          <span className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-hot" />
            <span className="size-2.5 rounded-full bg-accent-strong opacity-60" />
            <span className="size-2.5 rounded-full bg-muted opacity-40" />
          </span>
          <span className="flex-1 truncate rounded-md bg-bg px-3 py-1 text-center font-mono text-[11px] text-muted">{host}</span>
        </div>
        <div className="relative aspect-[1200/780] bg-bg-alt">{screens}</div>
      </a>
    );
  }

  return (
    <a
      href={p.live}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open ${p.name} live`}
      className="group relative block rounded-[2.2rem] bg-ink p-3 shadow-2xl ring-1 ring-line transition-transform duration-500 hover:-rotate-1 sm:p-4"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.4rem] bg-bg-alt">{screens}</div>
      <span className="absolute top-1/2 right-1.5 size-1.5 -translate-y-1/2 rounded-full bg-white/20 sm:right-2" />
    </a>
  );
}
