import Image from "next/image";
import type { CSSProperties } from "react";
import type { App } from "@/data/portfolio";

function StoreLink({ href, store, app }: { href: string; store: string; app: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${app} on ${store}`}
      className="inline-flex min-h-11 items-center rounded-full bg-blue px-5 font-semibold text-white transition-colors hover:bg-deep"
    >
      {store}
    </a>
  );
}

export function AppPanel({ app, column }: { app: App; column: number }) {
  return (
    <article
      id={app.id}
      style={{ "--column": column } as CSSProperties}
      className="card flex scroll-mt-6 flex-col rounded-3xl bg-panel p-6 sm:p-8"
    >
      <div className="flex items-center gap-4">
        <Image
          src={`/apps/${app.icon}`}
          alt=""
          width={64}
          height={64}
          className="icon size-16 shrink-0 rounded-2xl bg-white object-cover"
        />
        <div>
          <h3 className="text-2xl leading-tight font-bold">{app.name}</h3>
          {app.downloads && <p className="mt-1 text-muted">{app.downloads} downloads</p>}
        </div>
      </div>
      <p className="mt-5 max-w-[58ch] leading-relaxed">{app.text}</p>
      {(app.play || app.appStore) && (
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          {app.play && <StoreLink href={app.play} store="Google Play" app={app.name} />}
          {app.appStore && <StoreLink href={app.appStore} store="App Store" app={app.name} />}
        </div>
      )}
    </article>
  );
}
