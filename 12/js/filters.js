import { createGallery } from './gallery.js';
import { generateRandomNumber, debounce } from './utils.js';
import { Filters } from './configs.js';

function initFilters(pictureContainer, data) {
  const filtersWrapper = document.querySelector('.img-filters');

  filtersWrapper.classList.remove('img-filters--inactive');

  const setActiveClass = (element) => {
    filtersWrapper.querySelector('.img-filters__button--active').classList.remove('img-filters__button--active');
    element.classList.add('img-filters__button--active');
  };

  const setDefaultData = (pictures) => {
    createGallery(pictureContainer, pictures);
  };

  const setRandomData = (pictures) => {
    const uniqueNumbers = new Set();
    const count = Math.min(Filters.MAX_RANDOM_IMG, pictures.length);

    while(uniqueNumbers.size < count) {
      uniqueNumbers.add(generateRandomNumber(0, pictures.length - 1));
    }

    const randomPictures = [...uniqueNumbers].map((uniqueNumber) => pictures[uniqueNumber]);

    createGallery(pictureContainer, randomPictures);
  };

  const setDiscussionData = (pictures) => {
    const sortedPictures = [...pictures];
    sortedPictures.sort((pictureFirst, pictureSecond) => pictureSecond?.comments?.length - pictureFirst?.comments?.length);
    createGallery(pictureContainer, sortedPictures);
  };

  const renderDebouncedData = debounce((button) => {
    if (button.id === 'filter-random') {
      setRandomData(data);
      return;
    }

    if (button.id === 'filter-discussed') {
      setDiscussionData(data);
      return;
    }

    setDefaultData(data);
  }, Filters.DELAY);

  const onFiltersWrapperClick = (evt) => {
    const button = evt.target.closest('.img-filters__button');

    if (!button || button.classList.contains('img-filters__button--active')) {
      return;
    }

    setActiveClass(button);
    renderDebouncedData(button);
  };

  filtersWrapper.addEventListener('click', onFiltersWrapperClick);
}

export { initFilters };
