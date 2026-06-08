</> JavaScript

const express = require('express');
const rcsRoutes = require('./routes/rcsRoutes');

const app = express();
app.use(express.json());

app.use('/', rcsRoutes);
 
module.exports = app;
