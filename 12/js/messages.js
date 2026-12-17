import { getTemplate, isEscapeKey } from './utils.js';
import { ERROR_TIMER } from './configs.js';

const showError = (message) => {
  const errorTemplate = getTemplate('#data-error', '.data-error');
  const errorTemplateTitle = errorTemplate.querySelector('.data-error__title');
  errorTemplateTitle.textContent = message;
  document.body.append(errorTemplate);

  setTimeout(() => document.body.removeChild(errorTemplate), ERROR_TIMER);
};

const showModal = (message, isError) => {
  const controller = new AbortController();
  const { signal } = controller;

  const modalTemplate = isError
    ? getTemplate('#error', '.error')
    : getTemplate('#success', '.success');
  const modalTemplateTitle = isError
    ? modalTemplate.querySelector('.error__title')
    : modalTemplate.querySelector('.success__title');
  modalTemplateTitle.textContent = message;

  const modalTemplateButton = isError
    ? modalTemplate.querySelector('.error__button')
    : modalTemplate.querySelector('.success__button');
  document.body.append(modalTemplate);

  const closeModal = () => {
    controller.abort();
    document.body.removeChild(modalTemplate);
  };

  const onDocumentKeydown = (evt) => {
    if (isEscapeKey(evt)) {
      evt.stopPropagation();
      evt.preventDefault();
      closeModal();
    }
  };

  const onModalTemplateClick = (evt) => {
    if (!evt.target.closest('.success__inner') && !evt.target.closest('.error__inner')) {
      closeModal();
    }
  };

  const onModalButtonClick = () => closeModal();

  document.addEventListener('keydown', onDocumentKeydown, { signal, capture: true });

  modalTemplate.addEventListener('click', onModalTemplateClick, { signal });

  modalTemplateButton.addEventListener('click', onModalButtonClick, { signal });
};

export { showError, showModal };
