import { readFile } from 'fs/promises';

const filename = process.env.DATAFILE;
const jsonPath = new URL('../data/' + filename, import.meta.url);
const encoding = 'utf8';

let galleries;

try {
    const jsonData = await readFile(jsonPath, encoding);
    galleries = JSON.parse(jsonData);
} catch {
    console.log('error reading json file');
}

export { galleries };