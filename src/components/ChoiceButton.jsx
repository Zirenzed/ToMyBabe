import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function ChoiceButton({ emoji, label, desc, selected = false, onClick, multi = false }) {
  return (
    <motion.button
      type="button"
      className={`choice ${selected ? 'is-selected' : ''}`}
      onClick={onClick}
      aria-pressed={selected}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
    >
      <span className="choice-emoji" aria-hidden="true">{emoji}</span>
      <span className="choice-text">
        <strong>{label}</strong>
        {desc && <small>{desc}</small>}
      </span>
      <span className={`choice-mark ${multi ? 'is-box' : ''}`} aria-hidden="true">
        {selected && <Check size={14} strokeWidth={3} />}
      </span>
    </motion.button>
  );
}
