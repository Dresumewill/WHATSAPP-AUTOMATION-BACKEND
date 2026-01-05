const axios = require('axios');

exports.sendWhatsAppMessage = async (to, text) => {
  await axios.post(
    process.env.WHATSAPP_API_URL,
    {
      to,
      type: 'text',
      text: { body: text }
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.WHATSAPP_API_KEY}`
      }
    }
  );
};
