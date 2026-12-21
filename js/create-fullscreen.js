import { isEscapeKey, setImg, closePopupElement } from './utils.js';
import { COMMENTS_DISPLAY, CommentConfig } from './configs.js';
import { createCommentsFragment } from './create-comments-fragment.js';

const makeOnDocumentKeydown = (bigPictureContainerElement, abortController) => (evt) => {
  if (isEscapeKey(evt)) {
    closePopupElement(bigPictureContainerElement, abortController);
  }
};

const makeOnClosePictureClick = (bigPictureContainerElement, abortController) => (evt) => {
  evt.preventDefault();
  closePopupElement(bigPictureContainerElement, abortController);
};

function createFullscreen(fullscreenElements, {
  url,
  description,
  likes: likesCount,
  comments
}) {
  const {
    bigPictureContainerElement,
    fullscreenPictureElement,
    likesCountElement,
    commentsShownCountElement,
    commentsTotalCountElement,
    commentsListElement,
    pictureDescriptionElement,
    commentsLoaderButtonElement,
    closeButtonElement
  } = fullscreenElements;
  const totalComments = comments.length;
  let shownCommentsCount = Math.min(COMMENTS_DISPLAY, totalComments);
  const fullscreenAbortController = new AbortController();
  const { signal } = fullscreenAbortController;
  commentsLoaderButtonElement.classList.remove('hidden');

  setImg(fullscreenPictureElement, url, description);
  likesCountElement.textContent = likesCount;
  commentsShownCountElement.textContent = shownCommentsCount;
  commentsTotalCountElement.textContent = totalComments;
  pictureDescriptionElement.textContent = description;
  commentsListElement.innerHTML = '';

  commentsListElement.append(createCommentsFragment(comments, 0, COMMENTS_DISPLAY, totalComments, CommentConfig));

  if (COMMENTS_DISPLAY >= totalComments) {
    commentsLoaderButtonElement.classList.add('hidden');
  }

  const onCommentsLoadButtonClick = () => {
    const nextMaxCommentsCount = shownCommentsCount + COMMENTS_DISPLAY;
    commentsShownCountElement.textContent = Math.min(nextMaxCommentsCount, totalComments);

    commentsListElement.append(createCommentsFragment(comments, shownCommentsCount, nextMaxCommentsCount, totalComments, CommentConfig));
    shownCommentsCount = nextMaxCommentsCount;

    if (nextMaxCommentsCount >= totalComments) {
      commentsLoaderButtonElement.classList.add('hidden');
    }
  };

  const onDocumentKeydown = makeOnDocumentKeydown(bigPictureContainerElement, fullscreenAbortController);
  const onClosePictureClick = makeOnClosePictureClick(bigPictureContainerElement, fullscreenAbortController);

  document.addEventListener('keydown', onDocumentKeydown, { signal });
  closeButtonElement.addEventListener('click', onClosePictureClick, { signal });
  commentsLoaderButtonElement.addEventListener('click', onCommentsLoadButtonClick, { signal });

  document.body.classList.add('modal-open');
  bigPictureContainerElement.classList.remove('hidden');
}

export { createFullscreen };
