export default function StoryProgress({ current, total }) {
  return (
    <div className="progress" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={current} aria-label={`Chapter ${current} of ${total}`}>
      <div className="progress-label">Chapter {current} of {total}</div>
      <div className="progress-dots" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={`dot ${i + 1 < current ? 'is-done' : ''} ${i + 1 === current ? 'is-now' : ''}`} />
        ))}
      </div>
    </div>
  );
}
