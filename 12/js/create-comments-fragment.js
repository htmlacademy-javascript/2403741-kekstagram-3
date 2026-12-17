import { createComment } from './create-comment.js';

const createCommentsFragment = (comments, startElement, endElement, commentsCount, commentConfig) => {
  const commentsFragment = document.createDocumentFragment();

  for (let i = startElement; i < endElement && i < commentsCount; i++) {
    commentsFragment.append(createComment(comments[i], commentConfig));
  }

  return commentsFragment;
};

export { createCommentsFragment };
