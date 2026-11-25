import { writeFile, appendFile, readFile } from 'node:fs/promises';

await writeFile('log.txt', 'A');
await appendFile('log.txt', 'B');
await writeFile('log.txt', 'C');
await appendFile('log.txt', 'D');
await appendFile('log.txt', 'E');

console.log(await readFile('log.txt', 'utf8'));