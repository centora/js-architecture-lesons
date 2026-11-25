import {readFile} from 'node:fs/promises';

try {
    const data = await readFile('message.txt', 'utf8');
    console.log('promise:', data);
} catch(err) {
    console.error('Cannot read file:', err.message);
}