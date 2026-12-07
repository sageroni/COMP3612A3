import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import * as router from './scripts/galleries-router.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use('/static', express.static(path.join(__dirname, 'public')));

// Set up all four required routes
router.handleAllGalleries(app);
router.handleGalleriesByCountry(app);

const port = 8080;
app.listen(port, () => {
    console.log("Server running at port = " + port);
});