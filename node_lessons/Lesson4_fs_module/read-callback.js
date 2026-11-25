import fs from "node:fs";

fs.readFile('message.txt', 'utf8', (err, data) => {
    if(err) {
        console.error('Cannot read file: ', err.message);
        return;
    }
    console.log('callback:', data);
})