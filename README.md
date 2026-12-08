# To My Babe 🐶💗

An interactive, seven-chapter apology storybook for Babe. React + Vite + Framer Motion + Lucide.
Original SVG puppy with seven expressions (happy, sad, shy, apologetic, hopeful, excited, hugging).

## Run

```bash
npm install
npm run dev      # development
npm run build    # production build -> dist/
npm run preview  # serve the build locally
```

The build uses relative paths (`base: './'`), so `dist/` can be hosted on any static host or subfolder.

## Structure

- `src/chapters/` — Opening, Trouble, Apology, Gift, Promise, Question, Ending
- `src/components/` — PuppyCharacter (SVG), CharacterScene, DialogueBox (typewriter), ChoiceButton, GiftSelector, PromiseCard, Envelope, StoryHeader/Progress/Navigation/Footer
- `src/data/storyContent.js` — **all Thai copy lives here**; edit it to change any wording
- `src/hooks/useStory.js` — all story state; `useTypewriter.js` — grapheme-safe Thai typing
- `src/styles/` — global.css (palette/fonts), story.css, animation.css

## Principles built in

- No choice forces forgiveness; every button is always enabled (Chapter 6 "still upset" offers two real options).
- Answers live in React state only: no storage, backend, analytics or tracking. Fonts are self-hosted (`@fontsource`), so there are no external requests.
- Going back never clears answers; Restart from the nav asks for confirmation.
- Honors `prefers-reduced-motion` (no typing animation, no floating hearts, no transform animation).
- Body text uses a deeper cocoa (`--ink`) than #A66F53 for readable contrast on cream.
