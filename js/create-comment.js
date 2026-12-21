function createComment({ avatar, message, name }, { WIDTH, HEIGHT }) {
  const commentElement = document.createElement('li');
  commentElement.classList.add('social__comment');

  const commentImgElement = document.createElement('img');
  commentImgElement.classList.add('social__picture');
  commentImgElement.src = avatar;
  commentImgElement.alt = name;
  commentImgElement.width = WIDTH;
  commentImgElement.height = HEIGHT;

  const commentTextElement = document.createElement('p');
  commentTextElement.classList.add('social__text');
  commentTextElement.textContent = message;

  commentElement.append(commentImgElement);
  commentElement.append(commentTextElement);

  return commentElement;
}

export { createComment };
