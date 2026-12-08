import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import ChapterTitle from '../components/ChapterTitle.jsx';
import CharacterScene from '../components/CharacterScene.jsx';
import PuppyCharacter from '../components/PuppyCharacter.jsx';
import DialogueBox from '../components/DialogueBox.jsx';
import Envelope from '../components/Envelope.jsx';
import { openingText } from '../data/storyContent.js';

export default function Opening({ story }) {
  const [open, setOpen] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleOpen = () => {
    if (open) return;
    setOpen(true);
    timer.current = setTimeout(story.next, 1300);
  };

  return (
    <>
      <ChapterTitle index={0} />
      <CharacterScene bg="room">
        <PuppyCharacter mood={open ? 'excited' : 'shy'} prop="letter" />
      </CharacterScene>
      <DialogueBox text={openingText} />
      <div className="interactive">
        <Envelope open={open} />
        <motion.button
          type="button"
          className="btn btn-primary btn-big"
          onClick={handleOpen}
          disabled={open}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          อ่านข้อความกันไหม? 💌
        </motion.button>
      </div>
    </>
  );
}
