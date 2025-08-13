/* ------------------------------------------------------------------ */
/*  firebaseHelpers.js                                                */
/* ------------------------------------------------------------------ */
import {
  doc,
  getDoc,
  updateDoc,
  addDoc,
  deleteDoc,
  collection,
  query,
  onSnapshot,
  serverTimestamp,
  getDocs,
} from 'firebase/firestore';
import {
  ref,
  uploadBytesResumable,
  getDownloadURL,
} from 'firebase/storage';
import { db, storage } from '../firebase';

/* ------------------------------------------------------------------ */
/*  ORGANIZATION                                                      */
/* ------------------------------------------------------------------ */
export const getOrg    = (orgId)      => getDoc(doc(db, 'organizations', orgId));
export const updateOrg = (orgId, data) => updateDoc(doc(db, 'organizations', orgId), data);

/* ------------------------------------------------------------------ */
/*  SERVICES  –  organizations/{orgId}/services/{serviceId}           */
/* ------------------------------------------------------------------ */

/* Listeyi tek seferlik getirir */
export const getServices = async (orgId) => {
  const snap = await getDocs(collection(db, 'organizations', orgId, 'services'));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

/* Gerçek-zamanlı dinleme */
export const listenServices = (orgId, cb) =>
  onSnapshot(
    query(collection(db, 'organizations', orgId, 'services')),
    (snap) => cb(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
  );

/* Yeni hizmet ekle */
export const addService = (orgId, data) =>
  addDoc(collection(db, 'organizations', orgId, 'services'), {
    ...data,
    createdAt: serverTimestamp(),
  });

/* Hizmet güncelle */
export const updateService = (orgId, serviceId, data) =>
  updateDoc(doc(db, 'organizations', orgId, 'services', serviceId), data);

/* Hizmet sil */
export const deleteService = (orgId, serviceId) =>
  deleteDoc(doc(db, 'organizations', orgId, 'services', serviceId));

/* ------------------------------------------------------------------ */
/*  BRANCHES  –  organizations/{orgId}/branches                       */
/* ------------------------------------------------------------------ */
export const listenBranches = (orgId, cb) =>
  onSnapshot(
    query(collection(db, 'organizations', orgId, 'branches')),
    (snap) => cb(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
  );

export const addBranch = (orgId, data) =>
  addDoc(collection(db, 'organizations', orgId, 'branches'), {
    ...data,
    createdAt: serverTimestamp(),
  });

export const updateBranch = (orgId, id, data) =>
  updateDoc(doc(db, 'organizations', orgId, 'branches', id), data);

export const deleteBranch = (orgId, id) =>
  deleteDoc(doc(db, 'organizations', orgId, 'branches', id));

/* ------------------------------------------------------------------ */
/*  BRANCH » ARTISTS  –  …/branches/{branchId}/artists                */
/* ------------------------------------------------------------------ */
export const listenBranchArtists = (orgId, branchId, cb) => {
  const q = query(collection(db, 'organizations', orgId, 'branches', branchId, 'artists'));
  return onSnapshot(q, (snap) =>
    cb(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
  );
};

export const addBranchArtist = (orgId, branchId, data) =>
  addDoc(
    collection(db, 'organizations', orgId, 'branches', branchId, 'artists'),
    { ...data, createdAt: serverTimestamp() }
  );

export const updateBranchArtist = (orgId, branchId, artistId, data) =>
  updateDoc(
    doc(db, 'organizations', orgId, 'branches', branchId, 'artists', artistId),
    data
  );

export const deleteBranchArtist = (orgId, branchId, artistId) =>
  deleteDoc(
    doc(db, 'organizations', orgId, 'branches', branchId, 'artists', artistId)
  );


/* ------------------------------------------------------------------ */
/*  STORAGE UPLOAD  –  profil / kapak / hizmet medyası vs.            */
/* ------------------------------------------------------------------ */
/**
 * @param {string}   orgId       Organization ID
 * @param {File}     file        image/* veya video/*
 * @param {string}   prefix      Dosya adı prefix'i (örn. 'profilePhoto', 'service_image')
 * @param {(number)=>void=} onProgress 0-100 arası geri bildirim
 * @returns {Promise<string>} downloadURL
 */
export const uploadOrgImage = (orgId, file, prefix, onProgress) =>
  new Promise((resolve, reject) => {
    const ext  = file.name.split('.').pop();
    const path = `organizations/${orgId}/${prefix}_${Date.now()}.${ext}`;

    const storageRef = ref(storage, path);
    const task       = uploadBytesResumable(storageRef, file);

    task.on(
      'state_changed',
      (snap) => {
        if (onProgress) {
          const pct = Math.round((snap.bytesTransferred / snap.totalBytes) * 100);
          onProgress(pct);
        }
      },
      reject,                                // hata
      async () => resolve(await getDownloadURL(task.snapshot.ref)) // tamam
    );
  });
