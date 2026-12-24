/** Minimal route-level suspense fallback — avoids layout shift on navigation */
export function RouteFallback() {
  return (
    <div
      className="min-h-[50vh] flex items-center justify-center bg-background"
      role="status"
      aria-label="Loading page"
    >
      <img src="/brand/symbol-color.svg" alt="TechVistar" width="48" height="48" className="motion-safe:animate-pulse" />
    </div>
  );
}
