const HEARTS = [
  { left: '8%', size: 16, delay: 0, dur: 7 },
  { left: '22%', size: 12, delay: 2.2, dur: 8 },
  { left: '38%', size: 18, delay: 4.1, dur: 9 },
  { left: '57%', size: 13, delay: 1.1, dur: 7.5 },
  { left: '72%', size: 17, delay: 3.3, dur: 8.5 },
  { left: '88%', size: 12, delay: 5.2, dur: 7 },
];

// Pure CSS hearts (see animation.css) — hidden automatically under prefers-reduced-motion.
export default function FloatingHearts({ count = 6 }) {
  return (
    <div className="floating-hearts" aria-hidden="true">
      {HEARTS.slice(0, count).map((h, i) => (
        <span
          key={i}
          className="float-heart"
          style={{ left: h.left, fontSize: h.size, animationDelay: `${h.delay}s`, animationDuration: `${h.dur}s` }}
        >
          {i % 2 ? '♡' : '♥'}
        </span>
      ))}
    </div>
  );
}
