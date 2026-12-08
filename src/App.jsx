import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import StoryHeader from './components/StoryHeader.jsx';
import StoryProgress from './components/StoryProgress.jsx';
import StoryNavigation from './components/StoryNavigation.jsx';
import StoryFooter from './components/StoryFooter.jsx';
import { useStory } from './hooks/useStory.js';
import { TOTAL_CHAPTERS } from './data/storyContent.js';
import Opening from './chapters/Opening.jsx';
import Trouble from './chapters/Trouble.jsx';
import Apology from './chapters/Apology.jsx';
import Gift from './chapters/Gift.jsx';
import PromiseChapter from './chapters/Promise.jsx';
import Question from './chapters/Question.jsx';
import Ending from './chapters/Ending.jsx';

const CHAPTERS = [Opening, Trouble, Apology, Gift, PromiseChapter, Question, Ending];

export default function App() {
  const story = useStory();
  const { chapter } = story;
  const Chapter = CHAPTERS[chapter];
  const first = useRef(true);

  // Move the reader to the top and focus the new chapter title (keyboard / screen-reader friendly).
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    window.scrollTo({ top: 0 });
    const t = setTimeout(() => document.getElementById('chapter-title')?.focus({ preventScroll: true }), 60);
    return () => clearTimeout(t);
  }, [chapter]);

  // Next is only shown where it makes sense; chapters 3, 5, 6, 7 move on through their own buttons.
  let showNext = false;
  let nextLabel = 'ไปต่อ';
  if (chapter === 1) { showNext = true; nextLabel = story.mood ? 'ไปต่อ' : 'ข้ามข้อนี้ก็ได้'; }
  if (chapter === 3) { showNext = true; nextLabel = story.gifts.length ? 'ไปต่อ' : 'ข้ามไปก่อน'; }

  return (
    <div className="page">
      <main className="book">
        <StoryHeader />
        <StoryProgress current={chapter + 1} total={TOTAL_CHAPTERS} />
        <AnimatePresence mode="wait">
          <motion.section
            key={chapter}
            className="chapter"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <Chapter story={story} />
          </motion.section>
        </AnimatePresence>
        <StoryNavigation
          canPrev={chapter > 0}
          showNext={showNext}
          nextLabel={nextLabel}
          onPrev={story.prev}
          onNext={story.next}
          onRestart={story.restart}
          canRestart={chapter > 0 && chapter < TOTAL_CHAPTERS - 1}
        />
        <StoryFooter />
      </main>
    </div>
  );
}
