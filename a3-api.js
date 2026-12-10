// Entry point for the API for this assignment. 
// This will create one entry point that helps paintings, artists, and galleries. 
import express from 'express';
import * as paintingsRouter from './scripts/paintings-router.mjs';
import * as artistRouter from './scripts/artist-router.mjs';
import * as galleriesRouter from './scripts/galleries-router.mjs';
import { jsonMessage } from './scripts/responses.mjs';

const app = express();

paintingsRouter.handleAllPaintings(app);
paintingsRouter.handlePaintingByID(app);
paintingsRouter.handlePaintingByGallery(app);
paintingsRouter.handlePaintingByArtistID(app);
paintingsRouter.handlePaintingInDateRange(app);
paintingsRouter.handlePaintingNameSearch(app);
paintingsRouter.handlePaintingByColourSearch(app);

artistRouter.handleAllArtists(app);
artistRouter.handleArtistByCountry(app);

galleriesRouter.handleAllGalleries(app);
galleriesRouter.handleGalleriesByCountry(app);

// Any other URL gets a JSON reply instead of Express's default HTML page
app.use((req, resp) => {
    resp.status(404).json(jsonMessage(`No API route matches ${req.path}`));
});

// The host will supply port; 8080 is used when running locally
const port = process.env.PORT || 8080;
app.listen(port, (error) => {
    if (error) throw error;
    console.log(`Server running at port ${port}`);
});