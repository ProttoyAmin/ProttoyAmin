import { SiteShell } from "@/client/site/site-shell";

function SkeletonBlock({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`site-skeleton-block ${className}`} />;
}

/** Shimmering page shell for streamed route transitions and slow content. */
export default function SiteLoading() {
  return (
    <SiteShell glassIntensity="balanced">
      <main
        className="site-loading-content min-h-dvh px-5 pb-20 pt-28 sm:px-8 sm:pt-36"
        aria-busy="true"
        aria-label="Loading portfolio content"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.08fr_.92fr]">
          <div className="space-y-6">
            <SkeletonBlock className="h-9 w-36 rounded-full" />
            <div className="space-y-3">
              <SkeletonBlock className="h-12 w-[92%] rounded-xl sm:h-16" />
              <SkeletonBlock className="h-12 w-[72%] rounded-xl sm:h-16" />
            </div>
            <div className="space-y-2">
              <SkeletonBlock className="h-4 w-full rounded-full" />
              <SkeletonBlock className="h-4 w-[82%] rounded-full" />
              <SkeletonBlock className="h-4 w-[64%] rounded-full" />
            </div>
            <div className="flex gap-3 pt-2">
              <SkeletonBlock className="h-12 w-36 rounded-full" />
              <SkeletonBlock className="h-12 w-32 rounded-full" />
            </div>
          </div>
          <SkeletonBlock className="aspect-[.88] w-full rounded-[2rem]" />
        </div>
        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-3 sm:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <SkeletonBlock key={index} className="h-24 rounded-2xl" />
          ))}
        </div>
        <div className="mx-auto mt-20 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <SkeletonBlock key={index} className="h-64 rounded-3xl" />
          ))}
        </div>
      </main>
    </SiteShell>
  );
}
