// functions/ses.js
const { SESClient, SendEmailCommand } = require('@aws-sdk/client-ses');

const ses = new SESClient({
  region: process.env.AWS_REGION || 'eu-central-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
  },
});

/**
 * AWS SES ile HTML e‑posta gönder.
 * @returns {Promise<{messageId: string}>}
 */
async function sendWithSES({
  to,
  subject,
  html,
  source,
  replyTo,
}) {
  const cmd = new SendEmailCommand({
    Destination: { ToAddresses: [to] },
    Source: source,
    ReplyToAddresses: replyTo ? [replyTo] : undefined,
    Message: {
      Subject: { Data: subject, Charset: 'UTF-8' },
      Body: { Html: { Data: html, Charset: 'UTF-8' } },
    },
  });

  const out = await ses.send(cmd);
  return { messageId: out.MessageId };
}

module.exports = { sendWithSES };
