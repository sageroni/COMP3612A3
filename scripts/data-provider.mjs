//reading all three json files at once.
import { readFile } from 'fs/promises';

const readData = async (filename) => {
    const jsonPath = new URL(`../data/${filename}`, import.meta.url);
    return JSON.parse(await readFile(jsonPath, 'utf8'));
};

const [artists, galleries, paintings] = await Promise.all(
    ['artists.json', 'galleries.json', 'paintings-nested.json'].map(readData)
);

export { artists, galleries, paintings };