const { db } = require('../config/firebase');
const { processAutomation } = require('./automation.controller');

exports.handleIncomingMessage = async (req, res) => {
  try {
    const { from, to, message } = req.body;

    if (!from || !to || !message) {
      return res.sendStatus(200);
    }