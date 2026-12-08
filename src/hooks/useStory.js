import { useCallback, useState } from 'react';
import { TOTAL_CHAPTERS } from '../data/storyContent.js';

// All answers live in React state only — nothing is stored or sent anywhere.
const initialState = {
  chapter: 0,
  mood: null,
  gifts: [],
  letterRead: false,
  promisesOpened: [],
  answer: null,
  explained: false,
  ending: null,
};

export function useStory() {
  const [state, setState] = useState(initialState);

  const goTo = useCallback((index) => {
    setState((s) => ({ ...s, chapter: Math.max(0, Math.min(TOTAL_CHAPTERS - 1, index)) }));
  }, []);
  const next = useCallback(() => setState((s) => ({ ...s, chapter: Math.min(TOTAL_CHAPTERS - 1, s.chapter + 1) })), []);
  const prev = useCallback(() => setState((s) => ({ ...s, chapter: Math.max(0, s.chapter - 1) })), []);

  const pickMood = useCallback((id) => setState((s) => ({ ...s, mood: id })), []);
  const toggleGift = useCallback(
    (id) =>
      setState((s) => ({
        ...s,
        gifts: s.gifts.includes(id) ? s.gifts.filter((g) => g !== id) : [...s.gifts, id],
      })),
    [],
  );
  const finishLetter = useCallback(() => setState((s) => ({ ...s, letterRead: true })), []);
  const openPromise = useCallback(
    (i) => setState((s) => (s.promisesOpened.includes(i) ? s : { ...s, promisesOpened: [...s.promisesOpened, i] })),
    [],
  );
  const pickAnswer = useCallback(
    (id) => setState((s) => ({ ...s, answer: id, explained: id === 'c' ? s.explained : false })),
    [],
  );
  const explain = useCallback(() => setState((s) => ({ ...s, explained: true })), []);
  const pickEnding = useCallback((id) => setState((s) => ({ ...s, ending: id })), []);
  const restart = useCallback(() => setState(initialState), []);

  return {
    ...state,
    goTo, next, prev,
    pickMood, toggleGift, finishLetter, openPromise,
    pickAnswer, explain, pickEnding, restart,
  };
}
