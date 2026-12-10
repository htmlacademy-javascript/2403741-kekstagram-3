import { formDataConfig } from './configs.js';

function initEffectsEditor(formElem, imgUploadPreview, signal) {
  const currentEffectElem = formElem.querySelector('input[name="effect"]:checked');
  const sliderContainer = formElem.querySelector('.img-upload__effect-level');
  const sliderElement = formElem.querySelector('.effect-level__slider');
  const imgUploadEffectsContainer = formElem.querySelector('.img-upload__effects');
  const effectLevelValue = formElem.querySelector('.effect-level__value');
  const { EFFECTS } = formDataConfig;
  let currentEffect = currentEffectElem?.value;

  noUiSlider.create(sliderElement, { range: { min: 0, max: 1 },
    start: 0, connect: 'lower' });

  if (currentEffect === 'none') {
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

  const removeSlider = () => {
    sliderElement?.noUiSlider?.destroy();
  };

  const onClickEffect = (evt) => {
    const checkedEffect = evt.target.value;
    currentEffect = checkedEffect;

    if (currentEffect === 'none') {
      sliderContainer.classList.add('visually-hidden');
    }

    if (currentEffect !== 'none') {
      sliderContainer.classList.remove('visually-hidden');
    }

    updateSliderByOptions(EFFECTS[currentEffect]);
  };

  signal.addEventListener('abort', removeSlider);
  imgUploadEffectsContainer.addEventListener('change', onClickEffect, { signal });
  sliderElement.noUiSlider.on('update', () => {

    if (currentEffect === 'none') {
      sliderContainer.classList.add('visually-hidden');
      effectLevelValue.value = '';
      imgUploadPreview.style.filter = 'none';
      return;
    }

    const value = sliderElement.noUiSlider.get();
    effectLevelValue.value = Number(value);
    const { filter: filterName, expansion } = EFFECTS[currentEffect];
    imgUploadPreview.style.filter = `${filterName}(${value}${expansion})`;
  });
}

export { initEffectsEditor };
