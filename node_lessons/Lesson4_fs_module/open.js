import { open, stat } from 'node:fs/promises';

async function writeLines(fileName, lines) {
    const file = await open(fileName, 'w');

    try {
        for(const line of lines) {
            await file.write(`${line} \n`)
        }
    } finally {
        await file.close();
    }
}

await writeLines('report.txt', ['first line', 'second line', 'third line']);
const info = await stat('report.txt');
console.log(`report.txt: ${info.size} bytes`);