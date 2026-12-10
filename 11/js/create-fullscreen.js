import { isEscapeKey, setImg, closePopupElem } from './utils.js';
import { COMMENTS_DISPLAY, CommentConfig } from './configs.js';
import { createCommentsFragment } from './create-comments-fragment.js';

// Функция создает полноэкранный экран
function createFullscreen(fullScreenElem, {
  url,
  description,
  likes: likesCount,
  comments
}) {
  const fullScreenPicture = fullScreenElem.querySelector('.big-picture__img img');
  const likesCountElem = fullScreenElem.querySelector('.likes-count');
  const commentsShownCountElem = fullScreenElem.querySelector('.social__comment-shown-count');
  const commentsTotalCountElem = fullScreenElem.querySelector('.social__comment-total-count');
  const commentsListElem = fullScreenElem.querySelector('.social__comments');
  const pictureDescription = fullScreenElem.querySelector('.social__caption');
  const commentsLoaderBtn = fullScreenElem.querySelector('.comments-loader');
  const closeBtn = fullScreenElem.querySelector('.big-picture__cancel');
  const totalComments = comments.length;
  let shownCommentsCount = Math.min(COMMENTS_DISPLAY, totalComments);
  const formAbortController = new AbortController();
  const { signal } = formAbortController;
  commentsLoaderBtn.classList.remove('hidden');

  setImg(fullScreenPicture, url, description);
  likesCountElem.textContent = likesCount;
  commentsShownCountElem.textContent = shownCommentsCount;
  commentsTotalCountElem.textContent = totalComments;
  pictureDescription.textContent = description;
  commentsListElem.innerHTML = '';

  commentsListElem.append(createCommentsFragment(comments, 0, COMMENTS_DISPLAY, totalComments, CommentConfig));

  if (COMMENTS_DISPLAY >= totalComments) {
    commentsLoaderBtn.classList.add('hidden');
  }

  const addCommentsToView = () => {
    const nextMaxCommentsCount = shownCommentsCount + COMMENTS_DISPLAY;
    commentsShownCountElem.textContent = Math.min(nextMaxCommentsCount, totalComments);

    commentsListElem.append(createCommentsFragment(comments, shownCommentsCount, nextMaxCommentsCount, totalComments, CommentConfig));
    shownCommentsCount = nextMaxCommentsCount;

    if (nextMaxCommentsCount >= totalComments) {
      commentsLoaderBtn.classList.add('hidden');
    }
  };

  const onEscapeKeydown = (evt) => {
    if (isEscapeKey(evt)) {
      closePopupElem(fullScreenElem, formAbortController);
    }
  };

  const onClosePictureClicked = (evt) => {
    evt.preventDefault();
    closePopupElem(fullScreenElem, formAbortController);
  };

  document.addEventListener('keydown', onEscapeKeydown, { signal });
  closeBtn.addEventListener('click', onClosePictureClicked, { signal });
  commentsLoaderBtn.addEventListener('click', addCommentsToView, { signal });

  document.body.classList.add('modal-open');
  fullScreenElem.classList.remove('hidden');
}

export { createFullscreen };
