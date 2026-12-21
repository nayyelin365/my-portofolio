import Image from "next/image";
import { AppPanel } from "@/components/app-panel";
import { ClientPanel } from "@/components/client-panel";
import { HeroPhoto } from "@/components/hero-photo";
import type { Credential } from "@/data/portfolio";
import { apps, certificates, clientApps, education, jobs, languages, links, skills } from "@/data/portfolio";

const nav = [
  ["Apps", "#apps"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

const social = [
  ["LinkedIn", links.linkedin],
  ["GitHub", links.github],
  ["Medium", links.medium],
];

const heading = "text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-5xl";

function Hero() {
  return (
    <header className="relative flex flex-col bg-black lg:min-h-[min(100svh,900px)] lg:flex-row">
      <div className="gutter flex flex-col lg:w-[52%] lg:pr-8">
        <nav aria-label="Main" className="-mx-3 flex flex-wrap py-4 font-semibold">
          {nav.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="inline-flex min-h-11 items-center px-3 underline-offset-4 hover:underline"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="my-auto py-10 lg:py-12">
          <h1 className="text-[clamp(3.75rem,9.4vw,9rem)] font-bold leading-[0.88] tracking-[-0.045em]">
            Nay Ye Lin
          </h1>
          <p className="mt-7 max-w-[30ch] text-xl leading-snug sm:text-2xl">
            Senior Flutter Developer at HTUT, working remotely from Bangkok. I build Android
            and iOS apps.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-lg font-semibold">
            <a
              href={`mailto:${links.email}`}
              className="inline-flex min-h-13 items-center rounded-full bg-blue px-7 text-white transition-colors hover:bg-deep"
            >
              Email me
            </a>
            <a
              href="#apps"
              className="inline-flex min-h-13 items-center rounded-full border-2 border-white px-7 transition-colors hover:bg-white hover:text-black"
            >
              See the apps
            </a>
          </div>
        </div>

        <ul aria-label="Apps I have worked on" className="flex flex-wrap gap-3 pb-8">
          {apps.map((app) => (
            <li key={app.id}>
              <a
                href={`#${app.id}`}
                aria-label={app.name}
                title={app.name}
                className="block transition-transform hover:-translate-y-1"
              >
                <Image
                  src={`/apps/${app.icon}`}
                  alt=""
                  width={52}
                  height={52}
                  loading="eager"
                  className="size-12 rounded-xl bg-white object-cover"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/4] lg:aspect-auto lg:flex-1">
        <HeroPhoto />
      </div>
    </header>
  );
}

function Apps() {
  return (
    <section id="apps" className="gutter py-20 lg:py-28">
      <div className="mx-auto max-w-[1296px]">
        <h2 className={`${heading} max-w-[18ch]`}>
          Nine apps, three of them past 100,000 downloads
        </h2>
        <p className="mt-5 text-lg">Download counts are from Google Play, December 2026.</p>
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {apps.map((app) => (
            <AppPanel key={app.id} app={app} />
          ))}
        </div>

        <h2 className={`${heading} mt-20 lg:mt-28`}>Mobile apps I’m building now</h2>
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {clientApps.map((app) => (
            <ClientPanel key={app.name} app={app} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="gutter bg-panel py-20 lg:py-28">
      <div className="mx-auto max-w-[1296px]">
        <h2 className={`${heading} max-w-[20ch]`}>
          Building mobile apps since 2019, in Flutter since 2020
        </h2>
        <ol className="mt-14">
          {jobs.map((job) => (
            <li
              key={job.when}
              className="grid gap-x-10 gap-y-3 border-t border-white/25 py-8 md:grid-cols-[10rem_minmax(0,1fr)] lg:grid-cols-[12rem_minmax(0,1fr)_minmax(0,1.35fr)]"
            >
              <p className={`text-lg ${job.when.endsWith("now") ? "font-bold" : "text-muted"}`}>
                {job.when}
              </p>
              <div>
                <h3 className="text-2xl font-bold leading-tight">{job.role}</h3>
                <p className="mt-1 text-lg text-muted">{job.where}</p>
              </div>
              <p className="max-w-[62ch] text-lg leading-relaxed text-white/90 md:col-start-2 lg:col-start-3">
                {job.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Credentials({ title, items }: { title: string; items: Credential[] }) {
  return (
    <div>
      <h3 className="text-2xl font-bold">{title}</h3>
      <dl className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item.title}>
            <dt className="text-lg font-semibold">{item.title}</dt>
            {item.detail && <dd>{item.detail}</dd>}
          </div>
        ))}
      </dl>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills">
      <div className="gutter py-20 lg:py-28">
        <div className="mx-auto max-w-[1296px]">
          <h2 className={heading}>What I work with</h2>
          <div className="mt-12 grid gap-12 md:grid-cols-3 md:gap-10">
            {skills.map((group) => (
              <div key={group.title}>
                <h3 className="text-2xl font-bold">{group.title}</h3>
                <ul className="mt-4 text-lg">
                  {group.items.map((item) => (
                    <li key={item} className="border-t border-white/25 py-2.5">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="gutter bg-panel py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1296px] gap-14 lg:grid-cols-2">
          <div className="grid content-start gap-12">
            <Credentials title="Education" items={education} />
            <Credentials
              title="Languages"
              items={languages}
            />
          </div>
          <Credentials title="Certificates" items={certificates} />
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer id="contact" className="gutter py-20 lg:py-28">
      <div className="mx-auto max-w-[1296px]">
        <h2 className={heading}>Have an app in mind?</h2>
        <a
          href={`mailto:${links.email}`}
          className="mt-8 inline-block text-[clamp(1.3rem,4.6vw,3.75rem)] font-bold leading-tight tracking-tight underline decoration-2 underline-offset-8 hover:decoration-4"
        >
          {links.email}
        </a>
        <ul className="-mx-3 mt-10 flex flex-wrap text-lg font-semibold">
          {social.map(([label, href]) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center px-3 underline-offset-4 hover:underline"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-12">Nay Ye Lin, Bangkok, Thailand</p>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Apps />
        <Experience />
        <Skills />
      </main>
      <Contact />
    </>
  );
}
