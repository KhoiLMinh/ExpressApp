require('dotenv').config();
const express = require('express');
const path = require('path');
const configViewsEngine = require('./config/viewsEngine');

const app = express();
const port = process.env.PORT || 8080;
const hostname = process.env.HOSTNAME || 'localhost';


//config template engine
configViewsEngine(app);

app.listen(port, hostname, () => {
    console.log(`Server is running at http://${hostname}:${port}`);
})