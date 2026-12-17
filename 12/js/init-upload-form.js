import { isFileImg } from './utils.js';
import { createUploadForm } from './create-upload-form.js';

function initUploadForm() {
  const imgUploadButton = document.querySelector('.img-upload__input');

  const onUploadImgChange = (evt) => {
    const uploadFile = evt.target.files[0];

    if (!uploadFile || !isFileImg(uploadFile)) {
      return;
    }

    createUploadForm(uploadFile);
  };

  imgUploadButton.addEventListener('change', onUploadImgChange);
}

export { initUploadForm };
