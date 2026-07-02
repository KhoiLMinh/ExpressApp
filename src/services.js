require('dotenv').config();

const express = require('express');
const configViewsEngine = require('./configs/viewsEngine');
const webRoutes = require('./routers/web');

const app = express();

const port = process.env.PORT || 8080;
const hostname = process.env.HOSTNAME;

configViewsEngine(app);

app.use('/', webRoutes);

app.listen(port, hostname, () => {
    console.log(`Server is running at http://${hostname}:${port}`);
});