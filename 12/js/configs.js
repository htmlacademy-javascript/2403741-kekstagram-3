const RenderPictureConfig = Object.freeze({
  TEMPLATE_NAME: '#picture',
  TEMPLATE_ROOT: '.picture',
  TEMPLATE_LIKES: '.picture__likes',
  TEMPLATE_COMMENTS: '.picture__comments',
});

const BASE_URL = 'https://32.javascript.htmlacademy.pro/kekstagram';
const Route = Object.freeze({
  GET_DATA: '/data',
  SEND_DATA: '/',
});
const Method = {
  GET: 'GET',
  POST: 'POST',
};

const ERROR_TIMER = 5000;
const COMMENTS_DISPLAY = 5;
const Filters = Object.freeze({
  MAX_RANDOM_IMG: 10,
  DELAY: 500
});

const FormDataConfig = Object.freeze({
  HASH_MIN_LENGTH: 1,
  HASH_MAX_COUNT: 5,
  DESCRIPTION_MAX_LENGTH: 140,
  INITIAL_UPLOAD_IMAGE_SCALE: 100,
  MIN_UPLOAD_IMAGE_SCALE: 25,
  MAX_UPLOAD_IMAGE_SCALE: 100,
  PERCENT_DIVIDER: 100,
  UPLOAD_IMAGE_SCALE_STEP: 25,
  FILE_TYPES: ['jpg', 'jpeg', 'png'],
  HASHTAG_REGEX: /^#[a-zа-яё0-9]{1,19}$/,
  EFFECTS: {
    none: { filter: 'none', expansion: '', min: 0, max: 1, step: 0.1 },
    chrome: { filter: 'grayscale', expansion: '', min: 0, max: 1, step: 0.1 },
    sepia: { filter: 'sepia', expansion: '', min: 0, max: 1, step: 0.1 },
    marvin: { filter: 'invert', expansion: '%', min: 0, max: 100, step: 1 },
    phobos: { filter: 'blur', expansion: 'px', min: 0, max: 3, step: 0.1 },
    heat: { filter: 'brightness', expansion: '', min: 1, max: 3, step: 0.1 }
  }
});

const CommentConfig = Object.freeze({
  COMMENT_WIDTH: 35,
  COMMENT_HEIGHT: 35,
});

export {
  RenderPictureConfig,
  COMMENTS_DISPLAY,
  CommentConfig,
  FormDataConfig,
  BASE_URL,
  Route,
  ERROR_TIMER,
  Method,
  Filters
};
