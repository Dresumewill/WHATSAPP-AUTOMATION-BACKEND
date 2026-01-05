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

  // First message (welcome)
  const contactRef = db.collection('contacts').doc(`${userId}_${from}`);
  const contact = await contactRef.get();

  if (!contact.exists) {
    await contactRef.set({
      user_id: userId,
      phone_number: from,
      created_at: new Date()
    });
    return data.welcome_message;
  }

  // Keyword rules
  const rulesSnap = await db
    .collection('automation_rules')
    .where('user_id', '==', userId)
    .where('rule_type', '==', 'keyword')
    .get();

  const text = message.toLowerCase();

  for (const doc of rulesSnap.docs) {
    const rule = doc.data();
    for (const keyword of rule.keywords) {
      if (text.includes(keyword.toLowerCase())) {
        return rule.reply_text;
      }
    }
  }

  return null;
};