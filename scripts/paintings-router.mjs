import { paintings } from './data-provider.mjs';
import { jsonMessage, sendMatches } from './responses.mjs';

// /api/paintings - all paintings
const handleAllPaintings = (app) => {
    app.get('/api/paintings', (req, resp) => {
        resp.json(paintings);
    });
};

// /api/painting/id - the single painting with this paintingID
const handlePaintingByID = (app) => {
    app.get('/api/painting/:id', (req, resp) => {
        // paintingID is a number in the data, while URL parameters are strings
        const id = Number(req.params.id);
        const painting = paintings.find(p => p.paintingID === id);
        resp.json(painting ?? jsonMessage(`No painting found with id ${req.params.id}`));
    });
};

// /api/painting/gallery/id - paintings held by this gallery
const handlePaintingByGallery = (app) => {
    app.get('/api/painting/gallery/:id', (req, resp) => {
        const id = Number(req.params.id);
        const matches = paintings.filter(p => p.gallery.galleryID === id);
        sendMatches(resp, matches, `No paintings found for gallery id ${req.params.id}`);
    });
};

// /api/painting/artist/id - paintings by this artist
const handlePaintingByArtistID = (app) => {
    app.get('/api/painting/artist/:id', (req, resp) => {
        const id = Number(req.params.id);
        const matches = paintings.filter(p => p.artist.artistID === id);
        sendMatches(resp, matches, `No paintings found for artist id ${req.params.id}`);
    });
};

// /api/painting/year/min/max - paintings made from min to max (inclusive)
const handlePaintingInDateRange = (app) => {
    app.get('/api/painting/year/:min/:max', (req, resp) => {
        const { min, max } = req.params;
        const matches = paintings.filter(p =>
            p.yearOfWork >= Number(min) && p.yearOfWork <= Number(max));
        sendMatches(resp, matches, `No paintings found between ${min} and ${max}`);
    });
};

// /api/painting/title/text - paintings whose title contains the text (case-insensitive)
const handlePaintingNameSearch = (app) => {
    app.get('/api/painting/title/:text', (req, resp) => {
        const text = req.params.text.toLowerCase();
        const matches = paintings.filter(p => p.title.toLowerCase().includes(text));
        sendMatches(resp, matches, `No paintings found with ${req.params.text} in the title`);
    });
};

// /api/painting/color/name - paintings with a dominant color of this name (case-insensitive)
const handlePaintingByColourSearch = (app) => {
    app.get('/api/painting/color/:name', (req, resp) => {
        const name = req.params.name.toLowerCase();
        const matches = paintings.filter(p =>
            p.details.annotation.dominantColors.some(c => c.name.toLowerCase() === name));
        sendMatches(resp, matches, `No paintings found with the color ${req.params.name}`);
    });
};

export {
    handleAllPaintings,
    handlePaintingByID,
    handlePaintingByGallery,
    handlePaintingByArtistID,
    handlePaintingInDateRange,
    handlePaintingNameSearch,
    handlePaintingByColourSearch
};