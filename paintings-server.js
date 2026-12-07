import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import * as router from './scripts/artist-router.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use('/static', express.static(path.join(__dirname, 'public')));

//set up the two required routes
router.handleAllArtists(app);
router.handleNationalitySearch(app);

const port = 8080;
app.listen(port, () => {
    console.log("Server running at port = " + port);
});