import ChoiceButton from './ChoiceButton.jsx';
import { gifts } from '../data/storyContent.js';

export default function GiftSelector({ selected, onToggle }) {
  return (
    <div className="choice-list" role="group" aria-label="เลือกของขวัญ">
      {gifts.map((g) => (
        <ChoiceButton
          key={g.id}
          multi
          emoji={g.emoji}
          label={g.label}
          desc={g.desc}
          selected={selected.includes(g.id)}
          onClick={() => onToggle(g.id)}
        />
      ))}
    </div>
  );
}
