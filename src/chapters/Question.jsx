import { AnimatePresence, motion } from 'framer-motion';
import ChapterTitle from '../components/ChapterTitle.jsx';
import CharacterScene from '../components/CharacterScene.jsx';
import PuppyCharacter from '../components/PuppyCharacter.jsx';
import DialogueBox from '../components/DialogueBox.jsx';
import ChoiceButton from '../components/ChoiceButton.jsx';
import { answers, answerMessages, explainMore, questionIntro } from '../data/storyContent.js';

// Every option here is a real, always-enabled choice. None of them forces forgiveness.
function FollowUp({ story }) {
  const fade = { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 } };
  if (story.answer === 'a') {
    return (
      <motion.div className="follow" {...fade}>
        <button type="button" className="btn btn-primary btn-big" onClick={story.next}>ไปต่อ</button>
      </motion.div>
    );
  }
  if (story.answer === 'b') {
    return (
      <motion.div className="follow" {...fade}>
        <button type="button" className="btn btn-soft btn-big" onClick={() => story.goTo(2)}>กลับไปอ่านคำขอโทษอีกครั้ง</button>
        <button type="button" className="btn btn-primary btn-big" onClick={story.next}>ไปต่อเมื่อพร้อม</button>
      </motion.div>
    );
  }
  if (story.answer === 'c') {
    return (
      <motion.div className="follow" {...fade}>
        {!story.explained && (
          <button type="button" className="btn btn-soft btn-big" onClick={story.explain}>ขอให้ผมอธิบายอีกนิดนะ</button>
        )}
        <button type="button" className="btn btn-primary btn-big" onClick={story.next}>ไว้คุยกันตอนเบ๊บพร้อมก็ได้</button>
      </motion.div>
    );
  }
  return null;
}

export default function Question({ story }) {
  const picked = answers.find((a) => a.id === story.answer);
  const text = story.answer === 'c' && story.explained
    ? explainMore
    : picked ? answerMessages[picked.id] : questionIntro;

  return (
    <>
      <ChapterTitle index={5} />
      <CharacterScene bg="room" hearts={story.answer === 'a'}>
        <PuppyCharacter mood={picked ? picked.puppy : 'hopeful'} />
      </CharacterScene>
      <DialogueBox key={`${story.answer}-${story.explained}`} text={text} />
      <div className="interactive">
        <div className="choice-list" role="group" aria-label="คำตอบของเบ๊บ">
          {answers.map((a) => (
            <ChoiceButton
              key={a.id}
              emoji={a.emoji}
              label={a.label}
              selected={story.answer === a.id}
              onClick={() => story.pickAnswer(a.id)}
            />
          ))}
        </div>
        <AnimatePresence mode="wait">
          <FollowUp key={`${story.answer}-${story.explained}`} story={story} />
        </AnimatePresence>
      </div>
    </>
  );
}
