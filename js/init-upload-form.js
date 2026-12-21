import { isFileImg } from './utils.js';
import { createUploadForm } from './create-upload-form.js';

const makeOnUploadImgChange = (uploadFormElements) => (evt) => {
  const uploadFile = evt.target.files[0];

  if (!uploadFile || !isFileImg(uploadFile)) {
    return;
  }

  const formAbortController = new AbortController();

  createUploadForm({
    ...uploadFormElements,
    formAbortController,
    signal: formAbortController.signal,
  }, uploadFile);
};

function initUploadForm() {
  const uploadFormElement = document.querySelector('.img-upload__form');
  const imgUploadOverlayElement = uploadFormElement.querySelector('.img-upload__overlay');
  const imgUploadButtonElement = uploadFormElement.querySelector('.img-upload__input');

  const uploadFormElements = {
    uploadFormElement,
    imgUploadOverlayElement,
    imgUploadPreviewElement: imgUploadOverlayElement.querySelector('.img-upload__preview img'),
    imgUploadPreviewCloseButtonElement: imgUploadOverlayElement.querySelector('.img-upload__cancel'),
    scaleControlValueElement: imgUploadOverlayElement.querySelector('.scale__control--value'),
    scaleControlValueSmallerElement: imgUploadOverlayElement.querySelector('.scale__control--smaller'),
    scaleControlValueBiggerElement: imgUploadOverlayElement.querySelector('.scale__control--bigger'),
    submitButtonElement: imgUploadOverlayElement.querySelector('.img-upload__submit'),
    hashtagsElement: uploadFormElement.querySelector('.text__hashtags'),
    descriptionElement: uploadFormElement.querySelector('.text__description'),
    previewsElements: uploadFormElement.querySelectorAll('.effects__preview'),
    sliderContainerElement: uploadFormElement.querySelector('.img-upload__effect-level'),
    sliderElement: uploadFormElement.querySelector('.effect-level__slider'),
    imgUploadEffectsContainerElement: uploadFormElement.querySelector('.img-upload__effects'),
    effectLevelValueElement: uploadFormElement.querySelector('.effect-level__value')
  };

  const onUploadImgChange = makeOnUploadImgChange(uploadFormElements);

  imgUploadButtonElement.addEventListener('change', onUploadImgChange);
}

export { initUploadForm };
