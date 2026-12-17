import { FormDataConfig, Filters } from './configs.js';

const generateRandomNumber = (min, max) => {
  const lower = Math.ceil(Math.min(min, max));
  const upper = Math.floor(Math.max(min, max));
  return Math.floor(Math.random() * (upper - lower + 1) + lower);
};

const getTemplate = (templateName, templateRoot, isDeepClone = true) => document.querySelector(templateName)
  .content
  .querySelector(templateRoot)
  .cloneNode(isDeepClone);

const isEscapeKey = (evt) => evt?.key === 'Escape';

const setImg = (imgElement, imgUrl, imgAlt = 'Тут должно быть описание изображения') => {
  imgElement.src = imgUrl;
  imgElement.alt = imgAlt;
};

const closePopupElement = (element, abortController) => {
  if (abortController) {
    abortController.abort();
  }

  element.classList.add('hidden');
  document.body.classList.remove('modal-open');
};

const isFileImg = (file) => {
  const fileName = file.name.toLowerCase();

  return FormDataConfig.FILE_TYPES.some((extension) => fileName.endsWith(extension));
};

const debounce = (callback, timeoutDelay = Filters.DELAY) => {
  let timeoutId;

  return (...rest) => {
    clearTimeout(timeoutId);

    timeoutId = setTimeout(() => callback.apply(this, rest), timeoutDelay);
  };
};

export {
  generateRandomNumber,
  getTemplate,
  isEscapeKey,
  setImg,
  closePopupElement,
  isFileImg,
  debounce
};
