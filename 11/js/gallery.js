import { RenderPictureConfig } from './configs.js';
import { createPictures } from './create-pictures.js';
import { createFullscreen } from './create-fullscreen.js';
import { createUploadForm } from './create-upload-form.js';
import { isFileImg } from './utils.js';

function createGallery(galleryContainerClassName, data) {
  const pictures = createPictures(galleryContainerClassName, data, RenderPictureConfig);

  const picturesContainer = document.querySelector(galleryContainerClassName);
  const bigPictureContainer = document.querySelector('.big-picture');
  const imgUploadBtn = document.querySelector('.img-upload__input');

  if (!picturesContainer || !bigPictureContainer) {
    return;
  }

  const onPictureClicked = (evt) => {
    const picture = evt.target.closest('.picture');
    const pictureData = pictures.get(picture);

    if (picture && pictureData) {
      evt.preventDefault();
      createFullscreen(bigPictureContainer, pictureData);
    }
  };

  const onClickUploadImg = (evt) => {
    const file = evt.target.files[0];

    if (!file || !isFileImg(file)) {
      return;
    }

    createUploadForm(file);
  };

  picturesContainer.addEventListener('click', onPictureClicked);
  imgUploadBtn.addEventListener('change', onClickUploadImg);
}

export { createGallery };
