import { formDataConfig } from './configs.js';

const { HASH_MIN_LENGTH, HASH_MAX_COUNT, DESCRIPTION_MAX_LENGTH } = formDataConfig;
const imgUploadForm = document.querySelector('.img-upload__form');
const pristine = new Pristine(imgUploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error'
});

let hashTagError = null;
let descriptionError = null;

const isHashtagsValid = (value) => {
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
    .map((str) => str.toLowerCase());

  if (hashTags.length > HASH_MAX_COUNT) {
    hashTagError = 'Не более пяти хештегов';
    return false;
  }

  if (new Set(hashTags).size !== hashTags.length) {
    hashTagError = 'Уберите дубликаты';
    return false;
  }

  const regex = /^#[a-zа-яё0-9]{1,19}$/;

  if (!hashTags.every((str) => regex.test(str))) {
    hashTagError = 'Хештег должен начинаться с #, содержать только буквы и цифры (до 20 символов)';
    return false;
  }

  return true;
};

pristine.addValidator(
  imgUploadForm.querySelector('.text__hashtags'),
  isHashtagsValid,
  () => hashTagError
);

const isDescriptionValid = (value) => {
  descriptionError = '';

  if (value.length > DESCRIPTION_MAX_LENGTH) {
    descriptionError = 'Длина описания не должна превышать 140 символов';
    return false;
  }

  return true;
};

pristine.addValidator(
  imgUploadForm.querySelector('.text__description'),
  isDescriptionValid,
  () => descriptionError
);

function isFormValid() {
  return pristine.validate();
}

function resetForm() {
  pristine.reset();
}

export { isFormValid, resetForm };
