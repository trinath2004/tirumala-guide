/** Shimmering placeholders shown while a page's code loads, so the screen never jumps or goes blank. */
export function PageSkeleton() {
  return (
    <div className="page" aria-busy="true" aria-label="Loading page" role="status">
      <div className="tg-skel tg-skel-kicker" />
      <div className="tg-skel tg-skel-title" />
      <div className="tg-skel tg-skel-line" />
      <div className="tg-skel tg-skel-line short" />
      <div className="tg-skel-grid">
        {Array.from({ length: 6 }, (_, i) => <div key={i} className="tg-skel tg-skel-card" />)}
      </div>
    </div>
  );
}

export function MapSkeleton({ height = 420 }) {
  return <div className="tg-skel" style={{ height }} role="status" aria-label="Loading map" />;
}
