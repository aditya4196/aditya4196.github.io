"use client";

import { useEffect, useState } from "react";

// Buffered k-way merge pagination with lazy refill — as described in
// "The Scroll That Lies". Each region is an independent cursor-paginated API
// returning statements newest-first; numbers are recency scores (higher = newer).

const ARTICLE_URL =
  "https://medium.com/@adityajadhavncsu/the-scroll-that-lies-how-to-build-a-globally-sorted-infinite-scroll-across-multiple-apis-fb3bd7e858d9";

const PAGE_SIZE = 5;
const SOURCES = [
  { name: "Region 1", color: "var(--accent)", data: [30, 27, 24, 20, 17, 14, 11, 9, 6, 3] },
  { name: "Region 2", color: "var(--accent-2)", data: [28, 25, 23, 19, 16, 13, 10, 9, 5, 2] },
  { name: "Region 3", color: "#fbbf24", data: [26, 21, 18, 15, 12] },
];
const TOTAL = SOURCES.reduce((a, s) => a + s.data.length, 0);

type Item = { v: number; src: number; consumed: boolean };
type Phase = "idle" | "fetch" | "merge" | "page" | "refill" | "done";
type Frame = {
  phase: Phase;
  title: string;
  buffers: Item[][];
  consumed: number[];
  tokenNull: boolean[];
  dropped: boolean[];
  pages: Item[][];
  peek: (number | null)[]; // index of each buffer's top (unconsumed) item
  chosen: { src: number; idx: number } | null;
  log: string[];
  calls: number;
  fetched: number;
};

// Simulated API: returns up to `n` items after `cursor` and the next token (null when exhausted).
function api(src: number, cursor: number, n: number) {
  const items = SOURCES[src].data.slice(cursor, cursor + n);
  const next = cursor + items.length;
  return { items, next, nextPageToken: next < SOURCES[src].data.length ? `t${next}` : null };
}

// Runs the whole algorithm once and records a frame for every meaningful step.
function simulate(): Frame[] {
  const k = SOURCES.length;
  const frames: Frame[] = [];
  let buffers: Item[][] = SOURCES.map(() => []);
  const cursors = SOURCES.map(() => 0);
  const consumed = SOURCES.map(() => 0);
  const tokenNull = SOURCES.map(() => false);
  const dropped = SOURCES.map(() => false);
  const pages: Item[][] = [];
  const log: string[] = [];
  let calls = 0;
  let fetched = 0;

  const tops = () =>
    buffers.map((b) => {
      const i = b.findIndex((x) => !x.consumed);
      return i < 0 ? null : i;
    });
  const snap = (phase: Phase, title: string, chosen: Frame["chosen"] = null) =>
    frames.push({
      phase,
      title,
      chosen,
      buffers: buffers.map((b) => b.map((x) => ({ ...x }))),
      consumed: [...consumed],
      tokenNull: [...tokenNull],
      dropped: [...dropped],
      pages: pages.map((p) => [...p]),
      peek: tops(),
      log: log.slice(-6),
      calls,
      fetched,
    });

  const fetchInto = (s: number, n: number, label: string) => {
    const r = api(s, cursors[s], n);
    calls++;
    fetched += r.items.length;
    cursors[s] = r.next;
    buffers[s].push(...r.items.map((v) => ({ v, src: s, consumed: false })));
    tokenNull[s] = r.nextPageToken === null;
    const short = r.items.length < n ? ` (asked ${n}, got ${r.items.length})` : "";
    log.push(`${label} ${SOURCES[s].name}: ${r.items.length} item${r.items.length === 1 ? "" : "s"}${short} · nextPageToken: ${r.nextPageToken ?? "null"}`);
  };

  snap("idle", "Three regions, each behind its own cursor API returning statements newest-first. Nothing fetched yet.");

  // Step 1 — initial fetch, all sources in parallel.
  for (let s = 0; s < k; s++) fetchInto(s, PAGE_SIZE, "GET");
  snap("fetch", `Initial fetch: every region is called in parallel with page_size = ${PAGE_SIZE}. Results land in per-region buffers; nothing rendered yet.`);

  for (let page = 1; ; page++) {
    const out: Item[] = [];
    // Step 2 — merge loop: peek every top, emit the global max (ties → lower source index).
    while (out.length < PAGE_SIZE) {
      const t = tops();
      let best = -1;
      for (let s = 0; s < k; s++) {
        if (t[s] === null) continue;
        if (best < 0 || buffers[s][t[s]!].v > buffers[best][t[best]!].v) best = s;
      }
      if (best < 0) break;
      const item = buffers[best][t[best]!];
      const tie = t.some((ix, s) => s !== best && ix !== null && buffers[s][ix].v === item.v);
      snap(
        "merge",
        `Page ${page}, round ${out.length + 1}: peek the top of every buffer and emit the max → ${item.v} from ${SOURCES[best].name}${tie ? " (tie — source index breaks it deterministically)" : ""}.`,
        { src: best, idx: t[best]! },
      );
      item.consumed = true;
      consumed[best]++;
      out.push(item);
      if (tie) log.push(`tie at ${item.v} → tiebreak by source index`);
    }
    if (!out.length) break;
    pages.push(out);
    log.push(`render page ${page} → [${out.map((x) => x.v).join(", ")}]`);
    snap("page", `Page ${page} rendered: [${out.map((x) => x.v).join(", ")}]. consumedCount per region = ${consumed.join(" / ")}.`);

    // Step 4 — lazy refill: each live source fetches exactly consumedCount items, in parallel.
    const want = consumed.map((c, s) => (c > 0 && !tokenNull[s] ? c : 0));
    buffers = buffers.map((b) => b.filter((x) => !x.consumed));
    for (let s = 0; s < k; s++) {
      if (want[s]) fetchInto(s, want[s], "REFILL");
      if (tokenNull[s] && buffers[s].length === 0 && !dropped[s]) {
        dropped[s] = true;
        log.push(`${SOURCES[s].name} exhausted → dropped from merge rounds`);
      }
      consumed[s] = 0;
    }
    const more = tokenNull.some((n) => !n) || buffers.some((b) => b.length > 0);
    snap(
      more ? "refill" : "done",
      more
        ? `Lazy refill: each region fetches only what it gave up — ${want.map((w, s) => `${SOURCES[s].name} ${w}`).join(", ")}. Buffers back to depth, counts reset.`
        : "Every nextPageToken is null and every buffer is empty → hasNextPage = false.",
    );
    if (!more) break;
  }
  return frames;
}

// Deterministic, so it is computed once at module load.
const frames = simulate();

export function PaginationDemo() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const f = frames[i];
  const last = i === frames.length - 1;

  useEffect(() => {
    if (!playing || last) return;
    const t = setTimeout(() => setI((x) => x + 1), f.phase === "merge" ? 650 : 1500);
    return () => clearTimeout(t);
  }, [playing, last, f.phase, i]);


  return (
    <div className="rounded-2xl border border-line bg-bg/60 p-5">
      <div className="mb-4">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">Interactive demo</div>
        <h5 className="text-base font-semibold tracking-tight">Buffered k-way merge pagination</h5>
        <p className="text-xs text-muted">How the statements list loads newest-first across three regions. Press Play or step through it.</p>
        <a
          href={ARTICLE_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-2 inline-block text-sm text-accent-2 underline-offset-4 hover:underline"
        >
          My article: The Scroll That Lies ↗
        </a>
      </div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button
          onClick={() => setPlaying((p) => !p)}
          disabled={last}
          className="rounded-lg bg-accent px-3 py-1.5 text-sm font-medium text-bg disabled:opacity-40"
        >
          {playing && !last ? "Pause" : i === 0 ? "Play" : "Resume"}
        </button>
        <button
          onClick={() => setI((x) => Math.min(x + 1, frames.length - 1))}
          disabled={last || playing}
          className="rounded-lg border border-line px-3 py-1.5 text-sm disabled:opacity-40"
        >
          Step
        </button>
        <button
          onClick={() => {
            setPlaying(false);
            setI(0);
          }}
          className="rounded-lg border border-line px-3 py-1.5 text-sm text-muted hover:text-fg"
        >
          Reset
        </button>
        <div className="ml-auto font-mono text-[11px] text-muted">
          {f.calls} API calls · {f.fetched}/{TOTAL} records fetched
        </div>
      </div>

      <p className="mb-4 min-h-10 text-sm text-fg/85">{f.title}</p>

      {/* Per-region buffers */}
      <div className="grid gap-3 sm:grid-cols-3">
        {SOURCES.map((s, si) => (
          <div key={s.name} className={`rounded-xl border border-line bg-panel p-3 transition-opacity ${f.dropped[si] ? "opacity-40" : ""}`}>
            <div className="mb-2 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs">
                <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                {s.name}
              </span>
              <span className="font-mono text-[10px] text-muted">consumed {f.consumed[si]}</span>
            </div>
            <div className="flex min-h-7 flex-wrap gap-1">
              {f.buffers[si].map((it, idx) => {
                const isChosen = f.chosen?.src === si && f.chosen.idx === idx;
                const isTop = f.phase === "merge" && f.peek[si] === idx;
                return (
                  <span
                    key={`${it.v}-${idx}`}
                    className={`rounded-md border px-1.5 py-0.5 font-mono text-[11px] transition-all ${
                      it.consumed
                        ? "border-line text-muted/50 line-through"
                        : isChosen
                          ? "scale-110 border-accent bg-accent text-bg"
                          : isTop
                            ? "border-fg/60 text-fg"
                            : "border-line"
                    }`}
                    style={!it.consumed && !isChosen && !isTop ? { color: s.color } : undefined}
                  >
                    {it.v}
                  </span>
                );
              })}
              {f.buffers[si].length === 0 && <span className="text-[11px] text-muted/60">empty</span>}
            </div>
            <div className="mt-2 font-mono text-[10px] text-muted">
              {f.phase === "idle" ? "not fetched" : f.dropped[si] ? "dropped" : f.tokenNull[si] ? "nextPageToken: null" : "more pages available"}
            </div>
          </div>
        ))}
      </div>

      {/* Rendered list */}
      <div className="mt-4">
        <div className="rounded-xl border border-line bg-panel p-3">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted">Rendered statements list</div>
          {f.pages.length === 0 ? (
            <div className="text-[11px] text-muted/60">nothing rendered yet</div>
          ) : (
            <div className="space-y-1.5">
              {f.pages.map((p, pi) => (
                <div key={pi} className="flex items-center gap-2">
                  <span className="w-12 shrink-0 font-mono text-[10px] text-muted">page {pi + 1}</span>
                  <div className="flex flex-wrap gap-1">
                    {p.map((it) => (
                      <span key={`${it.src}-${it.v}`} className="rounded border border-line px-1 font-mono text-[11px]" style={{ color: SOURCES[it.src].color }}>
                        {it.v}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <p className="mt-3 text-[11px] text-muted">Numbers are recency scores — higher is newer. Colors show which region each statement came from.</p>
    </div>
  );
}
