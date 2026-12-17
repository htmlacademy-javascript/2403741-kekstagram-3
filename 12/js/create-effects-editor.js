import { FormDataConfig } from './configs.js';

function initEffectsEditor(formElement, imgUploadPreview, signal) {
  const currentEffectElement = formElement.querySelector('input[name="effect"]:checked');
  const sliderContainer = formElement.querySelector('.img-upload__effect-level');
  const sliderElement = formElement.querySelector('.effect-level__slider');
  const imgUploadEffectsContainer = formElement.querySelector('.img-upload__effects');
  const effectLevelValue = formElement.querySelector('.effect-level__value');
  const { EFFECTS } = FormDataConfig;
  let currentEffect = currentEffectElement?.value;

  if (sliderElement.noUiSlider) {
    sliderElement.noUiSlider.destroy();
  }

  noUiSlider.create(sliderElement, { range: { min: 0, max: 1 },
    start: 0, connect: 'lower' });

  if (currentEffect === EFFECTS.none.filter) {
    sliderContainer.classList.add('visually-hidden');
  }

  const updateSliderByOptions = (sliderOptions) => {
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

  const onSliderAbort = () => {
    sliderElement?.noUiSlider?.destroy();
  };

  const onEffectChange = (evt) => {
    const checkedEffect = evt.target.value;
    currentEffect = checkedEffect;

    if (currentEffect === EFFECTS.none.filter) {
      sliderContainer.classList.add('visually-hidden');
    }

    if (currentEffect !== EFFECTS.none.filter) {
      sliderContainer.classList.remove('visually-hidden');
    }

    updateSliderByOptions(EFFECTS[currentEffect]);
  };

  signal.addEventListener('abort', onSliderAbort);
  imgUploadEffectsContainer.addEventListener('change', onEffectChange, { signal });
  sliderElement.noUiSlider.on('update', () => {
    if (currentEffect === EFFECTS.none.filter) {
      sliderContainer.classList.add('visually-hidden');
      effectLevelValue.value = '';
      imgUploadPreview.style.filter = EFFECTS.none.filter;
      return;
    }

    const value = sliderElement.noUiSlider.get();
    effectLevelValue.value = Number(value);
    const { filter: filterName, expansion } = EFFECTS[currentEffect];
    imgUploadPreview.style.filter = `${filterName}(${value}${expansion})`;
  });
}

export { initEffectsEditor };
