// Функция генерирует и возвращает случайное число из диапозона, которые указываются в параметрах
const generateRandomNumber = (min, max) => {
  const lower = Math.ceil(Math.min(min, max));
  const upper = Math.floor(Math.max(min, max));
  return Math.floor(Math.random() * (upper - lower + 1) + lower);
};
// Функция создает шаблон узла
const getTemplate = (templateName, templateRoot, isDeepClone = true) => document.querySelector(templateName)
  .content
  .querySelector(templateRoot)
  .cloneNode(isDeepClone);

// Фуекция проверяет была ли нажата клавиша Esc
const isEscapeKey = (evt) => evt?.key === 'Escape';

// Функция устанавливает атрибуты для элмента img
const setImg = (imgElem, imgUrl, imgAlt = 'Тут должно быть описание изображения') => {
  imgElem.src = imgUrl;
  imgElem.alt = imgAlt;
};

// Функция закрывает условный попап и удаляет его слушатели событий
const closePopupElem = (elem, formAbortController) => {
  if (formAbortController) {
    formAbortController.abort();
    formAbortController = null;
  }

  elem.classList.add('hidden');
  document.body.classList.remove('modal-open');
};

// Функция проверяет расширение файла на допустимые
const isFileImg = (file) => {
  const fileName = file.name.toLowerCase();

  return ['jpg', 'jpeg', 'png'].some((extension) => fileName.endsWith(extension));
};

export {
  generateRandomNumber,
  getTemplate,
  isEscapeKey,
  setImg,
  closePopupElem,
  isFileImg
};
