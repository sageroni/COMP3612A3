import { paintings } from './paintings-data-provider.mjs';

const jsonMessage = (msg) => {
    return { message: msg };
};

// /api/paintings - Returns JSON for all galleries
const handleAllPaintings = (app) => {
    app.get('/api/paintings', (req, resp) => {
        resp.json(paintings);
    });
};

// /api/paintings/id - Return JSON for single Painting with the supplied PaintingID
const handlePaintingByID = (app) => {
    app.get('/api/painting/:id', (req, resp) => {
        const idToFind = req.params.id;
        const matches = paintings.filter(obj => idToFind === obj.paintingID);
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`Painting ID ${idToFind} not found`));
        }
    });
};

// /api/paintings/artist/id - Return JSON for single Painting if the ArtistID matches an axisting artist's ID
const handlePaintingByArtistID = (app) => {
    app.get('/api/painting/:id', (req, resp) => {
        const idToFind = req.params.id;
        const matches = paintings.filter(obj => idToFind === obj.paintingID);
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`Painting ID ${idToFind} not found`));
        }
    });
};

const handlePaintingByGallery = (app) => {
};

const handlePaintingInDateRange = (app) => {
};

const handlePaintingNameSearch = (app) => {
};

const handlePaintingByColourSearch = (app) => {
};

export { 
    handleAllPaintings, 
    handlePaintingByID,
    handlePaintingByArtistID,
    handlePaintingByGallery,
    handlePaintingInDateRange,
    handlePaintingNameSearch,
    handlePaintingByColourSearch
};