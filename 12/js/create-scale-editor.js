import { FormDataConfig } from './configs.js';

function createScaleEditor(scaleValueElement, scaleSmallerElement, scaleBigger, imgUploadPreview, signal) {
  const {
    INITIAL_UPLOAD_IMAGE_SCALE,
    UPLOAD_IMAGE_SCALE_STEP,
    MIN_UPLOAD_IMAGE_SCALE,
    MAX_UPLOAD_IMAGE_SCALE
  } = FormDataConfig;
  let currentUploadImageScale = INITIAL_UPLOAD_IMAGE_SCALE;

  const setScale = (nextScale) => {
    currentUploadImageScale = nextScale;
    scaleValueElement.value = `${currentUploadImageScale}%`;
    imgUploadPreview.style.transform = `scale(${currentUploadImageScale / FormDataConfig.PERCENT_DIVIDER})`;
  };

  const onScaleSmallerClick = () => {
    const nextScale = currentUploadImageScale - UPLOAD_IMAGE_SCALE_STEP;

    if (nextScale < MIN_UPLOAD_IMAGE_SCALE) {
      return;
    }

    setScale(nextScale);
  };

  const onScaleBiggerClick = () => {
    const nextScale = currentUploadImageScale + UPLOAD_IMAGE_SCALE_STEP;

    if (nextScale > MAX_UPLOAD_IMAGE_SCALE) {
      return;
    }

    setScale(nextScale);
  };

  scaleSmallerElement.addEventListener('click', onScaleSmallerClick, { signal });
  scaleBigger.addEventListener('click', onScaleBiggerClick, { signal });
  setScale(INITIAL_UPLOAD_IMAGE_SCALE);
}

export { createScaleEditor };
