import { motion } from 'framer-motion';

/*
 * One original kawaii puppy, drawn as SVG. Seven expressions share the same body:
 * happy · sad · shy · apologetic · hopeful · excited · hugging
 */

const PALETTES = {
  brown: { fur: '#A66F53', dark: '#8A5640', face: '#FFF3E4', paw: '#FFF8EF', line: '#E9C6A8' },
  latte: { fur: '#E2B895', dark: '#C98F6C', face: '#FFF8EF', paw: '#FFFFFF', line: '#E9C6A8' },
};
const INK = '#4A2C20';
const ROSE = '#E98C91';

const MOODS = {
  happy:      { eyes: 'open',  brows: null,       mouth: 'smile',   blush: 0.55, ears: 0 },
  sad:        { eyes: 'sad',   brows: 'sad',      mouth: 'frown',   blush: 0.3,  ears: -10, tear: true },
  shy:        { eyes: 'side',  brows: null,       mouth: 'tiny',    blush: 0.95, ears: 0 },
  apologetic: { eyes: 'sad',   brows: 'worry',    mouth: 'wobble',  blush: 0.45, ears: -6, sweat: true },
  hopeful:    { eyes: 'up',    brows: 'soft',     mouth: 'tiny',    blush: 0.6,  ears: 8 },
  excited:    { eyes: 'star',  brows: null,       mouth: 'open',    blush: 0.75, ears: 12 },
  hugging:    { eyes: 'closed', brows: null,      mouth: 'smile',   blush: 0.85, ears: 4, arms: true },
};

function Eye({ kind, x, y }) {
  switch (kind) {
    case 'closed':
      return <path d={`M${x - 9} ${y} Q${x} ${y + 9} ${x + 9} ${y}`} stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />;
    case 'star':
      return (
        <g>
          <circle cx={x} cy={y} r="11.5" fill={INK} />
          <path d={`M${x} ${y - 7} L${x + 2} ${y - 2} L${x + 7} ${y} L${x + 2} ${y + 2} L${x} ${y + 7} L${x - 2} ${y + 2} L${x - 7} ${y} L${x - 2} ${y - 2} Z`} fill="#fff" />
        </g>
      );
    case 'side':
      return (
        <g>
          <circle cx={x + 3} cy={y + 2} r="9.5" fill={INK} />
          <circle cx={x + 6} cy={y - 1} r="3.3" fill="#fff" />
        </g>
      );
    case 'up':
      return (
        <g>
          <circle cx={x} cy={y} r="11" fill={INK} />
          <circle cx={x + 3} cy={y - 4} r="4.2" fill="#fff" />
          <circle cx={x - 3.5} cy={y + 3.5} r="2" fill="#fff" />
          <circle cx={x - 4} cy={y - 5} r="1.2" fill="#fff" />
        </g>
      );
    case 'sad':
      return (
        <g>
          <circle cx={x} cy={y + 1} r="10.5" fill={INK} />
          <circle cx={x + 3} cy={y - 3} r="4.4" fill="#fff" />
          <circle cx={x - 3.5} cy={y + 4} r="2.4" fill="#fff" opacity=".85" />
        </g>
      );
    default:
      return (
        <g>
          <circle cx={x} cy={y} r="10" fill={INK} />
          <circle cx={x + 3} cy={y - 3} r="3.6" fill="#fff" />
          <circle cx={x - 3} cy={y + 3} r="1.8" fill="#fff" />
        </g>
      );
  }
}

function Brows({ kind }) {
  if (!kind) return null;
  const sloped = kind === 'worry' ? 12 : kind === 'sad' ? 8 : 4;
  const lift = kind === 'soft' ? -2 : 0;
  return (
    <g stroke={INK} strokeWidth="3.5" strokeLinecap="round" fill="none">
      <path d={`M64 ${70 + lift + sloped * 0.2} L86 ${68 + lift - sloped * 0.5}`} />
      <path d={`M114 ${68 + lift - sloped * 0.5} L136 ${70 + lift + sloped * 0.2}`} />
    </g>
  );
}

function Mouth({ kind }) {
  const common = { stroke: INK, strokeWidth: 3, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (kind) {
    case 'frown':
      return <path d="M89 123 Q100 113 111 123" {...common} />;
    case 'wobble':
      return <path d="M88 121 Q94 115 100 121 Q106 127 112 121" {...common} />;
    case 'tiny':
      return <path d="M92 117 Q100 123 108 117" {...common} />;
    case 'open':
      return (
        <g>
          <path d="M86 114 Q100 142 114 114 Z" fill="#7A3F3A" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="100" cy="128" rx="7.5" ry="5" fill={ROSE} />
        </g>
      );
    default:
      return <path d="M87 114 Q93.5 124 100 114 Q106.5 124 113 114" {...common} />;
  }
}

export default function PuppyCharacter({
  mood = 'happy',
  variant = 'brown',
  prop = null,
  flip = false,
  idle = true,
  className = '',
  label = 'ลูกหมาสีน้ำตาลครีมน่ารัก',
}) {
  const m = MOODS[mood] || MOODS.happy;
  const c = PALETTES[variant] || PALETTES.brown;

  const earStyle = (side) => ({
    transformOrigin: side === 'l' ? '52px 56px' : '148px 56px',
    transform: `rotate(${side === 'l' ? m.ears : -m.ears}deg)`,
    transition: 'transform .45s cubic-bezier(.22,1,.36,1)',
  });

  const svg = (
    <svg
      viewBox="0 0 200 214"
      className={`puppy-svg puppy-${mood}`}
      role="img"
      aria-label={label}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <ellipse cx="100" cy="208" rx="62" ry="6" fill="#A66F53" opacity=".14" />

      {/* tail */}
      <g className="puppy-tail" style={{ transformOrigin: '146px 172px' }}>
        <path d="M144 176 Q176 168 172 138 Q160 156 142 160 Z" fill={c.dark} />
      </g>

      {/* ears (behind head) */}
      <g style={earStyle('l')}>
        <path d="M50 50 Q20 58 28 106 Q40 122 60 98 Q66 72 62 54 Z" fill={c.dark} />
      </g>
      <g style={earStyle('r')}>
        <path d="M150 50 Q180 58 172 106 Q160 122 140 98 Q134 72 138 54 Z" fill={c.dark} />
      </g>

      {/* body */}
      <ellipse cx="100" cy="170" rx="50" ry="38" fill={c.fur} />
      <ellipse cx="100" cy="178" rx="30" ry="26" fill={c.face} />

      {/* feet */}
      <ellipse cx="74" cy="201" rx="16" ry="9" fill={c.paw} stroke={c.line} strokeWidth="2" />
      <ellipse cx="126" cy="201" rx="16" ry="9" fill={c.paw} stroke={c.line} strokeWidth="2" />

      {/* head */}
      <ellipse cx="100" cy="92" rx="64" ry="56" fill={c.fur} />
      <ellipse cx="100" cy="108" rx="42" ry="35" fill={c.face} />
      <ellipse cx="100" cy="113" rx="27" ry="19" fill="#fff" opacity=".6" />

      {/* face */}
      <g className="puppy-eyes" style={{ transformOrigin: '100px 88px' }}>
        <Eye kind={m.eyes} x={74} y={88} />
        <Eye kind={m.eyes} x={126} y={88} />
      </g>
      <Brows kind={m.brows} />
      <ellipse cx="57" cy="106" rx="9" ry="6" fill={ROSE} opacity={m.blush} />
      <ellipse cx="143" cy="106" rx="9" ry="6" fill={ROSE} opacity={m.blush} />
      <ellipse cx="100" cy="103" rx="8" ry="5.5" fill={INK} />
      <ellipse cx="98" cy="101.5" rx="2.4" ry="1.4" fill="#fff" opacity=".7" />
      <path d="M100 108 L100 114" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Mouth kind={m.mouth} />

      {m.tear && (
        <path className="puppy-tear" d="M62 100 q-5 9 0 13 q5 -4 0 -13z" fill="#9FD3F0" opacity=".9" />
      )}
      {m.sweat && (
        <path d="M150 62 q-6 10 0 14 q6 -4 0 -14z" fill="#9FD3F0" opacity=".85" />
      )}

      {/* hugging arms */}
      {m.arms && (
        <g>
          <path d="M58 160 Q92 196 134 170" stroke={c.fur} strokeWidth="17" fill="none" strokeLinecap="round" />
          <path d="M142 160 Q108 196 66 170" stroke={c.fur} strokeWidth="17" fill="none" strokeLinecap="round" />
          <circle cx="134" cy="170" r="9" fill={c.paw} stroke={c.line} strokeWidth="2" />
          <circle cx="66" cy="170" r="9" fill={c.paw} stroke={c.line} strokeWidth="2" />
        </g>
      )}

      {/* held letter */}
      {prop === 'letter' && (
        <g>
          <rect x="72" y="146" width="56" height="38" rx="5" fill="#fff" stroke={c.line} strokeWidth="2.5" />
          <path d="M72 150 L100 170 L128 150" fill="none" stroke={c.line} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M100 174 q-9 -7 -5 -11 q3 -3 5 1 q2 -4 5 -1 q4 4 -5 11z" fill={ROSE} />
          <ellipse cx="76" cy="186" rx="9" ry="7" fill={c.paw} stroke={c.line} strokeWidth="2" />
          <ellipse cx="124" cy="186" rx="9" ry="7" fill={c.paw} stroke={c.line} strokeWidth="2" />
        </g>
      )}
      {prop === 'heart' && (
        <g>
          <path d="M100 196 q-22 -16 -12 -28 q8 -8 12 2 q4 -10 12 -2 q10 12 -12 28z" fill={ROSE} stroke="#fff" strokeWidth="2" />
        </g>
      )}
    </svg>
  );

  return (
    <motion.div
      className={`puppy ${className}`}
      animate={idle ? { y: [0, -5, 0] } : undefined}
      transition={idle ? { duration: 3.4, repeat: Infinity, ease: 'easeInOut' } : undefined}
    >
      {svg}
    </motion.div>
  );
}
