import { formDataConfig } from './configs.js';

function initScaleEditor(scaleValueElement, scaleSmallerElement, scaleBigger, imgUploadPreview, signal) {
  const {
    INITIAL_UPLOAD_IMAGE_SCALE,
    UPLOAD_IMAGE_SCALE_STEP,
    MIN_UPLOAD_IMAGE_SCALE,
    MAX_UPLOAD_IMAGE_SCALE
  } = formDataConfig;
  let currentUploadImageScale = INITIAL_UPLOAD_IMAGE_SCALE;

  const setScale = (nextScale) => {
    currentUploadImageScale = nextScale;
    scaleValueElement.value = `${currentUploadImageScale}%`;
    imgUploadPreview.style.transform = `scale(${currentUploadImageScale / 100})`;
  };

  const onScaleSmallerClicked = () => {

    const nextScale = currentUploadImageScale - UPLOAD_IMAGE_SCALE_STEP;

    if (nextScale < MIN_UPLOAD_IMAGE_SCALE) {
      return;
    }

    setScale(nextScale);
  };

  const onScaleBiggerClicked = () => {
    const nextScale = currentUploadImageScale + UPLOAD_IMAGE_SCALE_STEP;

    if (nextScale > MAX_UPLOAD_IMAGE_SCALE) {
      return;
    }

    setScale(nextScale);
  };

  scaleSmallerElement.addEventListener('click', onScaleSmallerClicked, { signal });
  scaleBigger.addEventListener('click', onScaleBiggerClicked, { signal });
  setScale(INITIAL_UPLOAD_IMAGE_SCALE);
}

export { initScaleEditor };
