// functions/renderer.js

/**
 * Basit placeholder değişimi:
 * map içindeki anahtarların *tam* karşılığı olan {{KEY}} yerlerini değiştirir.
 * keys hem "{{KEY}}" formatında, hem "KEY" düz adıyla gelebilir; ikisini de destekliyoruz.
 */
function replacePlaceholders(html, map = {}) {
  let out = String(html || '');

  for (const [rawKey, value] of Object.entries(map)) {
    const val = value == null ? '' : String(value);

    // Kullanıcı bazen anahtarı {{AI_*}} şeklinde, bazen AI_* düz isimle gönderebilir.
    const keyNoBraces = rawKey.replace(/^\{\{\s*/, '').replace(/\s*\}\}$/, '');
    const withBraces = `{{${keyNoBraces}}}`;

    // Global replace
    out = out.split(withBraces).join(val);
    out = out.split(rawKey).join(val);
  }

  return out;
}

/**
 * Nihai render.
 * - finalHtml varsa onu kullanır → placeholders uygular.
 * - yoksa templateHtml + placeholders.
 */
function renderEmail({ templateHtml, finalHtml, placeholders }) {
  const html = finalHtml || templateHtml || '';
  return replacePlaceholders(html, placeholders);
}

module.exports = { renderEmail, replacePlaceholders };
