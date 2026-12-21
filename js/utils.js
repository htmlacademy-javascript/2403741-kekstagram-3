import { FormDataConfig, Filters } from './configs.js';

function generateRandomNumber(min, max) {
  const lower = Math.ceil(Math.min(min, max));
  const upper = Math.floor(Math.max(min, max));
  return Math.floor(Math.random() * (upper - lower + 1) + lower);
}

function getTemplate(templateName, templateRoot, isDeepClone = true) {
  return document.querySelector(templateName)
    .content
    .querySelector(templateRoot)
    .cloneNode(isDeepClone);
}

function isEscapeKey(evt) {
  return evt?.key === 'Escape';
}

function setImg(imgElement, imgURL, imgAlt = 'Тут должно быть описание изображения') {
  imgElement.src = imgURL;
  imgElement.alt = imgAlt;
}

function closePopupElement(element, abortController) {
  if (abortController) {
    abortController.abort();
  }

  element.classList.add('hidden');
  document.body.classList.remove('modal-open');
}

function isFileImg(file) {
  const fileName = file.name.toLowerCase();

  return FormDataConfig.FILE_TYPES.some((extension) => fileName.endsWith(extension));
}

function debounce(callback, timeoutDelay = Filters.DELAY) {
  let timeoutId;

  return (...rest) => {
    clearTimeout(timeoutId);

    timeoutId = setTimeout(() => callback.apply(this, rest), timeoutDelay);
  };
}

export {
  generateRandomNumber,
  getTemplate,
  isEscapeKey,
  setImg,
  closePopupElement,
  isFileImg,
  debounce
};
