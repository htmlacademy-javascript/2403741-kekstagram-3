import { createGallery } from './gallery.js';
import { generateRandomNumber, debounce } from './utils.js';
import { Filters } from './configs.js';

const setActiveClass = (filtersWrapperElement, element) => {
  filtersWrapperElement.querySelector('.img-filters__button--active').classList.remove('img-filters__button--active');
  element.classList.add('img-filters__button--active');
};

const setRandomData = (pictureContainerSelector, pictures) => {
  const uniqueNumbers = new Set();
  const count = Math.min(Filters.MAX_RANDOM_IMG, pictures.length);

  while (uniqueNumbers.size < count) {
    uniqueNumbers.add(generateRandomNumber(0, pictures.length - 1));
  }

  const randomPictures = [...uniqueNumbers].map((uniqueNumber) => pictures[uniqueNumber]);

  createGallery(pictureContainerSelector, randomPictures);
};

const setDiscussionData = (pictureContainerSelector, pictures) => {
  const sortedPictures = [...pictures];
  sortedPictures.sort((pictureFirst, pictureSecond) => pictureSecond?.comments?.length - pictureFirst?.comments?.length);
  createGallery(pictureContainerSelector, sortedPictures);
};

const makeRenderDebouncedData = (pictureContainerSelector, data) => debounce((buttonElement) => {
  if (buttonElement.id === 'filter-random') {
    setRandomData(pictureContainerSelector, data);
    return;
  }

  if (buttonElement.id === 'filter-discussed') {
    setDiscussionData(pictureContainerSelector, data);
    return;
  }

  createGallery(pictureContainerSelector, data);
}, Filters.DELAY);

const makeOnFiltersWrapperClick = (filtersWrapperElement, renderDebouncedData) => (evt) => {
  const buttonElement = evt.target.closest('.img-filters__button');

  if (!buttonElement || buttonElement.classList.contains('img-filters__button--active')) {
    return;
  }

  setActiveClass(filtersWrapperElement, buttonElement);
  renderDebouncedData(buttonElement);
};

function initFilters(pictureContainerSelector, data) {
  const filtersWrapperElement = document.querySelector('.img-filters');

  filtersWrapperElement.classList.remove('img-filters--inactive');

  const renderDebouncedData = makeRenderDebouncedData(pictureContainerSelector, data);
  const onFiltersWrapperClick = makeOnFiltersWrapperClick(filtersWrapperElement, renderDebouncedData);

  filtersWrapperElement.addEventListener('click', onFiltersWrapperClick);
}

export { initFilters };
