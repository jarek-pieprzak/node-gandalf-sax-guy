'use strict';

// Local development only. On Netlify the files are static and /time is served
// by netlify/edge-functions/time.js.
const express = require('express');
const path = require('path');

const PORT = process.env.PORT || 3000;
const INDEX = path.join(__dirname, 'index.html');

express()
  .get('/time', (req, res) => res.set('Cache-Control', 'no-store').json({ now: Date.now() }))
  .use('/src', express.static(path.join(__dirname, 'src')))
  .get('/', (req, res) => res.sendFile(INDEX))
  .listen(PORT, () => console.log(`Listening on ${ PORT }`));
