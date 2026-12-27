import Splide from '@splidejs/splide';

export function initGalleries() {
  document.querySelectorAll('.splide').forEach(element => {
    const { prev, next } = element.dataset;
    const gallery = new Splide(element, {
      type: 'loop',
      autoWidth: true,
      pagination: false,
      keyboard: 'focused',
      i18n: { prev, next, first: next, last: prev }
    });

    gallery.on('overflow', overflowing => {
      gallery.go(0);
      gallery.options = {
        arrows: overflowing,
        drag: overflowing,
        clones: overflowing ? undefined : 0
      };
    });

    gallery.mount();
  });
}
