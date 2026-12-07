import { artists } from './artist-data-provider.mjs';

const jsonMessage = (msg) => {
    return { message: msg };
};

// /api/artists - Returns JSON for all artists
const handleAllArtists = (app) => {
    app.get('/api/artists', (req, resp) => {
        resp.json(artists);
    });
};

// /api/artists/nationality/value - Case-insensitive match on Nationality
const handleArtistByCountry = (app) => {
    app.get('/api/artists/nationality/:value', (req, resp) => {
        const nationality = req.params.value.toLowerCase();
        const matches = artists.filter(obj => obj.Nationality.toLowerCase() === nationality);
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No artists found with nationality ${req.params.value}`));
        }
    });
};
export { 
    handleAllArtists, 
    handleArtistByCountry
};