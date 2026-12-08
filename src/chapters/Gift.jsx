import { motion } from 'framer-motion';
import ChapterTitle from '../components/ChapterTitle.jsx';
import CharacterScene from '../components/CharacterScene.jsx';
import PuppyCharacter from '../components/PuppyCharacter.jsx';
import DialogueBox from '../components/DialogueBox.jsx';
import GiftSelector from '../components/GiftSelector.jsx';
import { gifts, giftIntro, giftResponse } from '../data/storyContent.js';

export default function Gift({ story }) {
  const chosen = gifts.filter((g) => story.gifts.includes(g.id));
  const text = chosen.length ? giftResponse(story.gifts) : giftIntro;

  return (
    <>
      <ChapterTitle index={3} />
      <CharacterScene bg="room" items={chosen.map((g) => g.emoji)}>
        {/* the puppy hops each time a gift is added or removed — "presenting" it */}
        <motion.div
          key={story.gifts.length}
          initial={{ y: 0 }}
          animate={{ y: chosen.length ? [0, -16, 0, -8, 0] : 0 }}
          transition={{ duration: 0.7 }}
        >
          <PuppyCharacter mood={chosen.length ? 'excited' : 'hopeful'} idle={false} />
        </motion.div>
      </CharacterScene>
      <DialogueBox key={story.gifts.join('-') || 'intro'} text={text} speed={16} />
      <div className="interactive">
        <GiftSelector selected={story.gifts} onToggle={story.toggleGift} />
      </div>
    </>
  );
}
