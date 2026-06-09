export function Skeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div className="skeleton-container">
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="skeleton-row">
          <div className="skeleton-line" style={{ width: '30%' }} />
          <div className="skeleton-line" style={{ width: '25%' }} />
          <div className="skeleton-line" style={{ width: '35%' }} />
          <div className="skeleton-line" style={{ width: '15%' }} />
        </div>
      ))}
    </div>
  )
}
