// templates/index.js - Tüm template'leri tek noktadan export et
import { 
  konserEtkinligiTemplate, 
  konserDefaultValues,
  konserAiData,
  alternativeKonserAiData
} from './konserTemplate';

import { 
  yemekFestivaliTemplate, 
  yemekDefaultValues,
  yemekAiData,
  alternativeYemekAiData
} from './yemekTemplate';

import { 
  workshopEgitimiTemplate, 
  workshopDefaultValues,
  workshopAiData,
  alternativeWorkshopAiData
} from './workshopTemplate';

import { 
  sanatSergisiTemplate, 
  sanatDefaultValues,
  sanatAiData,
  alternativeSanatAiData
} from './sanatTemplate';

import { 
  sporSezonuTemplate, 
  sporDefaultValues,
  sporAiData
} from './sporTemplate';

import { 
  travelerNotesTemplate, 
  travelerDefaultValues,
  travelerAiData
} from './travelTemplate';

import { 
  yogaEtkinligiTemplate, 
  yogaDefaultValues,
  yogaAiData
} from './yogaTemplate';

import { 
  seramikAtOlyesiTemplate, 
  defaultValues as seramikDefaultValues,
  // seramikAiData - Bu template'de ayrı AI data yok, defaultValues kullanılır
} from './seramikTemplate';

// Eski template'ler (legacy - henüz migrate edilmemiş)
import { exampleEmailBlocks } from '../../data/emailBlocks';

// Template helper fonksiyonu - placeholder'ları default değerlerle doldur
const fillPlaceholders = (template, defaultValues, customValues = {}) => {
  return template.map(block => ({
    ...block,
    html: block.html.replace(/\{\{([^}]+)\}\}/g, (match, key) => {
      const placeholder = `{{${key}}}`;
      return customValues[placeholder] || defaultValues[placeholder] || match;
    })
  }));
};

// Template metadata'sı
const templateMetadata = {
  'Konser Etkinliği': {
    template: konserEtkinligiTemplate,
    defaultValues: konserDefaultValues,
    aiExamples: konserAiData,
    alternatives: alternativeKonserAiData,
    category: '🎵 Müzik/Konser',
    description: 'Rock, pop, jazz konserleri için ideal'
  },
  'Yemek Festivali': {
    template: yemekFestivaliTemplate,
    defaultValues: yemekDefaultValues,
    aiExamples: yemekAiData,
    alternatives: alternativeYemekAiData,
    category: '🍽️ Gastronomi/Festival',
    description: 'Food festival, gastronomi etkinlikleri'
  },
  'Workshop Eğitimi': {
    template: workshopEgitimiTemplate,
    defaultValues: workshopDefaultValues,
    aiExamples: workshopAiData,
    alternatives: alternativeWorkshopAiData,
    category: '📚 Eğitim/Kurs',
    description: 'Online/offline workshop ve kurslar'
  },
  'Sanat Sergisi': {
    template: sanatSergisiTemplate,
    defaultValues: sanatDefaultValues,
    aiExamples: sanatAiData,
    alternatives: alternativeSanatAiData,
    category: '🎨 Sanat/Kültür',
    description: 'Galeri sergileri, kültür etkinlikleri'
  },
  'Spor Sezonu': {
    template: sporSezonuTemplate,
    defaultValues: sporDefaultValues,
    aiExamples: sporAiData,
    alternatives: null, // Bu template'de alternatifleri yok
    category: '⚽ Spor/Etkinlik',
    description: 'Spor etkinlikleri ve turnuvalar'
  },
  'Traveler Notes': {
    template: travelerNotesTemplate,
    defaultValues: travelerDefaultValues,
    aiExamples: travelerAiData,
    alternatives: null, // Bu template'de alternatifleri yok
    category: '✈️ Seyahat/Ürün',
    description: 'Seyahat ürünleri ve hizmetleri'
  },
  'Yoga Etkinliği': {
    template: yogaEtkinligiTemplate,
    defaultValues: yogaDefaultValues,
    aiExamples: yogaAiData,
    alternatives: null, // Bu template'de alternatifleri yok
    category: '🧘‍♀️ Yoga/Wellness',
    description: 'Yoga dersleri ve wellness'
  },
  'Seramik Atölyesi': {
    template: seramikAtOlyesiTemplate,
    defaultValues: seramikDefaultValues,
    aiExamples: seramikDefaultValues, // Bu template'de AI data ayrı değil
    alternatives: null, // Bu template'de alternatifleri yok
    category: '🎨 Atölye/Workshop',
    description: 'Geleneksel seramik atölyesi'
  }
};

// Legacy template'ler (eski sistem)
const legacyTemplateGroups = {
  // Artık tüm template'ler yeni sisteme migrate edildi!
  // Legacy sistem boş bırakıldı
};

// Ana template provider fonksiyonu
export const getTemplateBlocks = (templateName, customValues = {}) => {
  // Yeni template sistemi
  if (templateMetadata[templateName]) {
    const metadata = templateMetadata[templateName];
    return fillPlaceholders(
      metadata.template, 
      metadata.defaultValues, 
      customValues
    );
  }
  
  // Legacy template sistemi
  if (legacyTemplateGroups[templateName]) {
    return legacyTemplateGroups[templateName].blocks;
  }
  
  console.warn(`Template bulunamadı: ${templateName}`);
  return [];
};

// Template listesini getir (hem yeni hem eski)
export const getAllTemplates = () => {
  const newTemplates = Object.keys(templateMetadata).map(name => ({
    name,
    ...templateMetadata[name],
    isNew: true,
    blockCount: templateMetadata[name].template.length
  }));
  
  const legacyTemplates = Object.keys(legacyTemplateGroups).map(name => ({
    name,
    category: legacyTemplateGroups[name].category,
    description: legacyTemplateGroups[name].description,
    blockCount: legacyTemplateGroups[name].blocks.length,
    isLegacy: true
  }));
  
  return [...newTemplates, ...legacyTemplates];
};

// Template kategorilerini getir
export const getTemplatesByCategory = () => {
  const templates = getAllTemplates();
  const categorized = {};
  
  templates.forEach(template => {
    const category = template.category.split(' ')[1]; // Emoji'yi çıkar
    if (!categorized[category]) {
      categorized[category] = [];
    }
    categorized[category].push(template);
  });
  
  return categorized;
};

// AI alternatifleri getir
export const getTemplateAlternatives = (templateName) => {
  if (templateMetadata[templateName]?.alternatives) {
    return templateMetadata[templateName].alternatives;
  }
  return null;
};

// Template'i özelleştir (AI/Firebase değerleriyle)
export const customizeTemplate = (templateName, customizations = {}) => {
  if (!templateMetadata[templateName]) {
    console.warn(`Template özelleştirilemez: ${templateName}`);
    return getTemplateBlocks(templateName);
  }
  
  const metadata = templateMetadata[templateName];
  const mergedValues = {
    ...metadata.defaultValues,
    ...customizations
  };
  
  return fillPlaceholders(metadata.template, mergedValues);
};

// Export all
export {
  templateMetadata,
  legacyTemplateGroups,
  fillPlaceholders
};
