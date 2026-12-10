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

  const modalTemplateBtn = isError
    ? modalTemplate.querySelector('.error__button')
    : modalTemplate.querySelector('.success__button');
  document.body.append(modalTemplate);

  const close = () => {
    controller.abort();
    document.body.removeChild(modalTemplate);
  };

  document.addEventListener('keydown', (evt) => {
    if (isEscapeKey(evt)) {
      evt.stopPropagation();
      evt.preventDefault();
      close();
    }
  }, { signal, capture: true });

  modalTemplate.addEventListener('click', (evt) => {
    if (!evt.target.closest('.success__inner') && !evt.target.closest('.error__inner')) {
      close();
    }
  }, { signal });

  modalTemplateBtn.addEventListener('click', () => close(), { signal });
};

export { showError, showModal };
