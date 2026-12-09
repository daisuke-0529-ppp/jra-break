// カウンターの保存キーは旧版から変更しない。
export const COUNTER_KEY = 'datou-jra:counter:v1';
export const STORY_KEY = 'datou-jra:story:v1';
export const SETTINGS_KEY = 'datou-jra:settings:v1';
export function read(key, validate, fallback, storage) {
  try {
    const raw = (storage ?? localStorage).getItem(key);
    if (raw === null) return { value: fallback, error: false };
    const value = JSON.parse(raw);
    if (!validate(value)) throw new Error('Invalid save');
    return { value, error: false };
  } catch { return { value: fallback, error: true }; }
}
export function write(key, value, storage) {
  try { (storage ?? localStorage).setItem(key, JSON.stringify(value)); return true; }
  catch { return false; }
}
export const isCount = v => Number.isSafeInteger(v) && v >= 0;
export const isStory = v => v !== null && typeof v === 'object' && v.version === 1 && v.route === 'prologue';
export const isSettings = v => v !== null && typeof v === 'object' && typeof v.largeText === 'boolean';
export const newStory = () => ({ version: 1, route: 'prologue' });
