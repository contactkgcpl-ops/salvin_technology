import { ViewTransition } from "react";

export default function Loading() {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div className="min-h-[70vh] bg-white bg-tech-grid-light px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-10 animate-pulse">
          {/* Top hero skeleton */}
          <div className="space-y-4">
            <div className="h-6 w-52 rounded-full bg-[#EAF4FF] border border-[#59A5D8]/40" />
            <div className="h-12 w-3/4 max-w-2xl rounded-xl bg-[#EAF4FF]" />
            <div className="h-5 w-2/3 max-w-xl rounded-lg bg-[#F7F9FB]" />
          </div>

          {/* Cards grid skeleton */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-[#386FA4]/15 bg-[#F7F9FB] p-6 space-y-4"
              >
                <div className="h-4 w-24 rounded bg-[#EAF4FF]" />
                <div className="h-6 w-3/4 rounded bg-[#EAF4FF]" />
                <div className="space-y-2">
                  <div className="h-3.5 w-full rounded bg-white" />
                  <div className="h-3.5 w-5/6 rounded bg-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ViewTransition>
  );
}
