// lang/<言語>.js が lang/en.js と同じキー・同じ差し込み（{n} など）・同じ HTML タグを持っているか確かめる
//   node scripts/check-lang.mjs
import { LANGS } from '../lang/index.js';
const EN = (await import('../lang/en.js')).default;
const marks = (s) => [...String(s).matchAll(/\{\w+\}|<\/?(?:em|b)>/g)].map(m => m[0]).sort().join(' ');
let bad = 0;
function walk(a, b, path, code) {
  if (Array.isArray(a)) {
    if (!Array.isArray(b) || a.length !== b.length) { console.log(`${code}: ${path} の数が違う`); bad++; return; }
    a.forEach((x, i) => walk(x, b[i], `${path}[${i}]`, code));
  } else if (a && typeof a === 'object') {
    if (!b || typeof b !== 'object') { console.log(`${code}: ${path} がない`); bad++; return; }
    for (const k of Object.keys(a)) walk(a[k], b[k], path ? `${path}.${k}` : k, code);
    for (const k of Object.keys(b)) if (!(k in a)) { console.log(`${code}: ${path}.${k} は en にない`); bad++; }
  } else if (typeof a === 'string') {
    if (typeof b !== 'string') { console.log(`${code}: ${path} がない`); bad++; return; }
    if (marks(a) !== marks(b)) { console.log(`${code}: ${path} の差し込み・タグが違う「${b}」`); bad++; }
  }
}
for (const { code } of LANGS) {
  let D;
  try { D = (await import(`../lang/${code}.js`)).default; } catch (e) { console.log(`${code}: 読み込めない ${e.message}`); bad++; continue; }
  walk(EN, D, '', code);
}
console.log(bad ? `NG: ${bad} 件` : 'OK: すべての言語のキーがそろっています');
process.exit(bad ? 1 : 0);
