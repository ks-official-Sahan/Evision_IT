"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/ui/container";
import { trackEvent } from "@/lib/analytics";
import type { GitHubData as GH } from "@/lib/github";

// Fixed locale and zone so every visitor sees the same date.
const day = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

const EVENT_LABEL: Record<string, string> = {
  PushEvent: "Pushed to",
  CreateEvent: "Created",
  PullRequestEvent: "Pull request in",
  IssuesEvent: "Issue in",
  WatchEvent: "Starred",
  ForkEvent: "Forked",
  ReleaseEvent: "Released",
};

const LINK =
  "inline-flex min-h-11 items-center rounded-sm font-medium text-foreground underline-offset-4 hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50";

export default function DeveloperClient({ initial }: { initial: GH }) {
  const [gh, setGh] = useState(initial);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    trackEvent("developer_page_view");
  }, []);

  // Refresh every minute while the tab is visible; keep the last good data on failure.
  useEffect(() => {
    const load = () => {
      if (document.hidden) return;
      fetch("/api/dev/github")
        .then((r) => {
          if (!r.ok) throw new Error(`/api/dev/github ${r.status}`);
          return r.json() as Promise<GH>;
        })
        .then((d) => {
          if (d.error) return setFailed(true);
          setGh(d);
          setFailed(false);
        })
        .catch(() => setFailed(true));
    };
    const id = setInterval(load, 60_000);
    return () => clearInterval(id);
  }, []);

  const error = failed || (gh.error && !gh.repos);
  const user = gh.user;
  const work = (gh.pinned?.length ? gh.pinned : gh.repos ?? []).slice(0, 6);
  const events = (gh.events ?? []).filter((e) => e.repo?.name).slice(0, 8);

  return (
    <>
      <section aria-labelledby="dev-work" className="bg-muted/30 py-16 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="dev-work" className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Selected work
            </h2>
            <p className="mt-4 text-muted-foreground">
              {user
                ? `${user.public_repos} public repositories on GitHub, ${user.followers} followers.`
                : "Public repositories on GitHub."}
            </p>
          </div>
          <ol className="divide-y divide-border lg:col-span-7 lg:col-start-6">
            {work.map((r) => (
              <li key={r.id} className="py-5 first:pt-0">
                <h3 className="text-lg">
                  <a className={LINK} href={r.html_url} target="_blank" rel="noopener noreferrer">
                    {r.name}
                  </a>
                </h3>
                {r.description ? <p className="mt-1 text-muted-foreground">{r.description}</p> : null}
                <p className="mt-1 text-sm text-muted-foreground">
                  {[r.language, `updated ${day(r.updated_at)}`].filter(Boolean).join(" · ")}
                </p>
              </li>
            ))}
            {!work.length ? (
              <li className="py-5 text-muted-foreground">
                {error ? "GitHub did not answer. Try again shortly." : "No public repositories yet."}
              </li>
            ) : null}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="dev-activity" className="py-16 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="dev-activity" className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Recent activity
            </h2>
            <p className="mt-4 text-muted-foreground">Public GitHub events, refreshed every minute.</p>
          </div>
          <ol className="divide-y divide-border lg:col-span-7 lg:col-start-6">
            {events.map((e) => (
              <li key={e.id} className="flex flex-wrap items-center gap-x-3 py-2">
                <span className="text-muted-foreground">
                  {EVENT_LABEL[e.type] ?? e.type.replace("Event", "")}
                </span>
                <a
                  className={LINK}
                  href={`https://github.com/${e.repo.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {e.repo.name}
                </a>
                <time className="ml-auto text-sm text-muted-foreground" dateTime={e.created_at}>
                  {day(e.created_at)}
                </time>
              </li>
            ))}
            {!events.length ? (
              <li className="py-4 text-muted-foreground">No activity to show.</li>
            ) : null}
          </ol>
        </Container>
      </section>
    </>
  );
}
