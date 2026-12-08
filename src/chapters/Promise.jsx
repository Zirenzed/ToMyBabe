import { AnimatePresence, motion } from 'framer-motion';
import ChapterTitle from '../components/ChapterTitle.jsx';
import CharacterScene from '../components/CharacterScene.jsx';
import PuppyCharacter from '../components/PuppyCharacter.jsx';
import DialogueBox from '../components/DialogueBox.jsx';
import PromiseCard from '../components/PromiseCard.jsx';
import { promises, promisesIntro } from '../data/storyContent.js';

export default function PromiseChapter({ story }) {
  const count = story.promisesOpened.length;
  const all = count === promises.length;
  return (
    <>
      <ChapterTitle index={4} />
      <CharacterScene bg="room">
        <PuppyCharacter mood={all ? 'happy' : 'hopeful'} />
      </CharacterScene>
      <DialogueBox text={promisesIntro} />
      <div className="interactive">
        <div className="promise-list">
          {promises.map((p, i) => (
            <PromiseCard
              key={i}
              index={i}
              text={p}
              opened={story.promisesOpened.includes(i)}
              onOpen={() => story.openPromise(i)}
            />
          ))}
        </div>
        <p className="count-note" aria-live="polite">เปิดอ่านแล้ว {count} / {promises.length} ข้อ</p>
        <AnimatePresence>
          {all && (
            <motion.button
              type="button"
              className="btn btn-primary btn-big"
              onClick={story.next}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              รับทราบแล้วครับ 💗
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
