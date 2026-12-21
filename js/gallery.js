import { RenderPictureConfig } from './configs.js';
import { createPictures } from './create-pictures.js';
import { createFullscreen } from './create-fullscreen.js';

let abortController = null;

// Вынес сюда поскольку вызываю функцию createGallery при смене фильтров,
// чтобы элементы не искались каждый раз при смене фильтра
const bigPictureContainerElement = document.querySelector('.big-picture');
const fullscreenElements = {
  bigPictureContainerElement,
  fullscreenPictureElement: bigPictureContainerElement.querySelector('.big-picture__img img'),
  likesCountElement: bigPictureContainerElement.querySelector('.likes-count'),
  commentsShownCountElement: bigPictureContainerElement.querySelector('.social__comment-shown-count'),
  commentsTotalCountElement: bigPictureContainerElement.querySelector('.social__comment-total-count'),
  commentsListElement: bigPictureContainerElement.querySelector('.social__comments'),
  pictureDescriptionElement: bigPictureContainerElement.querySelector('.social__caption'),
  commentsLoaderButtonElement: bigPictureContainerElement.querySelector('.comments-loader'),
  closeButtonElement: bigPictureContainerElement.querySelector('.big-picture__cancel')
};

function createGallery(galleryContainerSelector, picturesData) {
  const picturesContainerElement = document.querySelector(galleryContainerSelector);

  if (!picturesContainerElement || !bigPictureContainerElement) {
    return;
  }

  if (abortController) {
    abortController.abort();
  }

  abortController = new AbortController();

  const pictures = createPictures(galleryContainerSelector, picturesData, RenderPictureConfig);

  const onPictureClick = (evt) => {
    const pictureElement = evt.target.closest('.picture');
    const pictureData = pictures.get(pictureElement);

    if (pictureElement && pictureData) {
      evt.preventDefault();
      createFullscreen(fullscreenElements, pictureData);
    }
  };

  picturesContainerElement.addEventListener('click', onPictureClick, {
    signal: abortController.signal
  });
}

export { createGallery };
