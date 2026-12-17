import { getTemplate } from './utils.js';

function createPictures(pictureContainer, picturesData, renderConfig) {
  const picturesInfo = new WeakMap();
  const picturesList = document.querySelector(pictureContainer);
  const picturesFragment = document.createDocumentFragment();

  const elementsToRemove = picturesList.querySelectorAll(renderConfig.TEMPLATE_ROOT);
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
    const pictureTemplate = getTemplate(TEMPLATE_NAME, TEMPLATE_ROOT);

    const img = pictureTemplate.querySelector('img');
    img.src = url;
    img.alt = description;

    const likes = pictureTemplate.querySelector(TEMPLATE_LIKES);
    likes.textContent = likesCount;

    const comments = pictureTemplate.querySelector(TEMPLATE_COMMENTS);
    comments.textContent = commentsCount;

    return pictureTemplate;
  };

  picturesData.forEach((pictureData) => {
    const picture = createPicture(pictureData, renderConfig);
    picturesInfo.set(picture, pictureData);
    picturesFragment.append(picture);
  });

  picturesList.append(picturesFragment);

  return picturesInfo;
}

export { createPictures };
