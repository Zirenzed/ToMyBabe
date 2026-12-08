import { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';

/**
 * Previous / Next / Restart. Previous never clears answers (they live in useStory),
 * and Restart asks once before wiping anything the reader has chosen.
 */
export default function StoryNavigation({ canPrev, showNext, nextLabel = 'ไปต่อ', onPrev, onNext, onRestart, canRestart }) {
  const [confirming, setConfirming] = useState(false);

  return (
    <nav className="story-nav" aria-label="การนำทางเรื่องราว">
      {confirming ? (
        <div className="confirm" role="alertdialog" aria-label="ยืนยันการเริ่มใหม่">
          <span>เริ่มเรื่องใหม่ตั้งแต่ต้น? คำตอบที่เลือกไว้จะหายไปนะครับ</span>
          <div className="confirm-actions">
            <button type="button" className="btn btn-ghost" onClick={() => setConfirming(false)}>กลับไปอ่านต่อ</button>
            <button type="button" className="btn btn-soft" onClick={() => { setConfirming(false); onRestart(); }}>เริ่มใหม่</button>
          </div>
        </div>
      ) : (
        <>
          <div className="nav-row">
            <button type="button" className="btn btn-ghost" onClick={onPrev} disabled={!canPrev}>
              <ArrowLeft size={16} /> ย้อนกลับ
            </button>
            {showNext && (
              <button type="button" className="btn btn-primary" onClick={onNext}>
                {nextLabel} <ArrowRight size={16} />
              </button>
            )}
          </div>
          {canRestart && (
            <button type="button" className="btn-link" onClick={() => setConfirming(true)}>
              <RotateCcw size={13} /> Restart Story
            </button>
          )}
        </>
      )}
    </nav>
  );
}
