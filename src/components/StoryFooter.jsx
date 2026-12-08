import { Heart } from 'lucide-react';

export default function StoryFooter() {
  return (
    <footer className="story-footer">
      made by hand, for Babe <Heart size={11} fill="currentColor" aria-hidden="true" />
      <span> · ไม่มีการเก็บข้อมูลใด ๆ</span>
    </footer>
  );
}
