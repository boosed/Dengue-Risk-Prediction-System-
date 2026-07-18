import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const TEXTLK_API_URL = 'https://app.text.lk/api/v3/sms/send';

export async function sendAlert(toPhone, districtName, riskLevel) {
  try {
    const response = await axios.post(
      TEXTLK_API_URL,
      {
        recipient: toPhone,          // e.g. "94712345678" - no "+" prefix
        sender_id: 'TextLKDemo',     // free demo sender ID while testing
        type: 'plain',
        message: `Dengue Alert: ${districtName} is now at ${riskLevel} risk. Please take precautions - remove standing water and use mosquito protection.`,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.TEXTLK_API_KEY}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
      }
    );

    console.log(`SMS sent to ${toPhone}:`, response.data.message);
    return true;
  } catch (err) {
    console.error(`Failed to send SMS to ${toPhone}:`, err.response?.data || err.message);
    return false;
  }
}