import { chapterMeta } from '../data/storyContent.js';

export default function ChapterTitle({ index }) {
  const meta = chapterMeta[index];
  return (
    <div className="chapter-title">
      <p className="eyebrow">{meta.eyebrow}</p>
      <h1 id="chapter-title" tabIndex={-1}>{meta.title}</h1>
    </div>
  );
}
