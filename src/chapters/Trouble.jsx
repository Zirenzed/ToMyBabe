import ChapterTitle from '../components/ChapterTitle.jsx';
import CharacterScene from '../components/CharacterScene.jsx';
import PuppyCharacter from '../components/PuppyCharacter.jsx';
import DialogueBox from '../components/DialogueBox.jsx';
import ChoiceButton from '../components/ChoiceButton.jsx';
import { moods, troubleIntro } from '../data/storyContent.js';

export default function Trouble({ story }) {
  const selected = moods.find((m) => m.id === story.mood);
  return (
    <>
      <ChapterTitle index={1} />
      <CharacterScene bg="room" hearts={false}>
        <PuppyCharacter mood={selected ? selected.puppy : 'hopeful'} />
      </CharacterScene>
      <DialogueBox key={story.mood || 'intro'} text={selected ? selected.message : troubleIntro} />
      <div className="interactive">
        <div className="choice-list" role="group" aria-label="ความรู้สึกของเบ๊บ">
          {moods.map((m) => (
            <ChoiceButton
              key={m.id}
              emoji={m.emoji}
              label={m.label}
              selected={story.mood === m.id}
              onClick={() => story.pickMood(m.id)}
            />
          ))}
        </div>
      </div>
    </>
  );
}
