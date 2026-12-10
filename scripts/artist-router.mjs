import { artists } from './data-provider.mjs';
import { sendMatches } from './responses.mjs';

// /api/artists - all artists
const handleAllArtists = (app) => {
    app.get('/api/artists', (req, resp) => {
        resp.json(artists);
    });
};

// /api/artists/country - artists from a country (case-insensitive match on Nationality)
const handleArtistByCountry = (app) => {
    app.get('/api/artists/:country', (req, resp) => {
        const country = req.params.country.toLowerCase();
        const matches = artists.filter(a => a.Nationality.toLowerCase() === country);
        sendMatches(resp, matches, `No artists found for country ${req.params.country}`);
    });
};

export { handleAllArtists, handleArtistByCountry };