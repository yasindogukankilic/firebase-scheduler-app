require('dotenv').config(); // .env dosyasını okumak için

const { SESv2Client, GetAccountCommand } = require('@aws-sdk/client-sesv2');

async function test() {
  const client = new SESv2Client({
    region: process.env.AWS_REGION,
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    },
  });

  try {
    const res = await client.send(new GetAccountCommand({}));
    console.log('✅ Connected to SES:', res);
  } catch (e) {
    console.error('❌ Failed:', e.message);
  }
}

test();
