// functions/queue-utils.js
const crypto = require('crypto');

function makeDedupeKey({
  campaignType,
  serviceId,
  customerId,
  step = '',
}) {
  const raw = `${campaignType}|${serviceId}|${customerId}|${step}`;
  return crypto.createHash('sha256').update(raw).digest('hex').slice(0, 40);
}

/** Exponential backoff (saniye) – üst sınır 24 saat */
function nextDelaySeconds(retryCount) {
  const base = Math.pow(2, Math.max(0, retryCount)) * 60; // 1,2,4,8… dakika
  return Math.min(base, 24 * 60 * 60);
}

module.exports = { makeDedupeKey, nextDelaySeconds };
