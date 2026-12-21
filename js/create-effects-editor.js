import { FormDataConfig } from './configs.js';

const { EFFECTS } = FormDataConfig;

const updateSliderVisibility = (sliderContainerElement, currentEffect) => {
  sliderContainerElement.classList.toggle('visually-hidden', currentEffect === EFFECTS.none.filter);
};

const updateSliderByOptions = (sliderElement, sliderOptions) => {
  const { min, max, step } = sliderOptions;
  sliderElement.noUiSlider.updateOptions({
    range: {
      min,
      max,
    },
    start: max,
    step
  });
};

const makeOnEffectChange = (state, sliderContainerElement, sliderElement) => (evt) => {
  state.currentEffect = evt.target.value;
  updateSliderVisibility(sliderContainerElement, state.currentEffect);
  updateSliderByOptions(sliderElement, EFFECTS[state.currentEffect]);
};

function createEffectsEditor(effectEditorElements, imgUploadPreviewElement, signal) {
  const {
    sliderContainerElement,
    sliderElement,
    imgUploadEffectsContainerElement,
    effectLevelValueElement
  } = effectEditorElements;

  const state = {
    currentEffect: EFFECTS.none.filter
  };

  if (sliderElement.noUiSlider) {
    sliderElement.noUiSlider.destroy();
  }

  noUiSlider.create(sliderElement, {
    range: { min: 0, max: 1 },
    start: 0,
    connect: 'lower'
  });

  updateSliderVisibility(sliderContainerElement, state.currentEffect);

  const onSliderAbort = () => {
    sliderElement?.noUiSlider?.destroy();
    imgUploadPreviewElement.style.filter = EFFECTS.none.filter;
    effectLevelValueElement.value = '';
    state.currentEffect = EFFECTS.none.filter;
    updateSliderVisibility(sliderContainerElement, state.currentEffect);
  };

  const onEffectChange = makeOnEffectChange(state, sliderContainerElement, sliderElement);

  signal.addEventListener('abort', onSliderAbort);
  imgUploadEffectsContainerElement.addEventListener('change', onEffectChange, { signal });

  sliderElement.noUiSlider.on('update', () => {
    if (state.currentEffect === EFFECTS.none.filter) {
      updateSliderVisibility(sliderContainerElement, state.currentEffect);
      effectLevelValueElement.value = '';
      imgUploadPreviewElement.style.filter = EFFECTS.none.filter;
      return;
    }

    const value = sliderElement.noUiSlider.get();
    effectLevelValueElement.value = Number(value);
    const { filter: filterName, expansion } = EFFECTS[state.currentEffect];
    imgUploadPreviewElement.style.filter = `${filterName}(${value}${expansion})`;
  });
}

export { createEffectsEditor };
