const { db } = require('../config/firebase');
const { sendWhatsAppMessage } = require('../services/whatsapp.service');
const { runRuleEngine } = require('../services/ruleEngine.service');

exports.processAutomation = async ({ userId, from, message }) => {
  const reply = await runRuleEngine(userId, from, message);
  if (!reply) return;

  await sendWhatsAppMessage(from, reply);
};