"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/constants/site";
import { revealViewport, scaleIn } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/components/ui/GlassCard";
import { GithubIcon } from "@/components/ui/icons/BrandIcons";

const DAYS = 7;
const SKELETON_WEEKS = 52;

/** Derive the GitHub username from the configured profile URL. */
const username =
  siteConfig.socials.github.split("/").filter(Boolean).pop() ?? "";

/** Monotonic blue intensity ramp (token values are theme-consistent, so the
 *  ramp stays low→high in both light and dark). Level 0 is a subtle,
 *  surface-distinct empty cell. */
const LEVEL_CLASS = [
  "bg-foreground/[0.07]",
  "bg-accent/30",
  "bg-accent/55",
  "bg-accent/80",
  "bg-accent",
];

interface Day {
  date: string;
  count: number;
  level: number;
}

type Status = "loading" | "ready" | "error";

const SWATCH = "h-2.5 w-2.5 rounded-[2px]";

function Swatch({ level }: { level: number | null }) {
  if (level === null) return <span className="h-2.5 w-2.5" aria-hidden />;
  return <span className={cn(SWATCH, LEVEL_CLASS[level] ?? LEVEL_CLASS[0])} />;
}

export function GithubHeatmap() {
  const [status, setStatus] = useState<Status>(username ? "loading" : "error");
  const [days, setDays] = useState<Day[]>([]);
  const [total, setTotal] = useState<number>(0);

  useEffect(() => {
    if (!username) return;
    const controller = new AbortController();

    (async () => {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
          { signal: controller.signal },
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = (await res.json()) as {
          total?: Record<string, number>;
          contributions?: Day[];
        };
        const contributions = json.contributions ?? [];
        if (contributions.length === 0) throw new Error("No data");
        setDays(contributions);
        setTotal(json.total?.lastYear ?? 0);
        setStatus("ready");
      } catch {
        if (!controller.signal.aborted) setStatus("error");
      }
    })();

    return () => controller.abort();
  }, []);

  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
    >
      <GlassCard className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <GithubIcon className="h-5 w-5 text-foreground" />
            <h3 className="text-sm font-semibold">
              {status === "ready" && total > 0
                ? `${total.toLocaleString()} contributions in the last year`
                : "GitHub contributions"}
            </h3>
          </div>
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-muted transition-colors hover:text-accent-cyan"
          >
            View GitHub profile →
          </a>
        </div>

        {status === "error" ? (
          <p className="mt-5 rounded-xl border border-dashed border-border bg-surface-2/50 px-4 py-6 text-center text-sm text-muted">
            Couldn&apos;t load live activity right now —{" "}
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent-cyan hover:underline"
            >
              see my contributions on GitHub
            </a>
            .
          </p>
        ) : (
          <Grid status={status} days={days} total={total} />
        )}

        {status !== "error" && (
          <div className="mt-4 flex items-center justify-end gap-2 text-xs text-muted">
            <span>Less</span>
            {LEVEL_CLASS.map((_, i) => (
              <Swatch key={i} level={i} />
            ))}
            <span>More</span>
          </div>
        )}
      </GlassCard>
    </motion.div>
  );
}

function Grid({
  status,
  days,
  total,
}: {
  status: Status;
  days: Day[];
  total: number;
}) {
  // Loading: a pulsing empty grid keeps layout stable (no jump on load).
  if (status === "loading") {
    return (
      <div className="mt-5 overflow-x-auto pb-1">
        <div
          className="grid w-max animate-pulse grid-flow-col gap-1"
          style={{ gridTemplateRows: `repeat(${DAYS}, minmax(0, 1fr))` }}
          aria-hidden
        >
          {Array.from({ length: SKELETON_WEEKS * DAYS }, (_, i) => (
            <Swatch key={i} level={0} />
          ))}
        </div>
      </div>
    );
  }

  // Pad leading cells so the first day sits on its correct weekday row.
  const firstWeekday = new Date(`${days[0].date}T00:00:00`).getDay();
  const cells: (number | null)[] = [
    ...Array<null>(firstWeekday).fill(null),
    ...days.map((d) => d.level),
  ];

  return (
    <div className="mt-5 overflow-x-auto pb-1">
      <div
        className="grid w-max grid-flow-col gap-1"
        style={{ gridTemplateRows: `repeat(${DAYS}, minmax(0, 1fr))` }}
        role="img"
        aria-label={`${total.toLocaleString()} GitHub contributions in the last year`}
      >
        {cells.map((level, i) => (
          <Swatch key={i} level={level} />
        ))}
      </div>
    </div>
  );
}
