// 画面の文言（15 言語）。文言そのものは lang/<言語>.js に置く
//   言語は ?lang=<code> → 前回選んだ言語 → 端末の言語（対応していなければ英語）の順で決める
import { LANGS } from '../lang/index.js';

const KEY = 'tempura.lang';
const find = (code) => LANGS.find(l => l.code.toLowerCase() === String(code || '').toLowerCase());
function fromDevice() {
  const list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
  for (const tag of list) {
    const base = tag.toLowerCase().split(/[-_]/)[0];
    const l = LANGS.find(x => x.match.includes(base));
    if (l) return l.code;
  }
  return 'en';
}
function detect() {
  const q = find(new URLSearchParams(location.search).get('lang'));
  if (q) { try { localStorage.setItem(KEY, q.code); } catch { /* 保存できなくても続行 */ } return q.code; }
  try { const s = find(localStorage.getItem(KEY)); if (s) return s.code; } catch { /* 読めなくても続行 */ }
  return fromDevice();
}
export const LANG = detect();
export const LANG_INFO = find(LANG);
export { LANGS };

export function setLang(lang) {
  try { localStorage.setItem(KEY, lang); } catch { /* 保存できなくても続行 */ }
  const u = new URL(location.href);
  u.searchParams.set('lang', lang);
  location.href = u.toString();
}

// 文言を読み込む（足りないキーは英語で補う）
const EN = (await import('../lang/en.js')).default;
let D = EN;
if (LANG !== 'en') {
  try { D = (await import(`../lang/${LANG}.js`)).default; } catch (e) { console.warn('lang', LANG, e); }
}

export function t(key, vars) {
  let s = D[key] ?? EN[key] ?? key;
  if (vars && typeof s === 'string') s = s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
  return s;
}
export const ingName = (key) => D.names[key] ?? EN.names[key];
export const howtoText = () => ({ ...EN.howtoPage, ...D.howtoPage });

// 文字の向き・言語・Web 版の追加フォント
export function applyLangAttrs() {
  const root = document.documentElement;
  root.lang = LANG;
  root.dir = LANG_INFO.dir || 'ltr';
  const native = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  if (LANG_INFO.font && !native && !document.getElementById('lang-font')) {
    const link = document.createElement('link');
    link.id = 'lang-font'; link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${LANG_INFO.font}&display=swap`;
    document.head.appendChild(link);
  }
}

// HTML の data-i18n / data-i18n-title / data-i18n-href を置き換える
export function applyStatic(root = document) {
  applyLangAttrs();
  for (const el of root.querySelectorAll('[data-i18n]')) el.textContent = t(el.dataset.i18n);
  for (const el of root.querySelectorAll('[data-i18n-title]')) el.title = t(el.dataset.i18nTitle);
  for (const el of root.querySelectorAll('[data-i18n-href]')) el.href = t(el.dataset.i18nHref);
  document.title = t('pageTitle');
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.content = t('pageDesc');
}
