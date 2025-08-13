/****************************************************************
 *  Inline-loader (raw) ile ŞABLON YÜKLEYİCİ
 ****************************************************************/

import templatesMeta from './templates.json';
import storageData from './placeholders/storage.json'; // {STORAGE_IMAGE_n} eşleştirmeleri

/* -------------------------------------------------------------
 *  HTML’i inline-loader ile al
 * ----------------------------------------------------------- */
function importHtmlRaw(file) {
  // eslint-disable-next-line import/no-webpack-loader-syntax
  return require(`!!raw-loader!./blocks/${file}`).default;
}

/* Bellek önbelleği */
const htmlCache = Object.create(null);

/* ----------------------------------------------------------- */
export function getTemplateMeta() {
  return templatesMeta.map(({ id, name, category, description }) => ({
    id, name, category, description,
  }));
}

/* -------------------------------------------------------------
 *  Yardımcılar
 * ----------------------------------------------------------- */
function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * {{ KEY }} veya {{KEY}} biçimlerini değere çevirir.
 * key parametresi "AI_TITLE" ya da "{{AI_TITLE}}" olabilir.
 */
function replaceDoubleBrace(html, key, value) {
  const bare = String(key).replace(/^\{\{\s*|\s*\}\}$/g, '');   // "AI_TITLE"
  const pattern = new RegExp(`\\{\\{\\s*${escapeRegExp(bare)}\\s*\\}\\}`, 'g');
  return html.replace(pattern, String(value));
}

/**
 * { KEY } veya {KEY} biçimlerini değere çevirir.
 * key parametresi "STORAGE_IMAGE_1" ya da "{STORAGE_IMAGE_1}" olabilir.
 */
function replaceSingleBrace(html, key, value) {
  const bare = String(key).replace(/^\{\s*|\s*\}$/g, '');       // "STORAGE_IMAGE_1"
  const pattern = new RegExp(`\\{\\s*${escapeRegExp(bare)}\\s*\\}`, 'g');
  return html.replace(pattern, String(value));
}

/* ----------------------------------------------------------- */
export function compileTemplate(id, values = {}, opts = {}) {
  const { cleanup = false } = opts;

  const meta = templatesMeta.find(t => t.id === id);
  if (!meta) throw new Error(`templates.json içinde “${id}” yok`);

  if (!htmlCache[id]) htmlCache[id] = importHtmlRaw(meta.file);
  let html = htmlCache[id];

  /* 1) values ile gelen AI ve diğer {{…}} placeholder'larını değiştir
        - "AI_TITLE" ya da "{{AI_TITLE}}" fark etmeksizin yakala
  */
  for (const [ph, val] of Object.entries(values)) {
    if (val == null) continue;

    // Önce {{KEY}} kalıbını hedef al
    html = replaceDoubleBrace(html, ph, val);

    // Ek olarak, yanlış yazımlara karşı doğrudan düz metin ("AI_TITLE") geçmişse
    // kalan "{{Değer}}" bug'ını yaratmamak için düz metni değiştirmeyelim.
    // Ancak bazı şablonlarda düz metin placeholder kullanımı varsa, isteğe bağlı:
    // html = html.replace(new RegExp(`\\b${escapeRegExp(ph)}\\b`, 'g'), String(val));
  }

  /* 2) storage.json’daki {STORAGE_IMAGE_n} placeholder’larını değiştir
        - "STORAGE_IMAGE_1" ya da "{STORAGE_IMAGE_1}" fark etmeksizin yakala
  */
  for (const [ph, val] of Object.entries(storageData)) {
    html = replaceSingleBrace(html, ph, val);
  }

  /* 3) İstenirse doldurulamayan placeholder’ları temizle */
  if (cleanup) {
    // Kalan {{ ... }} lar
    html = html.replace(/\{\{\s*[A-Z0-9_]+\s*\}\}/g, '');
    // Kalan { ... } lar (STORAGE veya servis ikonları vb.)
    html = html.replace(/\{\s*[A-Z0-9_]+\s*\}/g, '');
  }

  /* 4) Bloklara böl */
  const parts  = html.split(/<!--\s*-{3}\s*([^-]+?)\s*-{3}\s*-->/g);
  const blocks = [];
  for (let i = 1; i < parts.length; i += 2) {
    blocks.push({ name: parts[i].trim(), html: parts[i + 1].trim() });
  }
  if (!blocks.length) blocks.push({ name: 'body', html });

  return blocks;
}
