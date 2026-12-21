import { FormDataConfig } from './configs.js';

const { HASH_MIN_LENGTH, HASH_MAX_COUNT, DESCRIPTION_MAX_LENGTH } = FormDataConfig;
const imgUploadFormElement = document.querySelector('.img-upload__form');
const pristine = new Pristine(imgUploadFormElement, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error'
});

let hashTagError = null;
let descriptionError = null;

function isHashtagsValid (value) {
  hashTagError = '';

  const hashInput = value.trim();

  if (hashInput.length === 0) {
    return true;
  }

  if (hashInput.length === HASH_MIN_LENGTH) {
    hashTagError = 'Не менее двух символов';
    return false;
  }

  const hashTags = hashInput
    .replace(/ {2,}/g, ' ')
    .split(' ')
    .map((hashtag) => hashtag.toLowerCase());

  if (hashTags.length > HASH_MAX_COUNT) {
    hashTagError = 'Не более пяти хештегов';
    return false;
  }

  if (new Set(hashTags).size !== hashTags.length) {
    hashTagError = 'Уберите дубликаты';
    return false;
  }

  if (!hashTags.every((hashtag) => FormDataConfig.HASHTAG_REGEX.test(hashtag))) {
    hashTagError = 'Хештег должен начинаться с #, содержать только буквы и цифры (до 20 символов)';
    return false;
  }

  return true;
}

pristine.addValidator(
  imgUploadFormElement.querySelector('.text__hashtags'),
  isHashtagsValid,
  () => hashTagError
);

function isDescriptionValid(value) {
  descriptionError = '';

  if (value.length > DESCRIPTION_MAX_LENGTH) {
    descriptionError = 'Длина описания не должна превышать 140 символов';
    return false;
  }

  return true;
}

pristine.addValidator(
  imgUploadFormElement.querySelector('.text__description'),
  isDescriptionValid,
  () => descriptionError
);

function isFormValid () {
  return pristine.validate();
}

function resetForm() {
  pristine.reset();
}

export { isFormValid, resetForm };
