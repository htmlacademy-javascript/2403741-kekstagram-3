import { setImg, closePopupElement, isEscapeKey } from './utils.js';
import { createScaleEditor } from './create-scale-editor.js';
import { isFormValid, resetForm } from './upload-form-validate.js';
import { initEffectsEditor } from './create-effects-editor.js';
import { uploadNewPicture } from './api.js';
import { showModal } from './messages.js';

function createUploadForm(file) {
  const imgUploadOverlay = document.querySelector('.img-upload__overlay');
  const imgUploadPreview = imgUploadOverlay.querySelector('.img-upload__preview img');
  const imgUploadPreviewCloseButton = imgUploadOverlay.querySelector('.img-upload__cancel');
  const formAbortController = new AbortController();
  const { signal } = formAbortController;
  const scaleControlValue = imgUploadOverlay.querySelector('.scale__control--value');
  const scaleControlValueSmaller = imgUploadOverlay.querySelector('.scale__control--smaller');
  const scaleControlValueBigger = imgUploadOverlay.querySelector('.scale__control--bigger');
  const submitButton = imgUploadOverlay.querySelector('.img-upload__submit');
  const uploadForm = document.querySelector('.img-upload__form');
  const hashtags = uploadForm.querySelector('.text__hashtags');
  const description = uploadForm.querySelector('.text__description');
  const previews = uploadForm.querySelectorAll('.effects__preview');

  if (imgUploadPreview.src.startsWith('blob:')) {
    URL.revokeObjectURL(imgUploadPreview.src);
  }

  const objectURL = URL.createObjectURL(file);
  setImg(imgUploadPreview, objectURL, 'Предварительный просмотр фотографии');
  previews.forEach((preview) => {
    preview.style.backgroundImage = `url(${objectURL})`;
  });

  const closeUploadForm = () => {
    URL.revokeObjectURL(objectURL);
    uploadForm.reset();
    resetForm();
    closePopupElement(imgUploadOverlay, formAbortController);
  };

  const onCloseUploadPreviewButtonClick = (evt) => {
    evt.preventDefault();
    closeUploadForm();
  };

  const onDocumentKeydown = (evt) => {
    if (isEscapeKey(evt)) {
      closeUploadForm();
    }
  };

  const onFormSubmit = (evt) => {
    evt.preventDefault();

    if (!isFormValid()) {
      return;
    }

    submitButton.disabled = true;

    uploadNewPicture(new FormData(uploadForm))
      .then(() => {
        closeUploadForm();
        showModal('Изображение успешно загружено!', false);
      })
      .catch(() => {
        showModal('Ошибка загрузки изображения', true);
      })
      .finally(() => {
        submitButton.disabled = false;
      });
  };

  const onUploadFormFieldEscKeydown = (evt) => {
    if (isEscapeKey(evt)) {
      evt.stopPropagation();
    }
  };

  imgUploadPreviewCloseButton.addEventListener('click', onCloseUploadPreviewButtonClick, { signal });
  document.addEventListener('keydown', onDocumentKeydown, { signal });
  uploadForm.addEventListener('submit', onFormSubmit, { signal });
  hashtags.addEventListener('keydown', onUploadFormFieldEscKeydown, { signal });
  description.addEventListener('keydown', onUploadFormFieldEscKeydown, { signal });

  createScaleEditor(scaleControlValue, scaleControlValueSmaller, scaleControlValueBigger, imgUploadPreview, signal);
  initEffectsEditor(uploadForm, imgUploadPreview, signal);

  imgUploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
}

export { createUploadForm };
