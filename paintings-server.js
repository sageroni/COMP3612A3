import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import * as router from './scripts/paintings-router.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use('/static', express.static(path.join(__dirname, 'public')));

//setting up the required routes
router.handleAllPaintings(app);
router.handlePaintingByID(app);
router.handlePaintingByGallery(app);
router.handlePaintingByArtistID(app);
router.handlePaintingInDateRange(app);
router.handlePaintingByID(app);
router.handlePaintingNameSearch(app);
router.handlePaintingByColourSearch(app);

const port = 8080;
app.listen(port, () => {
    console.log("Server running at port = " + port);
});