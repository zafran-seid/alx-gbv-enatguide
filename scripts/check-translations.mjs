import { copy } from '../src/content.js';

const languages = Object.keys(copy);
const errors = [];
const reference = copy.en;
function sameShape(a, b) {
  if (Array.isArray(a) || Array.isArray(b)) return Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((value, i) => sameShape(value, b[i]));
  if (a && b && typeof a === 'object' && typeof b === 'object') return Object.keys(a).length === Object.keys(b).length && Object.keys(a).every(key => key in b && sameShape(a[key], b[key]));
  return typeof a === typeof b;
}
for (const language of languages) {
  const translation = copy[language];
  for (const key of Object.keys(reference)) {
    if (!(key in translation)) errors.push(`${language}: missing ${key}`);
    else if (Array.isArray(reference[key]) && Array.isArray(translation[key]) && reference[key].length !== translation[key].length) {
      errors.push(`${language}: ${key} has ${translation[key].length} items; expected ${reference[key].length}`);
    }
  }
  for (const key of Object.keys(translation)) if (!(key in reference)) errors.push(`${language}: unexpected ${key}`);
  for (const key of Object.keys(reference)) if (!sameShape(reference[key], translation[key])) errors.push(`${language}: ${key} has an incomplete translation structure`);
  if (translation.scenarios?.some(s => !Array.isArray(s) || s.length !== 5 || s[3].length !== 3)) errors.push(`${language}: malformed practice scenario`);
  if (translation.lessons?.some(s => !Array.isArray(s) || s.length !== 2)) errors.push(`${language}: malformed lesson`);
  if (translation.mythItems?.some(s => !Array.isArray(s) || s.length !== 3)) errors.push(`${language}: malformed myth/fact item`);
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`Translation structure complete: ${languages.join(', ')}; ${reference.scenarios.length} scenarios, ${reference.lessons.length} lessons, ${reference.mythItems.length} myth/fact items.`);
