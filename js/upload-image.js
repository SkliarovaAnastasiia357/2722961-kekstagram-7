const imagePreview = document.querySelector('.img-upload__preview img');
const effectsPreviews = document.querySelectorAll('.effects__preview');

const FILE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

let currentUrl = null;

const loadImage = (file) => {
  if (!FILE_TYPES.includes(file.type)) {
    return false;
  }

  if (currentUrl) {
    URL.revokeObjectURL(currentUrl);
  }
  currentUrl = URL.createObjectURL(file);

  imagePreview.src = currentUrl;
  effectsPreviews.forEach((preview) => {
    preview.style.backgroundImage = `url(${currentUrl})`;
  });

  return true;
};

export { loadImage };
