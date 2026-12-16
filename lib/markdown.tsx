import Link from "next/link";
import type { ReactNode } from "react";

// Renders the markdown subset used by content/blog/*.ts to React elements:
// ## and ### headings, paragraphs, "- " and "1. " lists, **bold**, [text](url).
// No HTML is ever injected; anything else renders as plain text.

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

const INLINE = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

export function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = `${m.index}`;
    if (m[1] !== undefined) {
      out.push(<strong key={key}>{inline(m[1])}</strong>);
    } else {
      const [label, href] = [m[2], m[3]];
      if (href.startsWith("/")) {
        out.push(<Link key={key} href={href}>{label}</Link>);
      } else if (/^https?:\/\//.test(href)) {
        out.push(
          <a key={key} href={href} target="_blank" rel="noopener noreferrer">
            {label}
          </a>,
        );
      } else {
        out.push(label);
      }
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

type Block =
  | { type: "h2" | "h3" | "p"; text: string }
  | { type: "ul" | "ol"; items: string[] };

export function parse(source: string): Block[] {
  const blocks: Block[] = [];
  for (const chunk of source.trim().split(/\n\s*\n/)) {
    const lines = chunk.split("\n").map((l) => l.trim()).filter(Boolean);
    if (!lines.length) continue;
    const first = lines[0];
    if (first.startsWith("### ")) blocks.push({ type: "h3", text: first.slice(4) });
    else if (first.startsWith("## ")) blocks.push({ type: "h2", text: first.slice(3) });
    else if (lines.every((l) => l.startsWith("- ")))
      blocks.push({ type: "ul", items: lines.map((l) => l.slice(2)) });
    else if (lines.every((l) => /^\d+\.\s/.test(l)))
      blocks.push({ type: "ol", items: lines.map((l) => l.replace(/^\d+\.\s/, "")) });
    else blocks.push({ type: "p", text: lines.join(" ") });
  }
  return blocks;
}

export function headings(source: string) {
  return parse(source)
    .filter((b): b is { type: "h2"; text: string } => b.type === "h2")
    .map((b) => ({ id: slugify(b.text), text: b.text }));
}

export function Markdown({ source }: { source: string }) {
  return (
    <>
      {parse(source).map((b, i) => {
        switch (b.type) {
          case "h2":
            return <h2 key={i} id={slugify(b.text)}>{inline(b.text)}</h2>;
          case "h3":
            return <h3 key={i}>{inline(b.text)}</h3>;
          case "ul":
            return <ul key={i}>{b.items.map((t, j) => <li key={j}>{inline(t)}</li>)}</ul>;
          case "ol":
            return <ol key={i}>{b.items.map((t, j) => <li key={j}>{inline(t)}</li>)}</ol>;
          default:
            return <p key={i}>{inline(b.text)}</p>;
        }
      })}
    </>
  );
}
