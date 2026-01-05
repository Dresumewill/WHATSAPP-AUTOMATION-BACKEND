const { db } = require('../config/firebase');
const { processAutomation } = require('./automation.controller');

exports.handleIncomingMessage = async (req, res) => {
  try {
    const { from, to, message } = req.body;

    if (!from || !to || !message) {
      return res.sendStatus(200);
    }

    // Find business whatsapp number
    const snap = await db
    .collection('whatsapp_numbers')
    .where('phone_number', '==', to)
    .limit(1)
    .get();

    if (snap.empty) return res.sendStatus(200);

    const businesss = snap.docs[0].data();
    const userId = businesss.user_id;

    // Process automation
    await processAutomation({ userId, from, message });

    res.sendStatus(200);
  } catch (error) {
    console.error( err);
    res.sendStatus(500);
  }
};
    