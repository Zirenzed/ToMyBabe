import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import ChapterTitle from '../components/ChapterTitle.jsx';
import CharacterScene from '../components/CharacterScene.jsx';
import PuppyCharacter from '../components/PuppyCharacter.jsx';
import DialogueBox from '../components/DialogueBox.jsx';
import ChoiceButton from '../components/ChoiceButton.jsx';
import { endings, endingLead, endingParagraphs, hugQuestion } from '../data/storyContent.js';

export default function Ending({ story }) {
  const hugging = story.ending === 'hug';
  const picked = endings.find((e) => e.id === story.ending);
  const lead = endingLead[story.answer || 'none'];
  const mood = hugging ? 'hugging' : story.ending ? 'happy' : 'hopeful';

  return (
    <>
      <ChapterTitle index={6} />
      <CharacterScene bg="sunset">
        <div className="duo">
          <motion.div animate={{ x: hugging ? 22 : 0 }} transition={{ type: 'spring', stiffness: 90, damping: 14 }}>
            <PuppyCharacter mood={mood} className="duo-puppy" />
          </motion.div>
          <motion.div animate={{ x: hugging ? -22 : 0 }} transition={{ type: 'spring', stiffness: 90, damping: 14 }}>
            <PuppyCharacter mood={mood} variant="latte" flip className="duo-puppy" />
          </motion.div>
          {hugging && (
            <motion.span
              className="duo-heart"
              aria-hidden="true"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.3, 1], opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              💗
            </motion.span>
          )}
        </div>
      </CharacterScene>

      <div className="interactive">
        <div className="message">
          {lead && <p className="message-lead">{lead}</p>}
          {endingParagraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.5, duration: 0.6 }}
            >
              {p}
            </motion.p>
          ))}
        </div>

        <h2 className="hug-question">{hugQuestion}</h2>
        <div className="choice-list" role="group" aria-label="คำตอบสุดท้าย">
          {endings.map((e) => (
            <ChoiceButton
              key={e.id}
              emoji={e.emoji}
              label={e.label}
              selected={story.ending === e.id}
              onClick={() => story.pickEnding(e.id)}
            />
          ))}
        </div>

        {picked && <DialogueBox key={picked.id} text={picked.message} tone="warm" />}

        <button type="button" className="btn btn-soft btn-big" onClick={story.restart}>
          <RotateCcw size={16} /> Restart Story
        </button>
      </div>
    </>
  );
}
