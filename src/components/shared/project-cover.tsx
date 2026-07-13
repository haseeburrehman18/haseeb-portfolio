import type { ReactElement, ReactNode } from "react";
import { BarChart3, Lock, ShieldCheck } from "lucide-react";
import type { ProjectItem } from "@/types";
import { cn } from "@/lib/utils";

/** Small window chrome shared by every cover. */
function WindowChrome({ title, right }: { title: string; right?: ReactNode }) {
  return (
    <div className="flex items-center gap-2 border-b border-white/10 px-3.5 py-2.5">
      <span className="flex gap-1.5">
        <span className="size-2 rounded-full bg-red-400/80" />
        <span className="size-2 rounded-full bg-amber-400/80" />
        <span className="size-2 rounded-full bg-emerald-400/80" />
      </span>
      <span className="ml-1 font-mono text-[11px] text-white/70">{title}</span>
      <span className="ml-auto">{right}</span>
    </div>
  );
}

function SaasCover() {
  const modules = ["Clients", "Projects", "Tasks", "Teams", "Analytics"];
  const bars = [40, 62, 48, 78, 92];
  return (
    <div className="flex size-full flex-col bg-[radial-gradient(120%_120%_at_0%_0%,rgb(108_99_255/0.45),transparent_55%),radial-gradient(120%_120%_at_100%_100%,rgb(168_85_247/0.4),transparent_55%)]">
      <WindowChrome
        title="workhubs.app"
        right={
          <span className="flex gap-1">
            {["A", "M", "V"].map((r) => (
              <span
                key={r}
                className="grid size-4 place-items-center rounded-full bg-white/15 font-mono text-[9px] text-white"
              >
                {r}
              </span>
            ))}
          </span>
        }
      />
      <div className="grid flex-1 grid-cols-[34%_1fr] gap-3 p-3.5">
        {/* sidebar / modules */}
        <ul className="flex flex-col justify-center gap-1.5">
          {modules.map((m, i) => (
            <li
              key={m}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[10px]",
                i === 4 ? "bg-white/20 text-white" : "text-white/65",
              )}
            >
              <span className="size-1 rounded-full bg-white/60" />
              {m}
            </li>
          ))}
        </ul>
        {/* analytics panel */}
        <div className="flex flex-col rounded-lg bg-white/10 p-3 backdrop-blur-sm">
          <div className="flex items-center gap-1.5 text-white/80">
            <BarChart3 className="size-3.5" />
            <span className="font-mono text-[10px]">real-time analytics</span>
          </div>
          <div className="mt-auto flex h-16 items-end gap-1.5">
            {bars.map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}%` }}
                className="flex-1 rounded-sm bg-gradient-to-t from-white/40 to-white"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SecurityCover() {
  return (
    <div className="flex size-full flex-col bg-[radial-gradient(120%_120%_at_100%_0%,rgb(139_92_246/0.5),transparent_55%),radial-gradient(100%_120%_at_0%_100%,rgb(108_99_255/0.35),transparent_60%)]">
      <WindowChrome
        title="vault"
        right={
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-1.5 py-0.5 font-mono text-[9px] text-emerald-300">
            <ShieldCheck className="size-2.5" />
            encrypted
          </span>
        }
      />
      <div className="flex flex-1 items-center gap-4 p-4">
        <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white/10 text-white backdrop-blur-sm">
          <Lock className="size-6" strokeWidth={1.75} />
        </div>
        <div className="flex-1 space-y-2">
          {[
            { label: "ssn", w: "70%" },
            { label: "keys", w: "88%" },
            { label: "notes", w: "55%" },
          ].map((row) => (
            <div key={row.label} className="flex items-center gap-2">
              <span className="w-10 font-mono text-[9px] text-white/55">{row.label}</span>
              <span
                style={{ width: row.w }}
                className="flex h-3 items-center gap-1 overflow-hidden rounded-full bg-white/12 px-1.5 font-mono text-[8px] tracking-widest text-white/70"
              >
                ••••••••••
              </span>
            </div>
          ))}
          <div className="pt-1 font-mono text-[9px] text-white/60">
            shared&nbsp;→&nbsp;<span className="text-white">scoped access</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SystemsCover() {
  const lines = [
    { p: "$", t: "./bank", c: "text-white" },
    { p: ">", t: "open account #10293", c: "text-white/70" },
    { p: ">", t: "deposit   $5,000.00", c: "text-emerald-300/90" },
    { p: ">", t: "withdraw  $1,250.00", c: "text-white/70" },
    { p: "=", t: "balance   $3,750.00", c: "text-primary-foreground" },
  ];
  return (
    <div className="flex size-full flex-col bg-[#0b0b14]">
      <WindowChrome title="bank — c++" />
      <div className="flex-1 space-y-1 p-3.5 font-mono text-[11px] leading-relaxed">
        {lines.map((l, i) => (
          <div key={i} className="flex gap-2">
            <span className="text-primary">{l.p}</span>
            <span className={l.c}>{l.t}</span>
          </div>
        ))}
        <div className="flex gap-2">
          <span className="text-primary">$</span>
          <span className="inline-block h-3.5 w-2 animate-pulse bg-white/80" />
        </div>
      </div>
    </div>
  );
}

const covers: Record<ProjectItem["coverVariant"], () => ReactElement> = {
  saas: SaasCover,
  security: SecurityCover,
  systems: SystemsCover,
};

export function ProjectCover({
  variant,
  className,
}: {
  variant: ProjectItem["coverVariant"];
  className?: string;
}) {
  const Cover = covers[variant];
  return (
    <div
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10",
        className,
      )}
    >
      <Cover />
    </div>
  );
}
