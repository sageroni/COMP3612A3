import { galleries } from './galleries-data-provider.mjs';

const jsonMessage = (msg) => {
    return { message: msg };
};

// /api/galleries - Returns JSON for all galleries
const handleAllGalleries = (app) => {
    app.get('/api/galleries', (req, resp) => {
        resp.json(galleries);
    });
};

// /api/galleries/nationality/value - Case-insensitive match on the country where a gallery may be located
const handleGalleriesByCountry = (app) => {
    app.get('/api/galleries/nationality/:value', (req, resp) => {
        const galleryCountry = req.params.value.toLowerCase();
        const matches = galleries.filter(obj => obj.GalleryCountry.toLowerCase() === galleryCountry);
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No galleries found in the country ${req.params.value}`));
        }
    });
};

export { 
    handleAllGalleries, 
    handleGalleriesByCountry
};