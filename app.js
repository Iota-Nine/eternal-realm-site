'use strict';
const content = JSON.parse(document.querySelector('#site-data').textContent);
const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', content.menu);
  navigation.classList.remove('open');
}
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? content.closeMenu : content.menu);
  navigation.classList.toggle('open', open);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
document.addEventListener('click', event => { if (!event.target.closest('.header')) closeMenu(); });

function bindTabs(kind, items, render) {
  const tabs = [...document.querySelectorAll(`[data-${kind}]`)];
  function select(index, focus = false) {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
    });
    const item = items.find(value => value.key === tabs[index].dataset[kind]);
    render(item);
    document.querySelector(`#${kind}-panel`).setAttribute('aria-labelledby', tabs[index].id);
    if (focus) tabs[index].focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(index));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      select(next, true);
    });
  });
}

bindTabs('place', content.places, item => {
  const image = document.querySelector('#place-image');
  image.src = item.image;
  image.alt = item.alt;
  image.style.objectPosition = item.position;
  document.querySelector('#place-tag').textContent = item.tag;
  document.querySelector('#place-title').textContent = item.name;
  document.querySelector('#place-description').textContent = item.copy;
  document.querySelector('#place-detail').textContent = item.detail;
});
bindTabs('path', content.paths, item => {
  const image = document.querySelector('#path-image');
  image.src = item.image;
  image.alt = item.alt;
  image.style.objectPosition = item.key === 'artisan' ? '50% 70%' : '50% 50%';
  document.querySelector('#path-caption').textContent = item.caption;
  document.querySelector('#path-status').textContent = item.status;
  document.querySelector('#path-status').className = `status ${item.stage}`;
  document.querySelector('#path-title').textContent = item.title;
  document.querySelector('#path-description').textContent = item.copy;
  document.querySelector('#path-points').replaceChildren(...item.points.map(text => {
    const line = document.createElement('li');
    line.textContent = text;
    return line;
  }));
});

const dialog = document.querySelector('#lightbox');
let galleryIndex = 0;
let galleryTrigger;
function showImage(index) {
  galleryIndex = (index + content.gallery.length) % content.gallery.length;
  const item = content.gallery[galleryIndex];
  document.querySelector('#lightbox-title').textContent = item.title;
  const image = document.querySelector('#lightbox-image');
  image.src = item.src;
  image.alt = item.alt;
  document.querySelector('#image-position').textContent = `${galleryIndex + 1} / ${content.gallery.length}`;
}
document.querySelectorAll('[data-gallery]').forEach(button => button.addEventListener('click', () => {
  galleryTrigger = button;
  showImage(Number(button.dataset.gallery));
  dialog.showModal();
  document.body.classList.add('scroll-locked');
}));
document.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('scroll-locked');
  galleryTrigger?.focus();
});
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    showImage(galleryIndex + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
document.querySelector('#previous-image').addEventListener('click', () => showImage(galleryIndex - 1));
document.querySelector('#next-image').addEventListener('click', () => showImage(galleryIndex + 1));

document.querySelector('#share-project').addEventListener('click', async () => {
  const status = document.querySelector('#share-status');
  const url = document.querySelector('link[rel="canonical"]').href;
  try {
    if (navigator.share) {
      await navigator.share({ title: 'ETERNAL REALM', text: content.shareText, url });
      status.textContent = content.shared;
    } else if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(url);
      status.textContent = content.copied;
    } else {
      status.textContent = `${content.address}: ${url}`;
    }
  } catch (error) {
    if (error.name !== 'AbortError') status.textContent = `${content.address}: ${url}`;
  }
});
