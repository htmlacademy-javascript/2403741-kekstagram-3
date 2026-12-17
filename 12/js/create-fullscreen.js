import { isEscapeKey, setImg, closePopupElement } from './utils.js';
import { COMMENTS_DISPLAY, CommentConfig } from './configs.js';
import { createCommentsFragment } from './create-comments-fragment.js';

function createFullscreen(fullScreenElement, {
  url,
  description,
  likes: likesCount,
  comments
}) {
  const fullScreenPicture = fullScreenElement.querySelector('.big-picture__img img');
  const likesCountElement = fullScreenElement.querySelector('.likes-count');
  const commentsShownCountElement = fullScreenElement.querySelector('.social__comment-shown-count');
  const commentsTotalCountElement = fullScreenElement.querySelector('.social__comment-total-count');
  const commentsListElement = fullScreenElement.querySelector('.social__comments');
  const pictureDescription = fullScreenElement.querySelector('.social__caption');
  const commentsLoaderButton = fullScreenElement.querySelector('.comments-loader');
  const closeButton = fullScreenElement.querySelector('.big-picture__cancel');
  const totalComments = comments.length;
  let shownCommentsCount = Math.min(COMMENTS_DISPLAY, totalComments);
  const fullscreenAbortController = new AbortController();
  const { signal } = fullscreenAbortController;
  commentsLoaderButton.classList.remove('hidden');

  setImg(fullScreenPicture, url, description);
  likesCountElement.textContent = likesCount;
  commentsShownCountElement.textContent = shownCommentsCount;
  commentsTotalCountElement.textContent = totalComments;
  pictureDescription.textContent = description;
  commentsListElement.innerHTML = '';

  commentsListElement.append(createCommentsFragment(comments, 0, COMMENTS_DISPLAY, totalComments, CommentConfig));

  if (COMMENTS_DISPLAY >= totalComments) {
    commentsLoaderButton.classList.add('hidden');
  }

  const onCommentsLoadButtonClick = () => {
    const nextMaxCommentsCount = shownCommentsCount + COMMENTS_DISPLAY;
    commentsShownCountElement.textContent = Math.min(nextMaxCommentsCount, totalComments);

    commentsListElement.append(createCommentsFragment(comments, shownCommentsCount, nextMaxCommentsCount, totalComments, CommentConfig));
    shownCommentsCount = nextMaxCommentsCount;

    if (nextMaxCommentsCount >= totalComments) {
      commentsLoaderButton.classList.add('hidden');
    }
  };

  const onDocumentKeydown = (evt) => {
    if (isEscapeKey(evt)) {
      closePopupElement(fullScreenElement, fullscreenAbortController);
    }
  };

  const onClosePictureClick = (evt) => {
    evt.preventDefault();
    closePopupElement(fullScreenElement, fullscreenAbortController);
  };

  document.addEventListener('keydown', onDocumentKeydown, { signal });
  closeButton.addEventListener('click', onClosePictureClick, { signal });
  commentsLoaderButton.addEventListener('click', onCommentsLoadButtonClick, { signal });

  document.body.classList.add('modal-open');
  fullScreenElement.classList.remove('hidden');
}

export { createFullscreen };
