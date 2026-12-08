import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ChapterTitle from '../components/ChapterTitle.jsx';
import CharacterScene from '../components/CharacterScene.jsx';
import PuppyCharacter from '../components/PuppyCharacter.jsx';
import { useTypewriter } from '../hooks/useTypewriter.js';
import { apologyParagraphs } from '../data/storyContent.js';

const FULL_TEXT = apologyParagraphs.join('\n\n');

function Letter({ alreadyRead, onFinished, onNext }) {
  const { shown, done, skip } = useTypewriter(FULL_TEXT, {
    speed: 34,
    instant: alreadyRead,
    onDone: onFinished,
  });
  return (
    <motion.div
      className="paper"
      initial={{ scaleY: 0.15, opacity: 0 }}
      animate={{ scaleY: 1, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: 'top center' }}
    >
      <p className="sr-only">{FULL_TEXT}</p>
      <p className="paper-text" aria-hidden="true" onClick={done ? undefined : skip}>
        {shown}
        {!done && <span className="caret" />}
      </p>
      {!done && <p className="paper-hint">แตะที่จดหมายเพื่ออ่านทั้งหมดทันที</p>}
      <AnimatePresence>
        {done && (
          <motion.button
            type="button"
            className="btn btn-primary btn-big"
            onClick={onNext}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            ผมอยากทำให้ดีขึ้น
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Apology({ story }) {
  const [opened, setOpened] = useState(story.letterRead);

  return (
    <>
      <ChapterTitle index={2} />
      <CharacterScene bg="room" hearts={false}>
        <PuppyCharacter mood="apologetic" prop="letter" />
      </CharacterScene>
      <div className="interactive">
        {!opened ? (
          <div className="paper paper-closed">
            <span className="paper-seal" aria-hidden="true">✉️</span>
            <p>จดหมายจากผมถึงเบ๊บ</p>
            <button type="button" className="btn btn-primary btn-big" onClick={() => setOpened(true)}>
              เปิดจดหมาย
            </button>
          </div>
        ) : (
          <Letter alreadyRead={story.letterRead} onFinished={story.finishLetter} onNext={story.next} />
        )}
      </div>
    </>
  );
}
