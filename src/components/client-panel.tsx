import type { ClientApp } from "@/data/portfolio";

export function ClientPanel({ app }: { app: ClientApp }) {
  return (
    <article className="card flex flex-col items-start rounded-3xl bg-panel p-6 sm:p-9">
      <h3 className="text-3xl leading-tight font-bold">{app.name}</h3>
      <p className="mt-4 mb-6 max-w-[58ch] text-lg leading-relaxed">{app.text}</p>
      <a
        href={app.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex min-h-11 items-center rounded-full bg-blue px-5 font-semibold text-white transition-colors hover:bg-deep"
      >
        About {app.name}
      </a>
    </article>
  );
}
