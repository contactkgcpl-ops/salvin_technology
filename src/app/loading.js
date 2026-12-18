import { ViewTransition } from "react";

export default function Loading() {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div className="min-h-[70vh] bg-[#060A13] bg-tech-grid px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-10 animate-pulse">
          {/* Top hero skeleton */}
          <div className="space-y-4">
            <div className="h-6 w-52 rounded-full bg-cyan-500/15 border border-cyan-500/20" />
            <div className="h-12 w-3/4 max-w-2xl rounded-xl bg-slate-800/80" />
            <div className="h-5 w-2/3 max-w-xl rounded-lg bg-slate-800/60" />
          </div>

          {/* Cards grid skeleton */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-slate-800/80 bg-[#0B1221]/80 p-6 space-y-4"
              >
                <div className="h-4 w-24 rounded bg-cyan-500/20" />
                <div className="h-6 w-3/4 rounded bg-slate-800" />
                <div className="space-y-2">
                  <div className="h-3.5 w-full rounded bg-slate-800/70" />
                  <div className="h-3.5 w-5/6 rounded bg-slate-800/60" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ViewTransition>
  );
}
