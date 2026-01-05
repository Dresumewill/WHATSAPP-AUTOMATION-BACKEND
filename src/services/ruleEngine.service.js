const { db } = require('../config/firebase');
const { isWithinBusinessHours } = require('../utils/businessHours');

exports.runRuleEngine = async (userId, from, message) => {
  const settings = await db.collection('users').doc(userId).get();
  if (!settings.exists) return null;

  const data = settings.data();
  if (!data.automation_enabled) return null;

  // Check business hours
  const hours = await isWithinBusinessHours(userId);
  if (!hours) return data.away_message;