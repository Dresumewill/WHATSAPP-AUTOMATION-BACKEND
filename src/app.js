const express = require('express');
const bodyParser = require('body-parser');

const webhookRouter = require('./routes/webhook.routes');
const apiRouter = require('./routes/api.routes');

const app = express();

app.use(bodyParser.json());

app.use('/webhooks', webhookRouters);
app.use('/api', apiRouters);

app.get('/', (_, res) => {
    res.send('WhatsApp Automation Backend Live');
});

module.exports = app;
