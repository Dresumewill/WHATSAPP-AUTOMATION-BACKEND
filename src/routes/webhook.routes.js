const express = require('express');
const router = express.Router();
const { handleIncomingMessage } = require('../controllers/webhook.controller');

router.post('/whatsapp', handleIncomingMessage);

module.exports = router;
