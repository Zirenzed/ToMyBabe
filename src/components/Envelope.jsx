import { motion } from 'framer-motion';

// Animated envelope: flap swings open, letter slides up. Purely decorative.
export default function Envelope({ open }) {
  return (
    <div className="envelope" aria-hidden="true">
      <div className="env-back" />
      <motion.div
        className="env-letter"
        animate={{ y: open ? -58 : 0 }}
        transition={{ delay: open ? 0.35 : 0, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="env-line l1" />
        <span className="env-line l2" />
        <span className="env-line l3" />
        <span className="env-letter-heart">♥</span>
      </motion.div>
      <div className="env-front" />
      <motion.div
        className="env-flap"
        animate={{ rotateX: open ? 180 : 0, zIndex: open ? 1 : 4 }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
      />
      <motion.div
        className="env-seal"
        animate={{ opacity: open ? 0 : 1, scale: open ? 0.4 : 1 }}
        transition={{ duration: 0.25 }}
      >
        ♥
      </motion.div>
    </div>
  );
}
