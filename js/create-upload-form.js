import { setImg, closePopupElement, isEscapeKey } from './utils.js';
import { isFormValid, resetForm } from './upload-form-validate.js';
import { uploadNewPicture } from './api.js';
import { showModal } from './messages.js';
import { createEffectsEditor } from './create-effects-editor.js';
import { createScaleEditor } from './create-scale-editor.js';

function onUploadFormFieldEscKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.stopPropagation();
  }
}

const makeCloseUploadForm = ({
  objectURL,
  uploadFormElement,
  imgUploadOverlayElement,
  formAbortController
}) => () => {
  URL.revokeObjectURL(objectURL);
  uploadFormElement.reset();
  resetForm();
  closePopupElement(imgUploadOverlayElement, formAbortController);
};

const makeOnCloseUploadPreviewButtonClick = (callback) => (evt) => {
  evt.preventDefault();
  callback();
};

const makeOnDocumentKeydown = (callback) => (evt) => {
  if (isEscapeKey(evt)) {
    callback();
  }
};

const makeOnFormSubmit = ({
  uploadFormElement,
  submitButtonElement,
  callback
}) => (evt) => {
  evt.preventDefault();

  if (!isFormValid()) {
    return;
  }

  submitButtonElement.disabled = true;

  uploadNewPicture(new FormData(uploadFormElement))
    .then(() => {
      callback();
      showModal('Изображение успешно загружено!', false);
    })
    .catch(() => {
      showModal('Ошибка загрузки изображения', true);
    })
    .finally(() => {
      submitButtonElement.disabled = false;
    });
};

function createUploadForm(uploadFormElements, file) {
  const {
    imgUploadOverlayElement,
    imgUploadPreviewElement,
    imgUploadPreviewCloseButtonElement,
    scaleControlValueElement,
    scaleControlValueSmallerElement,
    scaleControlValueBiggerElement,
    formAbortController,
    signal,
    submitButtonElement,
    uploadFormElement,
    hashtagsElement,
    descriptionElement,
    previewsElements,
    sliderContainerElement,
    sliderElement,
    imgUploadEffectsContainerElement,
    effectLevelValueElement
  } = uploadFormElements;

  if (imgUploadPreviewElement.src.startsWith('blob:')) {
    URL.revokeObjectURL(imgUploadPreviewElement.src);
  }

  const objectURL = URL.createObjectURL(file);
  setImg(imgUploadPreviewElement, objectURL, 'Предварительный просмотр фотографии');
  previewsElements.forEach((previewElement) => {
    previewElement.style.backgroundImage = `url(${objectURL})`;
  });

  const closeUploadForm = makeCloseUploadForm({
    objectURL,
    uploadFormElement,
    imgUploadOverlayElement,
    formAbortController
  });
  const onCloseUploadPreviewButtonClick = makeOnCloseUploadPreviewButtonClick(closeUploadForm);
  const onDocumentKeydown = makeOnDocumentKeydown(closeUploadForm);
  const onFormSubmit = makeOnFormSubmit({
    uploadFormElement,
    submitButtonElement,
    callback: closeUploadForm
  });

  imgUploadPreviewCloseButtonElement.addEventListener('click', onCloseUploadPreviewButtonClick, { signal });
  document.addEventListener('keydown', onDocumentKeydown, { signal });
  uploadFormElement.addEventListener('submit', onFormSubmit, { signal });
  hashtagsElement.addEventListener('keydown', onUploadFormFieldEscKeydown, { signal });
  descriptionElement.addEventListener('keydown', onUploadFormFieldEscKeydown, { signal });

  createScaleEditor(
    {
      scaleControlValueElement,
      scaleControlValueSmallerElement,
      scaleControlValueBiggerElement
    },
    imgUploadPreviewElement,
    signal
  );

  createEffectsEditor(
    {
      sliderContainerElement,
      sliderElement,
      imgUploadEffectsContainerElement,
      effectLevelValueElement
    },
    imgUploadPreviewElement,
    signal
  );

  imgUploadOverlayElement.classList.remove('hidden');
  document.body.classList.add('modal-open');
}

export { createUploadForm };
