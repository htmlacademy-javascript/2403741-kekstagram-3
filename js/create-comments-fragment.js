import { createComment } from './create-comment.js';

function createCommentsFragment(comments, startIndex, endIndex, commentsCount, commentConfig) {
  const commentsFragment = document.createDocumentFragment();

  for (let i = startIndex; i < endIndex && i < commentsCount; i++) {
    commentsFragment.append(createComment(comments[i], commentConfig));
  }

  return commentsFragment;
}

export { createCommentsFragment };
