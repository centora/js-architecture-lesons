import { open } from 'node:fs/promises';

await using file = await open('empty.txt', 'w');
console.log('opened fd = ', typeof file.fd);