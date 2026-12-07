import { readFile } from 'fs/promises';

const filename = process.env.DATAFILE;
const jsonPath = new URL('../data/' + filename, import.meta.url);
const encoding = 'utf8';

let artists;

try {
    const jsonData = await readFile(jsonPath, encoding);
    artists = JSON.parse(jsonData);
} catch {
    console.log('error reading json file');
}

export { artists };