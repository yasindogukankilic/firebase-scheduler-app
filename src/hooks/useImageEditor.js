// src/hooks/useImageEditor.js
import { useState } from 'react';
import { generateId } from '../utils/cropUtils';
import { getStorage, ref, uploadString, getDownloadURL } from 'firebase/storage';
import { storage } from '../firebase';

export const useImageEditor = (blocks, setBlocks) => {
  const [modalImage, setModalImage] = useState(null);
  const [modalTarget, setModalTarget] = useState(null); // Kırpma için tıklanan <img> DOM elementi
  const [cropAspect, setCropAspect] = useState(null);
  const [showModal, setShowModal] = useState(false);

  /**
   * Resim üzerine tıklandığında:
   * 1) Eğer img’in data-image-id yoksa yeni bir ID oluşturup atarız.
   * 2) “Dosya Seç” penceresi açılır. Kullanıcı bir görüntü seçince FileReader ile base64 elde edilir.
   * 3) modalImage = base64, modalTarget = o <img> elementi, cropAspect = data-aspect-ratio
   * 4) showModal = true -> CropImageModal render edilir.
   */
  const handleImageClick = (img) => {
    // Eğer daha önce bu <img> için bir imageId yoksa yarat ve state’e yerleştir
    if (!img.dataset.imageId) {
      const newId = generateId();
      img.dataset.imageId = newId;
      updateImageInState(img, newId);
    } else {
      // Eğer ID zaten varsa, blokların güncel src’sini senkronize et
      syncImageState(img);
    }

    // Yeni bir <input type="file"> oluşturarak kullanıcıdan resim seçmesini iste
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';

    input.onchange = (event) => {
      const file = event.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        // Seçilen resmi base64 olarak reader.result'ta bulacağız
        const aspect = parseFloat(img.getAttribute('data-aspect-ratio')) || 1;
        setModalImage(reader.result);
        setModalTarget(img);
        setCropAspect(aspect);
        setShowModal(true);
      };
      reader.readAsDataURL(file);
    };

    input.click();
  };

  /**
   * Eğer <img> elementi ilk defa data-image-id alıyorsa,
   * ilgili block’un HTML’ine data-image-id attribute ekleyelim.
   */
  const updateImageInState = (img, imageId) => {
    const updatedBlocks = blocks.map(block => {
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = block.html;
      const imgs = tempDiv.querySelectorAll('img.editable-img');

      let changed = false;
      imgs.forEach(el => {
        // Aynı src ve alt değerine sahip, henüz data-image-id'si olmayan <img> bulunursa:
        if (
          el.getAttribute('src') === img.getAttribute('src') &&
          el.getAttribute('alt') === img.getAttribute('alt') &&
          !el.getAttribute('data-image-id')
        ) {
          el.setAttribute('data-image-id', imageId);
          changed = true;
        }
      });

      if (changed) {
        return { ...block, html: tempDiv.innerHTML };
      }
      return block;
    });

    setBlocks(updatedBlocks);
  };

  /**
   * Eğer <img> zaten bir data-image-id taşıyorsa, src değişmiş olabilir.
   * Bu durumda tüm blokları tarayıp aynı data-image-id taşıyan <img>'leri güncelliyoruz.
   */
  const syncImageState = (img) => {
    const imageId = img.dataset.imageId;
    const currentSrc = img.getAttribute('src');

    const updatedBlocks = blocks.map(block => {
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = block.html;

      let changed = false;
      tempDiv.querySelectorAll('img.editable-img').forEach(el => {
        if (
          el.getAttribute('data-image-id') === imageId &&
          el.getAttribute('src') !== currentSrc
        ) {
          el.setAttribute('src', currentSrc);
          changed = true;
        }
      });

      if (changed) {
        return { ...block, html: tempDiv.innerHTML };
      }
      return block;
    });

    setBlocks(updatedBlocks);
  };

  /**
   * Kırpma işlemi tamamlanınca:
   * 1) Crop edilen base64 veriyi Firebase Storage'a yükle
   * 2) Yüklenen resmi indirme URL’si olarak al
   * 3) Aynı data-image-id’yi taşıyan tüm <img> elemanlarının src’sini downloadURL ile değiştir
   * 4) updateStateWithUndo callback’iyle undo/redo destekli state güncellemesi yap
   */
  const handleCropSave = async (croppedDataUrl, updateStateWithUndo) => {
    if (!modalTarget) return;

    const imageId = modalTarget.dataset.imageId;
    const storageRef = ref(storage, `emailImages/${imageId}.png`);

    try {
      // Base64 string’i Firebase Storage’a yükle
      await uploadString(storageRef, croppedDataUrl, 'data_url');
      // İndirme URL’sini al
      const downloadURL = await getDownloadURL(storageRef);

      const updatedBlocks = blocks.map(block => {
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = block.html;

        let changed = false;
        tempDiv.querySelectorAll('img.editable-img').forEach(el => {
          if (el.dataset.imageId === imageId) {
            el.setAttribute('src', downloadURL);
            changed = true;
          }
        });

        if (changed) {
          return { ...block, html: tempDiv.innerHTML };
        }
        return block;
      });

      // Undo/redo destekli olarak blokları güncelle
      updateStateWithUndo(updatedBlocks);
    } catch (err) {
      console.error('Firebase image upload veya getDownloadURL hatası:', err);
    }

    handleModalClose();
  };

  const handleModalClose = () => {
    setModalImage(null);
    setModalTarget(null);
    setCropAspect(null);
    setShowModal(false);
  };

  return {
    modalImage,
    modalTarget,
    cropAspect,
    showModal,
    handleImageClick,
    handleModalClose,
    handleCropSave,
  };
};
