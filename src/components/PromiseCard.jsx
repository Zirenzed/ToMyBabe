import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const BURST = [-28, -10, 8, 26, 42];

export default function PromiseCard({ index, text, opened, onOpen }) {
  const [burst, setBurst] = useState(0);

  const handle = () => {
    if (opened) return;
    onOpen();
    setBurst((b) => b + 1);
    setTimeout(() => setBurst(0), 1200);
  };

  return (
    <button
      type="button"
      className={`promise ${opened ? 'is-open' : ''}`}
      onClick={handle}
      aria-expanded={opened}
    >
      <span className="promise-no">0{index + 1}</span>
      <span className="promise-body">
        {opened ? text : `คำสัญญาข้อที่ ${index + 1} · แตะเพื่อเปิดอ่าน`}
      </span>
      <span className="promise-icon" aria-hidden="true">{opened ? '💗' : '✉️'}</span>
      <AnimatePresence>
        {burst > 0 &&
          BURST.map((x, i) => (
            <motion.span
              key={`${burst}-${i}`}
              className="promise-burst"
              aria-hidden="true"
              initial={{ opacity: 1, y: 0, x: 0, scale: 0.6 }}
              animate={{ opacity: 0, y: -46 - i * 6, x, scale: 1.1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, delay: i * 0.05 }}
            >
              ♥
            </motion.span>
          ))}
      </AnimatePresence>
    </button>
  );
}
