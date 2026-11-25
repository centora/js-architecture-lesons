import {
    writeFile,
    rename,
    unlink,
    rm,
    readdir
} from 'node:fs/promises';

await writeFile('logfile.txt', 'Dear diary, everything was fine today');
await writeFile('old.txt', 'temporary');
console.log('1 --->>: ', (await readdir('.')).filter((f) => f.endsWith('.txt')).sort());

await rename('logfile.txt', 'diary.txt');
await unlink('old.txt');
await rm('not-there.txt', {force: true});
console.log(('2 --->>: ', await readdir('.')).filter((f) => f.endsWith('.txt')).sort());