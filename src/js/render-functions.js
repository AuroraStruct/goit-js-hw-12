import SimpleLightbox from 'simplelightbox';
import 'simplelightbox/dist/simple-lightbox.min.css';

const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');
const loadMoreBtn = document.querySelector('.load-more');

const lightbox = new SimpleLightbox('.gallery a', {
  captionsData: 'alt',
  captionDelay: 250,
});

export function createGallery(images) {
  const markup = images
    .map(
      image => `
<li class="gallery-item">
<a class="gallery-link" href="${image.largeImageURL}">
<img class="gallery-image" src="${image.webformatURL}" alt="${image.tags}" />
<div class="info">
<p class="info-item"><b>Likes</b>${image.likes}</p>
<p class="info-item"><b>Views</b>${image.views}</p>
<p class="info-item"><b>Comments</b>${image.comments}</p>
<p class="info-item"><b>Downloads</b>${image.downloads}</p>
</div>
</a>
</li>
`
    )
    .join('');

  gallery.insertAdjacentHTML('beforeend', markup);
  lightbox.refresh();
}

export function clearGallery() {
  gallery.innerHTML = '';
}

export function showLoader() {
  loader.style.display = 'block';
}

export function hideLoader() {
  loader.style.display = 'none';
}

export function showLoadMoreButton() {
  loadMoreBtn.style.display = 'block';
}

export function hideLoadMoreButton() {
  loadMoreBtn.style.display = 'none';
}
