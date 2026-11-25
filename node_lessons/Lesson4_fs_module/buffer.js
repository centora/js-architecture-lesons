import { readFile } from 'node:fs/promises';

const raw = await readFile('message.txt');
const text = await readFile('message.txt', 'utf8');

console.log(raw);
console.log(typeof raw, raw.length);

console.log(text);
console.log(raw.toString('utf8') === text);

console.log(raw.toString('utf8'));