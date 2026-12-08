// All story copy lives here. Voice: "ผม" speaking to "เบ๊บ" — polite, warm, never pressuring.

export const TOTAL_CHAPTERS = 7;

export const chapterMeta = [
  { eyebrow: 'Chapter 01 · Once Upon a Time', title: 'มีเรื่องอยากบอกเบ๊บ...' },
  { eyebrow: 'Chapter 02 · The Little Trouble', title: 'ตอนนี้เบ๊บรู้สึกยังไงบ้างครับ?' },
  { eyebrow: "Chapter 03 · I'm Sorry, Babe", title: "I'm Sorry, Babe." },
  { eyebrow: 'Chapter 04 · Let Me Make It Better', title: 'ถ้าเลือกได้ เบ๊บอยากให้ผมง้อแบบไหนดีครับ?' },
  { eyebrow: 'Chapter 05 · A Promise for You', title: 'มีบางอย่างที่ผมอยากสัญญากับเบ๊บ' },
  { eyebrow: 'Chapter 06 · One More Question', title: 'ตอนนี้เบ๊บพอจะใจอ่อนให้ผมบ้างหรือยังครับ?' },
  { eyebrow: 'Chapter 07 · Our Little Happy Ending', title: 'The End? No, Just the Beginning.' },
];

// ---- Chapter 1
export const openingText =
  'วันนี้มีคนคนหนึ่งอยากขอเวลาจากเบ๊บสักนิด มีเรื่องสำคัญอยากเล่าให้ฟัง';

// ---- Chapter 2
export const troubleIntro =
  'ไม่ต้องอธิบายอะไรก็ได้นะครับ แค่เลือกความรู้สึกที่ใกล้เคียงที่สุดตอนนี้ก็พอ';

export const moods = [
  {
    id: 'hurt', emoji: '🥺', label: 'น้อยใจ', puppy: 'apologetic',
    message: 'ขอบคุณที่บอกผมนะครับ ความน้อยใจของเบ๊บมีเหตุผลของมันเสมอ และผมไม่อยากมองข้ามมันเลย',
  },
  {
    id: 'sulk', emoji: '😾', label: 'งอน', puppy: 'shy',
    message: 'งอนได้เลยครับ ผมไม่ได้อยากให้เบ๊บรีบหาย ผมแค่อยากอยู่ตรงนี้ และฟังเมื่อเบ๊บพร้อม',
  },
  {
    id: 'sad', emoji: '😔', label: 'เสียใจ', puppy: 'sad',
    message: 'ผมเสียใจที่เบ๊บรู้สึกแบบนี้ ความรู้สึกของเบ๊บสำคัญกับผมจริง ๆ ไม่ต้องเข้มแข็งตลอดเวลาก็ได้นะครับ',
  },
  {
    id: 'space', emoji: '🫠', label: 'ยังไม่อยากคุย', puppy: 'hopeful',
    message: 'ได้เลยครับ ไม่ต้องรีบคุยก็ได้ ผมจะไม่กดดันเบ๊บเลย อ่านเท่าที่สบายใจได้เลยนะครับ',
  },
];

// ---- Chapter 3
export const apologyParagraphs = [
  'ผมอยากขอโทษเบ๊บจริง ๆ นะครับ',
  'ผมไม่รู้ว่าที่ผ่านมาทำให้เบ๊บรู้สึกยังไงไปบ้าง แต่ผมไม่อยากให้ความรู้สึกของเบ๊บเป็นสิ่งที่ถูกมองข้าม',
  'ผมไม่ได้อยากให้เบ๊บต้องหายงอนเพียงเพราะผมมาขอโทษ แต่อยากให้รู้ว่าผมใส่ใจความรู้สึกของเบ๊บจริง ๆ',
];

// ---- Chapter 4
export const giftIntro = 'เลือกได้มากกว่าหนึ่งอย่างเลยนะครับ หรือจะไม่เลือกเลยก็ได้';

export const gifts = [
  { id: 'flowers', emoji: '🌷', label: 'ช่อดอกไม้', desc: 'ดอกไม้เล็ก ๆ แทนความรู้สึกดี ๆ', phrase: 'ช่อดอกไม้' },
  { id: 'teddy', emoji: '🧸', label: 'ตุ๊กตา', desc: 'ไว้กอดในวันที่อยากได้ความอบอุ่น', phrase: 'ตุ๊กตา' },
  { id: 'cake', emoji: '🍰', label: 'ขนมอร่อย ๆ', desc: 'เติมความหวานให้วันของเบ๊บ', phrase: 'ขนมอร่อย ๆ' },
  { id: 'hug', emoji: '🤗', label: 'กอดอุ่น ๆ', desc: 'เมื่อเบ๊บพร้อมเท่านั้นนะครับ', phrase: 'กอดอุ่น ๆ' },
];

export const giftNone =
  'จะเลือกหรือไม่เลือกก็ได้เลยครับ ผมแค่อยากให้เบ๊บรู้ว่าผมตั้งใจจริง ๆ';

export function giftResponse(selectedIds) {
  const chosen = gifts.filter((g) => selectedIds.includes(g.id));
  if (chosen.length === 0) return giftNone;
  const list = chosen.map((g) => g.phrase).join(' กับ ');
  const hugNote = selectedIds.includes('hug')
    ? ' ส่วนกอด ผมจะรอให้เบ๊บเป็นคนบอกเองว่าพร้อมเมื่อไหร่นะครับ'
    : '';
  return `ได้เลยครับ ผมจะตั้งใจเตรียม${list}ให้เบ๊บ${hugNote} แต่ของพวกนี้ไม่ได้มาแทนคำขอโทษนะครับ สิ่งสำคัญกว่าคือผมอยากเข้าใจและใส่ใจเบ๊บจริง ๆ`;
}

// ---- Chapter 5
export const promisesIntro = 'แตะการ์ดทีละใบได้เลยครับ';

export const promises = [
  'ผมจะตั้งใจฟังความรู้สึกของเบ๊บให้มากขึ้น',
  'ผมจะไม่มองข้ามเรื่องเล็ก ๆ ที่สำคัญกับเบ๊บ',
  'ถ้ามีอะไรไม่เข้าใจกัน ผมอยากให้เราคุยกันดี ๆ',
  'ผมจะพยายามแสดงออกให้เบ๊บเห็นมากกว่าการพูดเพียงอย่างเดียว',
];

// ---- Chapter 6
export const questionIntro = 'ตอบตามความรู้สึกจริง ๆ ได้เลยนะครับ ไม่มีคำตอบไหนผิด';

export const answers = [
  { id: 'a', emoji: '💗', label: 'เริ่มหายงอนแล้ว', puppy: 'happy' },
  { id: 'b', emoji: '🥺', label: 'ยังงอนอยู่นิดนึง', puppy: 'hopeful' },
  { id: 'c', emoji: '😾', label: 'ยังไม่หายเลย', puppy: 'apologetic' },
];

export const answerMessages = {
  a: 'แค่เบ๊บเริ่มยิ้มได้ ผมก็ดีใจแล้วครับ',
  b: 'ไม่เป็นไรเลยครับ ผมยังอยากฟังเบ๊บอยู่นะ',
  c: 'ผมเข้าใจครับ เบ๊บไม่จำเป็นต้องรีบหายงอนก็ได้',
};

export const explainMore =
  'ผมแค่อยากบอกว่า ผมไม่ได้อยากให้เบ๊บเป็นฝ่ายต้องปรับใจเพื่อผม ผมเข้าใจว่าคำพูดอย่างเดียวอาจยังไม่พอ ผมจะพยายามแสดงออกด้วยการกระทำ และถ้าวันไหนเบ๊บอยากเล่าความรู้สึก ผมพร้อมฟังเสมอครับ';

// ---- Chapter 7
export const endingLead = {
  a: 'ดีใจที่เบ๊บยังอยู่ตรงนี้กับผมนะครับ',
  b: 'ขอบคุณที่ให้ผมได้อยู่ใกล้ ๆ ถึงแม้ใจเบ๊บจะยังไม่หายดี',
  c: 'ขอบคุณที่ซื่อสัตย์กับความรู้สึกของตัวเองนะครับ',
  none: '',
};

export const endingParagraphs = [
  'ขอบคุณที่อยู่จนถึงตรงนี้นะเบ๊บ',
  'ผมไม่รู้ว่าเรื่องราวต่อจากนี้จะเป็นยังไง แต่ผมอยากให้เรามีช่วงเวลาดี ๆ ด้วยกันอีกเยอะเลย',
  'ผมไม่ได้คาดหวังให้ทุกอย่างกลับมาเหมือนเดิมในทันที แค่อยากค่อย ๆ ทำให้ดีขึ้น และอยากเห็นเบ๊บมีความสุขครับ',
];

export const hugQuestion = 'กอดกันไหมครับ เบ๊บ? 🐶';

export const endings = [
  {
    id: 'hug', emoji: '💗', label: 'กอดก็ได้ครับ',
    message: 'ขอบคุณนะครับเบ๊บ ผมจะกอดเบา ๆ อย่างทะนุถนอมเลย แล้วเราค่อย ๆ ไปด้วยกันนะ 🤍',
  },
  {
    id: 'think', emoji: '🥺', label: 'ขอคิดดูก่อนนะ',
    message: 'ได้เลยครับ เบ๊บคิดได้เต็มที่เลย ผมจะรออยู่ตรงนี้ ไม่รีบเลยนะ',
  },
  {
    id: 'later', emoji: '🐾', label: 'ไว้วันหลังนะ',
    message: 'ไม่เป็นไรเลยครับ ไว้วันหลังก็ได้ ผมจะรอฟังเบ๊บเสมอ ขอบคุณที่ให้เวลากับเรื่องราวนี้นะครับ',
  },
];
