# COMP 3612 Assignment 3: Art API

A REST API that returns JSON data about paintings, artists and galleries. Built with Node.js and Express.
**Live API:** https://comp3612a3.onrender.com/api/paintings

> The app is being hosted on a free tier that will sleep when idle, so the first request may take a minute.

## Built with

- Node.js (ES modules)
- Express 5
- JSON files as the data source
- Render for hosting

## Routes

| Route | Returns |
| --- | --- |
| `/api/paintings` | All paintings |
| `/api/painting/:id` | The painting with this id |
| `/api/painting/gallery/:id` | Paintings in this gallery |
| `/api/painting/artist/:id` | Paintings by this artist |
| `/api/painting/year/:min/:max` | Paintings made from min to max, inclusive |
| `/api/painting/title/:text` | Paintings whose title contains the text |
| `/api/painting/color/:name` | Paintings with a dominant color of this name |
| `/api/artists` | All artists |
| `/api/artists/:country` | Artists from this country |
| `/api/galleries` | All galleries |
| `/api/galleries/:country` | Galleries in this country |

Text searches ignore case. When nothing matches, the response is a message like:

```json
{ "message": "No painting found with id 43374534856" }
```

## Test links

- All paintings: [/api/paintings](https://comp3612a3.onrender.com/api/paintings)
- Painting by id: [/api/painting/433](https://comp3612a3.onrender.com/api/painting/433)
- Unknown painting id: [/api/painting/43374534856](https://comp3612a3.onrender.com/api/painting/43374534856)
- Paintings in a gallery: [/api/painting/gallery/7](https://comp3612a3.onrender.com/api/painting/gallery/7)
- Unknown gallery id: [/api/painting/gallery/43374534856](https://comp3612a3.onrender.com/api/painting/gallery/43374534856)
- Paintings by an artist: [/api/painting/artist/106](https://comp3612a3.onrender.com/api/painting/artist/106)
- Unknown artist id: [/api/painting/artist/43374534856](https://comp3612a3.onrender.com/api/painting/artist/43374534856)
- Paintings in a year range: [/api/painting/year/1850/1900](https://comp3612a3.onrender.com/api/painting/year/1850/1900)
- Empty year range: [/api/painting/year/2200/2400](https://comp3612a3.onrender.com/api/painting/year/2200/2400)
- Title search: [/api/painting/title/self](https://comp3612a3.onrender.com/api/painting/title/self)
- Title search with no results: [/api/painting/title/dfjkghdfkgh](https://comp3612a3.onrender.com/api/painting/title/dfjkghdfkgh)
- Color search: [/api/painting/color/NAPA](https://comp3612a3.onrender.com/api/painting/color/NAPA)
- Color name with a space: [/api/painting/color/coffee%20bean](https://comp3612a3.onrender.com/api/painting/color/coffee%20bean)
- Unknown color: [/api/painting/color/kcvhvxchbkcj](https://comp3612a3.onrender.com/api/painting/color/kcvhvxchbkcj)

### Artists

- All artists: [/api/artists](https://comp3612a3.onrender.com/api/artists)
- Artists by country: [/api/artists/Netherlands](https://comp3612a3.onrender.com/api/artists/Netherlands)
- Unknown country: [/api/artists/sdfjjsdf](https://comp3612a3.onrender.com/api/artists/sdfjjsdf)

### Galleries

- All galleries: [/api/galleries](https://comp3612a3.onrender.com/api/galleries)
- Galleries by country: [/api/galleries/france](https://comp3612a3.onrender.com/api/galleries/france)
- Unknown country: [/api/galleries/kcvhvxchbkcj](https://comp3612a3.onrender.com/api/galleries/kcvhvxchbkcj)

## Run locally
This will require Node.js 20 or newer.

```bash
git clone https://github.com/sageroni/COMP3612A3.git
cd COMP3612A3
npm install
npm start
```

Then open http://localhost:8080/api/paintings.

## Project structure

```
a3-api.js                 server entry point
data/                     JSON data files
scripts/data-provider.mjs  loads the data
scripts/responses.mjs      shared response helpers
scripts/*-router.mjs       route handlers
```