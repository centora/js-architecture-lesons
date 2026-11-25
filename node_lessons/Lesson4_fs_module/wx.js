import { writeFile } from 'node:fs/promises';

async function createOnce(fileName, content) {
    try{
        await writeFile(fileName, content, {flag: 'wx'});
        return `${fileName} created`;
    } catch(err) {
        if(err.code === 'EEXIST') {
            return `${fileName} already exists, nothing changed`;
        }
        throw err;
    }
}

console.log(await createOnce('config.json', '{}'));
console.log(await createOnce('config.json', '{debug: true}'));