import { getStorage, ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { v4 as uuidv4 } from 'uuid';
import { useState } from 'react';

export const useMediaUpload = (initial = null, multiple = false, eventId = null) => {
  const [media, setMedia] = useState(initial);
  const storage = getStorage();

  const uploadFileToStorage = async (file, pathPrefix) => {
    const id = uuidv4();
    const ext = file.name.split('.').pop();
    const storageRef = ref(storage, `${pathPrefix}/${id}.${ext}`);

    await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(storageRef);

    return {
      id,
      url: downloadURL,
      type: file.type.startsWith('video/') ? 'video' : 'image',
      name: file.name,
      storagePath: storageRef.fullPath,
    };
  };

  const handleUpload = async (e) => {
    const files = Array.from(e.target.files);
    const validFiles = files.filter(file =>
      file.type.startsWith('image/') || file.type.startsWith('video/')
    );

    const pathPrefix = `events/${eventId || 'temp'}/media`;

    const uploads = await Promise.all(
      validFiles.map(file => uploadFileToStorage(file, pathPrefix))
    );

    const updated = multiple ? [...(media || []), ...uploads] : uploads[0];
    setMedia(updated);
  };

  const handleRemove = async (id = null) => {
    if (multiple && id) {
      const toRemove = media.find((item) => item.id === id);
      if (toRemove?.storagePath) {
        await deleteObject(ref(storage, toRemove.storagePath));
      }
      setMedia(prev => prev.filter(item => item.id !== id));
    } else if (!multiple && media?.storagePath) {
      await deleteObject(ref(storage, media.storagePath));
      setMedia(null);
    }
  };

  return { media, handleUpload, handleRemove };
};
