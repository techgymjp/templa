// 対応している言語（表示順）。name はその言語での言語名（言語の切り替えに出す）
//   code   ?lang= と lang/<code>.js の名前
//   match  端末の言語（navigator.language）の先頭がこれなら、この言語にする
//   dir    rtl は右から左に書く言語
//   font   Web 版で追加で読み込む Google Fonts（アプリは端末のフォントを使う）
export const LANGS = [
  { code: 'ja', name: '日本語', match: ['ja'] },
  { code: 'en', name: 'English', match: ['en'] },
  { code: 'es', name: 'Español', match: ['es'] },
  { code: 'pt', name: 'Português', match: ['pt'] },
  { code: 'de', name: 'Deutsch', match: ['de'] },
  { code: 'fr', name: 'Français', match: ['fr'] },
  { code: 'it', name: 'Italiano', match: ['it'] },
  { code: 'ko', name: '한국어', match: ['ko'], font: 'Noto+Sans+KR:wght@500;700' },
  { code: 'zh-TW', name: '繁體中文', match: ['zh'], font: 'Noto+Sans+TC:wght@500;700' },
  { code: 'id', name: 'Bahasa Indonesia', match: ['id', 'in'] },
  { code: 'ru', name: 'Русский', match: ['ru'] },
  { code: 'vi', name: 'Tiếng Việt', match: ['vi'], font: 'Noto+Sans:wght@500;700' },
  { code: 'tr', name: 'Türkçe', match: ['tr'] },
  { code: 'th', name: 'ไทย', match: ['th'], font: 'Noto+Sans+Thai:wght@500;700' },
  { code: 'ar', name: 'العربية', match: ['ar'], dir: 'rtl', font: 'Noto+Sans+Arabic:wght@500;700' },
];
