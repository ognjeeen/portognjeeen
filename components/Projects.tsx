import Image, { type StaticImageData } from 'next/image';
import type { ReactNode } from 'react';
import Letterboard from './Letterboard';
import propertyPulse from '@/public/projects/propertyPulse.png';
import jokeis from '@/public/projects/jokeis.png';
import gitcord from '@/public/projects/gitcord.png';
import edefyn from '@/public/projects/edefyn.png';
import movieTwist from '@/public/projects/movieTwist.png';
import codexWidget from '@/public/projects/widget-native-4x.png';
import relayIceCutter from '@/public/projects/cold-relay-ice-cutter.jpg';
import relayFrozenDock from '@/public/projects/cold-relay-frozen-dock.jpg';
import relayCoolingWells from '@/public/projects/cold-relay-cooling-wells.jpg';

type Feature = {
  id: 'edefyn' | 'movie' | 'widget';
  name: string;
  subtitle: string;
  title: ReactNode;
  tagline: ReactNode;
  emblem?: ReactNode;
  image: StaticImageData;
  alt: string;
  still: string;
  credit: string;
  description: string;
  technologies: string[];
  href: string;
  action: string;
};

const features: Feature[] = [
  {
    id: 'edefyn',
    name: 'Edefyn',
    subtitle: 'Gaming news, followed as stories',
    title: (
      <>
        <Image className="poster-mark" src="/projects/edefyn-mark.svg" alt="" width={400} height={400} />
        Edefyn
      </>
    ),
    tagline: <>Every game story.<br />One long thread.</>,
    image: edefyn,
    alt: 'Edefyn homepage with the stories updated this week, the biggest news of the day, and upcoming release dates.',
    still: "What's confirmed, what's a rumor, what comes next.",
    credit: 'Edefyn',
    description: 'An automated gaming news platform that brings information from multiple sources into continuously updated stories. I founded it and run it on my own, with more than 1,500 articles published since October 2026.',
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'OpenAI API'],
    href: 'https://edefyn.com/',
    action: 'Visit Edefyn',
  },
  {
    id: 'movie',
    name: 'MovieTwist',
    subtitle: "A film lover's side project",
    title: <>Movie<br />Twist</>,
    tagline: <>Your movies.<br />A little help choosing.</>,
    emblem: (
      <svg className="emblem spin" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="48" fill="currentColor" />
        <g className="emblem-holes">
          <circle cx="50" cy="22" r="11" />
          <circle cx="50" cy="78" r="11" />
          <circle cx="22" cy="50" r="11" />
          <circle cx="78" cy="50" r="11" />
          <circle cx="50" cy="50" r="4" />
        </g>
      </svg>
    ),
    image: movieTwist,
    alt: 'MovieTwist movie search, with Interstellar in the search field.',
    still: "Your watchlist. Tonight's decision.",
    credit: 'MovieTwist',
    description: 'A Next.js app that picks what to watch from your own movie selection. More than 1,000 people tried it in a single month.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    href: 'https://movie-twist.com/',
    action: 'Visit MovieTwist',
  },
  {
    id: 'widget',
    name: 'Codex widget',
    subtitle: 'A tool for the everyday',
    title: <>Codex<br />Usage<br />Widget</>,
    tagline: <>Usage limits.<br />On your desktop.</>,
    emblem: (
      <svg className="emblem gauge" viewBox="0 0 100 100" aria-hidden="true">
        <circle className="gauge-arc" cx="50" cy="50" r="44" pathLength="100" />
        <circle cx="50" cy="50" r="28" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
    image: codexWidget,
    alt: 'Codex Usage Widget showing remaining subscription limits and reset times. Example screenshot.',
    still: 'A small window into your workday.',
    credit: 'Codex Usage Widget',
    description: 'An open-source Windows widget for subscription limits, reset times, and live task activity. Built for myself, then downloaded a few hundred times.',
    technologies: ['C#', '.NET', 'WPF', 'JSON-RPC', 'Win32'],
    href: 'https://codex-usage-widget.ognjen-marinkovic.chatgpt.site/',
    action: 'Explore the widget',
  },
];

type Bill = {
  id: 'monocode' | 'relay';
  name: string;
  subtitle: string;
  title: ReactNode;
  tagline: ReactNode;
  emblem: ReactNode;
  footer: string;
  description: string;
  technologies: string[];
  link?: { href: string; label: string };
};

// Smaller posters: open-source contributions and work in progress.
const bills: Bill[] = [
  {
    id: 'monocode',
    name: 'MonoCode',
    subtitle: 'A supporting role in open source',
    title: <>Mono<br />Code</>,
    tagline: <>Your coding agents.<br />One desktop.</>,
    emblem: (
      <svg className="emblem" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="11" aria-hidden="true">
        <path d="m14 22 30 28-30 28M54 80h34" />
      </svg>
    ),
    footer: 'Open source',
    description: 'An open-source desktop app for working with AI coding agents. I contribute to its GitHub integrations, notification controls, and Windows-specific improvements.',
    technologies: ['React', 'TypeScript', 'Rust', 'Tauri'],
    link: {
      href: 'https://github.com/hardbeat920/monocode/pulls?q=author:ognjeeen+is:merged',
      label: 'See my merged PRs',
    },
  },
  {
    id: 'relay',
    name: 'Cold Relay',
    subtitle: 'In development',
    title: <>Cold<br />Relay</>,
    tagline: <>Hold the line.<br />Wave after wave.</>,
    emblem: (
      <svg className="emblem" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="8" aria-hidden="true">
        <circle cx="50" cy="50" r="8" fill="currentColor" />
        <circle cx="50" cy="50" r="25" />
        <circle cx="50" cy="50" r="44" />
      </svg>
    ),
    footer: 'Coming soon',
    description: 'A 3D wave shooter that runs in the browser, with a skill tree and weapon mods. Two-player co-op over WebSocket is in testing.',
    technologies: ['JavaScript', 'WebGL', 'Node.js', 'PostgreSQL'],
  },
];

// In-game stills. The first one is shown large.
const relayStills = [
  {
    image: relayIceCutter,
    alt: 'Cold Relay in play: robots and drones close in under a giant orange and white ice-cutting wheel.',
    sizes: '(max-width: 560px) 92vw, 730px',
  },
  {
    image: relayFrozenDock,
    alt: 'A cargo ship frozen into the ice at a dock, under a purple and turquoise sky.',
    sizes: '(max-width: 560px) 46vw, 370px',
  },
  {
    image: relayCoolingWells,
    alt: 'Cold Relay in play: a squad of robots advances past tall blue ice crystals.',
    sizes: '(max-width: 560px) 46vw, 370px',
  },
];

type EarlierProject = {
  name: string;
  description: string;
  technologies: string[];
  href?: string;
  image?: StaticImageData;
};

const earlierProjects: EarlierProject[] = [
  {
    name: 'PropertyPulse',
    href: 'https://property-pulse-jade.vercel.app/',
    image: propertyPulse,
    description: 'A rental application with property search, authentication, and listing management.',
    technologies: ['Next.js', 'React', 'Tailwind', 'MongoDB', 'Mongoose', 'NextAuth.js'],
  },
  {
    name: 'Jokeis',
    href: 'https://jokeis.vercel.app/',
    image: jokeis,
    description: 'Jokes, likes, and conversations. Post as yourself or stay anonymous.',
    technologies: ['Next.js', 'React', 'Tailwind', 'MongoDB', 'Mongoose', 'NextAuth.js'],
  },
  {
    name: 'GitCord',
    href: 'https://github.com/ognjeeen/gitcord',
    image: gitcord,
    description: 'A GitHub and Discord integration that brings every commit into the conversation.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind'],
  },
  {
    name: 'Rent-a-car',
    description: 'A full-stack rent-a-car platform, from the booking flow and vehicle availability to the admin side.',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma'],
  },
];

function Billing({ technologies }: { technologies: string[] }) {
  return (
    <div className="billing">
      <div className="billing-row"><span className="small">A project by</span><span className="large">Ognjen Marinković</span></div>
      <div className="billing-row">
        <span className="small">with</span>
        {technologies.map((technology, index) => (
          <span className="billing-credit" key={technology}>
            {index > 0 && <span className="small" aria-hidden="true">·</span>}
            <span className="large">{technology}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function FeatureFilm({ feature }: { feature: Feature }) {
  const widget = feature.id === 'widget';
  return (
    <article className="feature" aria-labelledby={`${feature.id}-title`}>
      <div className="poster-case reveal">
        <div className={`poster poster-${feature.id}`} data-tilt>
          <p className="poster-tagline">{feature.tagline}</p>
          <p className="poster-title" aria-hidden="true">{feature.title}</p>
          {feature.emblem}
          <Billing technologies={feature.technologies} />
        </div>
      </div>
      <div className="feature-copy">
        <figure className={`screen reveal ${widget ? 'screen-widget' : ''}`} data-screen>
          <div className="screen-picture">
            <Image src={feature.image} alt={feature.alt} fill unoptimized={widget}
              sizes="(max-width: 900px) 92vw, 640px" />
          </div>
          <span className="cue-mark" aria-hidden="true" />
          <figcaption><span>{feature.still}</span><span>{feature.credit}</span></figcaption>
        </figure>
        <div className="feature-meta reveal">
          <h3 id={`${feature.id}-title`}>{feature.name} <span>{feature.subtitle}</span></h3>
          <p>{feature.description}</p>
          <ul className="chips" aria-label="Technologies">
            {feature.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
          <div className="feature-actions">
            <a className="ticket" href={feature.href} target="_blank" rel="noopener noreferrer">{feature.action}</a>
            <button className="reel-button" type="button" data-roll hidden>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" />
                <path d="m10 9 5 3-5 3V9Z" fill="currentColor" />
              </svg>
              Roll the reel again
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function BillEntry({ bill }: { bill: Bill }) {
  return (
    <article className="bill reveal" aria-labelledby={`${bill.id}-title`}>
      <div className="poster-case">
        <div className={`poster poster-small poster-${bill.id}`} data-tilt>
          <p className="poster-tagline">{bill.tagline}</p>
          <p className="poster-title" aria-hidden="true">{bill.title}</p>
          {bill.emblem}
          <div className="billing"><span className="large">{bill.footer}</span></div>
        </div>
      </div>
      <div className="feature-meta">
        <h3 id={`${bill.id}-title`}>{bill.name} <span>{bill.subtitle}</span></h3>
        <p>{bill.description}</p>
        <ul className="chips" aria-label="Technologies">
          {bill.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        {bill.link && (
          <a className="text-link" href={bill.link.href} target="_blank" rel="noopener noreferrer">{bill.link.label}</a>
        )}
      </div>
    </article>
  );
}

function RelayTeaser() {
  return (
    <figure className="screen teaser reveal" data-screen>
      <div className="teaser-stills">
        {relayStills.map((still) => (
          <div className="screen-picture" key={still.alt}>
            <Image src={still.image} alt={still.alt} fill sizes={still.sizes} />
          </div>
        ))}
      </div>
      <figcaption><span>A first look at Cold Relay.</span><span>Captured in the game</span></figcaption>
    </figure>
  );
}

export default function Projects() {
  return (
    <div className="wrap">
      <section className="showing" id="work" aria-labelledby="work-title">
        <div className="section-heading">
          <Letterboard className="sign" id="work-title" lines={['Now showing']} />
          <p>
            Personal projects.<br />Written, built, and maintained by me.<br />
            <a href="https://github.com/ognjeeen" target="_blank" rel="noopener noreferrer">Find me on GitHub</a>
          </p>
        </div>
        {features.map((feature) => <FeatureFilm feature={feature} key={feature.id} />)}
      </section>

      <section className="also-showing" aria-labelledby="also-title">
        <div className="section-heading">
          <Letterboard className="sign" id="also-title" lines={['Also on the bill.']} />
          <p>One open-source project I contribute to, and one game still in the making.</p>
        </div>
        <div className="bill-list">
          {bills.map((bill) => <BillEntry bill={bill} key={bill.id} />)}
        </div>
        <RelayTeaser />
      </section>

      <section className="archive" aria-labelledby="archive-title">
        <div className="section-heading">
          <Letterboard className="sign" id="archive-title" lines={['The earlier work.']} />
          <p>Four earlier projects, each a different experiment.</p>
        </div>
        <div className="film" aria-hidden="true">
          <div className="film-track">
            <div className="film-cell film-cell-blank">Start</div>
            {earlierProjects.map((project, index) => (
              <div className={`film-cell ${project.image ? '' : 'film-cell-blank film-cell-title'}`} key={project.name}>
                {project.image
                  ? <Image src={project.image} alt="" fill sizes="(max-width: 650px) 220px, 330px" />
                  : project.name}
                <span className="frame-number">{index + 1}A</span>
              </div>
            ))}
            <div className="film-cell film-cell-blank">Tail</div>
          </div>
        </div>
        <div className="archive-list">
          {earlierProjects.map((project, index) => (
            <article className="archive-item reveal" key={project.name}>
              <span className="frame-number-label">{index + 1}A</span>
              {project.href ? (
                <a className="archive-title" href={project.href} target="_blank" rel="noopener noreferrer">
                  <h3>{project.name}</h3>
                  <span className="archive-badge">Archived</span>
                </a>
              ) : (
                <div className="archive-title"><h3>{project.name}</h3></div>
              )}
              <p>{project.description}</p>
              <p className="archive-tools">{project.technologies.join(', ')}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
