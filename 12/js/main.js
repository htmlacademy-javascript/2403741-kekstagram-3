import { getPicturesData } from './api.js';
import { createGallery } from './gallery.js';
import { showError } from './messages.js';
import { initFilters } from './filters.js';
import { initUploadForm } from './init-upload-form.js';

initUploadForm();
getPicturesData()
  .then((pictures) => {
    createGallery('.pictures', pictures);
    initFilters('.pictures', pictures);
  })
  .catch((error) => {
    showError(error.message);
  });


