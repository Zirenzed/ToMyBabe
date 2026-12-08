import { AnimatePresence, motion } from 'framer-motion';
import FloatingHearts from './FloatingHearts.jsx';

// Illustrated stage that holds the puppy (or puppies). `bg` picks the backdrop.
export default function CharacterScene({ bg = 'room', hearts = true, items = [], children }) {
  return (
    <div className={`scene scene-${bg}`}>
      {bg === 'room' && (
        <>
          <div className="scene-window"><span /><span /></div>
          <div className="scene-frame">♡</div>
          <div className="scene-rug" />
        </>
      )}
      {bg === 'sunset' && (
        <>
          <div className="scene-sun" />
          <div className="scene-hill hill-back" />
          <div className="scene-hill hill-front" />
        </>
      )}
      {hearts && <FloatingHearts count={bg === 'sunset' ? 6 : 4} />}
      <div className="scene-stage">{children}</div>
      <div className="scene-items" aria-hidden="true">
        <AnimatePresence>
          {items.map((it, i) => (
            <motion.span
              key={it}
              className={`scene-item item-${i % 4}`}
              initial={{ scale: 0, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 16 }}
            >
              {it}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
