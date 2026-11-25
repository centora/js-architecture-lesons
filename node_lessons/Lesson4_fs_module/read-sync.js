import fs from 'node:fs';

try {
    const data = fs.readFileSync('message.txt', 'utf8');
    console.log('sync: ', data);
} catch(err) {
    console.error('Cannout read file: ', err.message);
}