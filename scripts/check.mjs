import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import vm from 'node:vm';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const html = await readFile(resolve(root, 'index.html'), 'utf8');
const openTag = '<script>';
const closeTag = '</script>';
const start = html.indexOf(openTag);
const end = html.indexOf(closeTag, start + openTag.length);

if (start < 0 || end < 0 || html.indexOf(openTag, start + openTag.length) >= 0) {
  throw new Error('Expected exactly one inline JavaScript block');
}
new vm.Script(html.slice(start + openTag.length, end), { filename: 'index.html:inline-script' });

const lower = html.toLowerCase();
if (lower.includes('href="http') || lower.includes("href='http") ||
    lower.includes('src="http') || lower.includes("src='http")) {
  throw new Error('External assets are not allowed');
}
const keyCount = html.split('class="key" data-note=').length - 1;
if (keyCount !== 8) throw new Error('Expected eight piano keys, found ' + keyCount);

for (const feature of ['animalToggle', 'learnToggle', 'recordBtn', 'playBtn', 'twinkle', 'birthday', 'abc', 'SpeechSynthesisUtterance', 'AudioContext']) {
  if (!html.includes(feature)) throw new Error('Missing feature: ' + feature);
}
console.log('Passed: one HTML source, inline JavaScript syntax, no external assets, eight keys and required feature hooks.');
