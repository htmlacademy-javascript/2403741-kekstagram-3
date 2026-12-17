import { RenderPictureConfig } from './configs.js';
import { createPictures } from './create-pictures.js';
import { createFullscreen } from './create-fullscreen.js';

let abortController = null;

function createGallery(galleryContainerClassName, picturesData) {

  const picturesContainer = document.querySelector(galleryContainerClassName);
  const bigPictureContainer = document.querySelector('.big-picture');

  if (!picturesContainer || !bigPictureContainer) {
    return;
  }

  if (abortController) {
    abortController.abort();
  }

  abortController = new AbortController();

  const pictures = createPictures(galleryContainerClassName, picturesData, RenderPictureConfig);

  const onPictureClick = (evt) => {
    const picture = evt.target.closest('.picture');
    const pictureData = pictures.get(picture);

    if (picture && pictureData) {
      evt.preventDefault();
      createFullscreen(bigPictureContainer, pictureData);
    }
  };

  picturesContainer.addEventListener('click', onPictureClick, {
    signal: abortController.signal
  });
}

export { createGallery };
