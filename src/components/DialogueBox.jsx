import { motion } from 'framer-motion';
import { useTypewriter } from '../hooks/useTypewriter.js';

/**
 * Speech-style box with a typewriter effect. The full text is always available to
 * screen readers (visually hidden) so the typing animation never hides content.
 * Pass a changing `key` to retype when the text changes.
 */
export default function DialogueBox({ text, speed = 22, instant = false, tone = 'default' }) {
  const { shown, done, skip } = useTypewriter(text, { speed, instant });
  return (
    <motion.div
      className={`dialogue dialogue-${tone}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      onClick={done ? undefined : skip}
    >
      <p className="sr-only" aria-live="polite">{text}</p>
      <p aria-hidden="true" className="dialogue-text">
        {shown}
        {!done && <span className="caret" />}
      </p>
    </motion.div>
  );
}
