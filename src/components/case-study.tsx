import Image from "next/image";
import type { CaseStudy as CaseStudyData } from "@/data/portfolio";

export function CaseStudy({ study }: { study: CaseStudyData }) {
  const titleId = `${study.id}-title`;
  return (
    <article
      id={study.id}
      aria-labelledby={titleId}
      className="card grid scroll-mt-6 gap-10 rounded-3xl bg-panel p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16 lg:p-14"
    >
      <div className="flex flex-col">
        <p className="font-semibold text-muted">Case study</p>
        {study.logo.wide ? (
          <>
            <div className="icon mt-5 self-start rounded-2xl bg-white px-5 py-3.5">
              <Image src={study.logo.src} alt="" width={200} height={50} className="h-11 w-auto" />
            </div>
            <h3 id={titleId} className="mt-6 text-4xl leading-none font-bold tracking-tight sm:text-5xl">
              {study.name}
            </h3>
          </>
        ) : (
          <div className="mt-5 flex items-center gap-5">
            <Image
              src={study.logo.src}
              alt=""
              width={88}
              height={88}
              className="icon size-20 shrink-0 rounded-3xl bg-white object-cover sm:size-22"
            />
            <h3 id={titleId} className="text-4xl leading-none font-bold tracking-tight sm:text-5xl">
              {study.name}
            </h3>
          </div>
        )}
        <p className="mt-7 max-w-[46ch] text-xl leading-snug">{study.summary}</p>

        <dl className="mt-9 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {study.facts.map((fact) => (
            <div key={fact.label} className="border-t border-white/20 py-3.5">
              <dt className="text-sm font-semibold text-muted">{fact.label}</dt>
              <dd className="mt-1 text-lg leading-snug">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto flex flex-wrap gap-3 pt-8">
          {study.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.ariaLabel}
              className="inline-flex min-h-11 items-center rounded-full bg-blue px-5 font-semibold text-white transition-colors hover:bg-deep"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <ol className="grid content-start gap-4">
        {study.sections.map((section, i) => (
          <li key={section.title} className="rounded-2xl bg-black/45 p-6 sm:p-7">
            <p className="font-semibold text-[#54c5f8] tabular-nums" aria-hidden="true">
              0{i + 1}
            </p>
            <h4 className="mt-2 text-2xl leading-tight font-bold">{section.title}</h4>
            <p className="mt-3 max-w-[60ch] text-lg leading-relaxed text-white/90">{section.text}</p>
          </li>
        ))}
      </ol>
    </article>
  );
}
