const menu=document.querySelector('.menu'),nav=document.querySelector('.nav');
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});

// Gallery filters and keyboard-accessible photo viewer.
const galleryFilters = [...document.querySelectorAll('.gallery-filter')];
const galleryEvents = [...document.querySelectorAll('.gallery-event')];
galleryFilters.forEach(button => button.addEventListener('click', () => {
  galleryFilters.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  galleryEvents.forEach(event => event.hidden = button.dataset.filter !== 'all' && event.dataset.category !== button.dataset.filter);
}));
document.querySelector('[data-gallery-video-link]')?.addEventListener('click', () => {
  galleryFilters.find(button => button.dataset.filter === 'video')?.click();
});
const galleryDialog = document.querySelector('.gallery-dialog');
if (galleryDialog && typeof galleryDialog.showModal === 'function') {
  let photos = [], photoIndex = 0, trigger;
  const full = galleryDialog.querySelector('.gallery-full');
  const caption = galleryDialog.querySelector('.gallery-full-caption');
  function showPhoto(index) {
    photoIndex = (index + photos.length) % photos.length;
    const link = photos[photoIndex];
    full.src = link.href;
    full.alt = link.querySelector('img').alt;
    caption.textContent = full.alt + ' (' + (photoIndex + 1) + '/' + photos.length + ')';
  }
  document.querySelectorAll('.gallery-open').forEach(link => link.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    e.preventDefault();
    trigger=link;
    photos=[...link.closest('.gallery-event').querySelectorAll('.gallery-open')];
    showPhoto(photos.indexOf(link));
    galleryDialog.showModal();
  }));
  galleryDialog.querySelector('.gallery-prev').addEventListener('click',()=>showPhoto(photoIndex-1));
  galleryDialog.querySelector('.gallery-next').addEventListener('click',()=>showPhoto(photoIndex+1));
  galleryDialog.querySelector('.gallery-close').addEventListener('click',()=>galleryDialog.close());
  galleryDialog.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'){e.preventDefault();showPhoto(photoIndex-1);}
    if(e.key==='ArrowRight'){e.preventDefault();showPhoto(photoIndex+1);}
  });
  galleryDialog.addEventListener('close',()=>trigger?.focus());
}
