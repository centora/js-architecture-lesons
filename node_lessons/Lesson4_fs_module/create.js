import {
    writeFile,
    appendFile,
    readFile
} from 'node:fs/promises';

async function main() {
    await writeFile('diary.txt', 'Monday: started Node.js\n');
    await appendFile('diary.txt', 'Tuesday: wrote a server\n');
    await appendFile('diary.txt', 'Wednesday: learned fs \n');
    console.log(await readFile('diary.txt', 'utf8'));
    await writeFile('diary.txt', 'Clean page \n');
    console.log(await readFile('diary.txt', 'utf8'));
}

main();