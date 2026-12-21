import { getTemplate, isEscapeKey } from './utils.js';
import { ERROR_TIMER } from './configs.js';

const successTemplateElement = getTemplate('#success', '.success');
const errorTemplateElement = getTemplate('#error', '.error');

const makeOnDocumentKeydown = (onClose) => (evt) => {
  if (isEscapeKey(evt)) {
    evt.stopPropagation();
    evt.preventDefault();
    onClose();
  }
};

const makeOnModalElementClick = (onClose) => (evt) => {
  if (!evt.target.closest('.success__inner') && !evt.target.closest('.error__inner')) {
    onClose();
  }
};

function showError(message) {
  const errorBannerElement = getTemplate('#data-error', '.data-error');
  const errorTitleElement = errorBannerElement.querySelector('.data-error__title');
  errorTitleElement.textContent = message;
  document.body.append(errorBannerElement);

  setTimeout(() => document.body.removeChild(errorBannerElement), ERROR_TIMER);
}

function showModal(message, isError) {
  const controller = new AbortController();
  const { signal } = controller;

  const modalElement = (isError ? errorTemplateElement : successTemplateElement).cloneNode(true);
  const modalTitleElement = isError
    ? modalElement.querySelector('.error__title')
    : modalElement.querySelector('.success__title');
  modalTitleElement.textContent = message;

  const modalButtonElement = isError
    ? modalElement.querySelector('.error__button')
    : modalElement.querySelector('.success__button');
  document.body.append(modalElement);

  const closeModal = () => {
    controller.abort();
    document.body.removeChild(modalElement);
  };

  const onDocumentKeydown = makeOnDocumentKeydown(closeModal);
  const onModalElementClick = makeOnModalElementClick(closeModal);

  document.addEventListener('keydown', onDocumentKeydown, { signal, capture: true });
  modalElement.addEventListener('click', onModalElementClick, { signal });
  modalButtonElement.addEventListener('click', closeModal, { signal });
}

export { showError, showModal };

