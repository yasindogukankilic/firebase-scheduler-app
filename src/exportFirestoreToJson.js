import admin from 'firebase-admin';
import fs from 'fs/promises';
import { readFile } from 'fs/promises';

const serviceAccount = JSON.parse(await readFile('./serviceAccountKey.json', 'utf8'));

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

async function getAllDocsWithSubcollections(ref) {
  const result = {};
  const snapshot = await ref.get();
  result.id = ref.id;
  result.data = snapshot.data();
  result.subcollections = {};

  const subcollections = await ref.listCollections();
  for (const sub of subcollections) {
    const subSnap = await sub.get();
    result.subcollections[sub.id] = subSnap.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  }

  return result;
}

async function exportAllCollections() {
  const collections = await db.listCollections();
  const exportData = {};

  for (const col of collections) {
    const docs = await col.get();
    exportData[col.id] = [];

    for (const doc of docs.docs) {
      const fullDoc = await getAllDocsWithSubcollections(doc.ref);
      exportData[col.id].push(fullDoc);
    }
  }

  await fs.writeFile('firestore_full_export.json', JSON.stringify(exportData, null, 2));
  console.log('🔄 Alt koleksiyonlarla tam export tamamlandı.');
}

exportAllCollections();