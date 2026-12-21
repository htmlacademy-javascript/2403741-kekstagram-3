import { getTemplate } from './utils.js';

function createPictures(pictureContainerSelector, picturesData, renderConfig) {
  const picturesInfo = new WeakMap();
  const picturesListElement = document.querySelector(pictureContainerSelector);
  const picturesFragment = document.createDocumentFragment();

  const elementsToRemove = picturesListElement.querySelectorAll(renderConfig.TEMPLATE_ROOT);
  elementsToRemove.forEach((element) => element.remove());

  const createPicture = (
    {
      url,
      description,
      likes: likesCount,
      comments: {
        length: commentsCount
      }
    },
    {
      TEMPLATE_NAME,
      TEMPLATE_ROOT,
      TEMPLATE_LIKES,
      TEMPLATE_COMMENTS
    }) => {
    const pictureElement = getTemplate(TEMPLATE_NAME, TEMPLATE_ROOT);

    const imgElement = pictureElement.querySelector('img');
    imgElement.src = url;
    imgElement.alt = description;

    const likesElement = pictureElement.querySelector(TEMPLATE_LIKES);
    likesElement.textContent = likesCount;

    const commentsElement = pictureElement.querySelector(TEMPLATE_COMMENTS);
    commentsElement.textContent = commentsCount;

    return pictureElement;
  };

  picturesData.forEach((pictureData) => {
    const pictureElement = createPicture(pictureData, renderConfig);
    picturesInfo.set(pictureElement, pictureData);
    picturesFragment.append(pictureElement);
  });

  picturesListElement.append(picturesFragment);

  return picturesInfo;
}

export { createPictures };
