import { getPicturesData } from './api.js';
import { createGallery } from './gallery.js';
import { showError } from './messages.js';

getPicturesData()
  .then((data) => {
    createGallery('.pictures', data);
  })
  .catch((err) => {
    showError(err.message);
  });


