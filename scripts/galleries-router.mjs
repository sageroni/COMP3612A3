import { galleries } from './data-provider.mjs';
import { sendMatches } from './responses.mjs';

// /api/galleries - all galleries
const handleAllGalleries = (app) => {
    app.get('/api/galleries', (req, resp) => {
        resp.json(galleries);
    });
};

// /api/galleries/country - galleries in a country (case-insensitive match on GalleryCountry)
const handleGalleriesByCountry = (app) => {
    app.get('/api/galleries/:country', (req, resp) => {
        const country = req.params.country.toLowerCase();
        const matches = galleries.filter(g => g.GalleryCountry.toLowerCase() === country);
        sendMatches(resp, matches, `No galleries found for country ${req.params.country}`);
    });
};

export { handleAllGalleries, handleGalleriesByCountry };