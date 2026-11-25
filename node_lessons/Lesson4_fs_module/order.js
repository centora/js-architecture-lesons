import fs from 'node:fs';

console.log('1. start');

fs.writeFile('order.txt', 'aaa', (err) => {
    if(err) {
        throw err;
    }
    console.log('2. file saved');


});
console.log('3. end of script')