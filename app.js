const language = document.documentElement.lang === 'fr' ? 'fr' : 'en';
const labels = {
 en: { openMenu:'Open menu', closeMenu:'Close menu', share:'An open-world medieval fantasy RPG. Discover ETERNAL REALM.', thanks:'Thanks for sharing the journey.', copied:'The project link has been copied.', address:'Project website' },
 fr: { openMenu:'Ouvrir le menu', closeMenu:'Fermer le menu', share:'Un RPG médiéval fantasy en monde ouvert. Découvrez le projet.', thanks:'Merci de faire voyager le projet.', copied:'Le lien du projet a été copié.', address:'Adresse du projet' }
}[language];
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu(){menuButton.setAttribute('aria-expanded','false');navigation.classList.remove('open');menuButton.setAttribute('aria-label',labels.openMenu);}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));navigation.classList.toggle('open',open);menuButton.setAttribute('aria-label',open?labels.closeMenu:labels.openMenu);});
navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const frenchPlaces={
 valbrume:{image:'assets/valbrume.png',title:'Valbrume',alt:'Les maisons de bois et de chaume de Valbrume, séparées par des chemins de terre',copy:'Des chemins boueux, des maisons de chaume et la chaleur d’une guilde. C’est ici qu’on reprend son souffle avant de repartir.',position:'50% 45%'},
 aureval:{image:'assets/aureval.png',title:'Auréval',alt:'Une grande place pavée et les bâtiments aux toits bleus de la capitale Auréval',copy:'Des places ouvertes, de hautes façades et une autre échelle de vie. La capitale change le regard après les villages et les longues routes.',position:'50% 46%'},
 cascade:{image:'assets/cascade.png',title:'Hors des murs',alt:'Une cascade et des vestiges de pierre au cœur de la forêt',copy:'Une fois les dernières maisons derrière soi, le paysage reprend sa place. Des bois, des haltes et des ruines donnent envie de faire un détour.',position:'50% 50%'}
};
const englishPlaces={
 valbrume:{image:'assets/valbrume.png',title:'Valbrume',alt:'Timber and thatch houses beside the muddy lanes of Valbrume',copy:'Muddy lanes, thatched roofs and a warm welcome at the guild. Somewhere to catch your breath before setting out again.',position:'50% 45%'},
 aureval:{image:'assets/aureval.png',title:'Auréval',alt:'An open stone square and blue-roofed buildings in Auréval, the capital',copy:'Open squares, tall façades and life on a different scale. After the villages and the long roads, the capital offers a change of pace.',position:'50% 46%'},
 cascade:{image:'assets/cascade.png',title:'Beyond the walls',alt:'A waterfall and old stone ruins deep in the forest',copy:'Once the last houses are behind you, the landscape opens up. Woodland, wayside stops and old ruins make a detour hard to resist.',position:'50% 50%'}
};
const places=language==='fr'?frenchPlaces:englishPlaces;
const tabs=[...document.querySelectorAll('[data-place]')];
function selectPlace(tab,focus=false){const place=places[tab.dataset.place];tabs.forEach(t=>{const selected=t===tab;t.setAttribute('aria-selected',String(selected));t.tabIndex=selected?0:-1;});const image=document.querySelector('#world-image');image.src=place.image;image.alt=place.alt;image.style.objectPosition=place.position;document.querySelector('#place-title').textContent=place.title;document.querySelector('#place-copy').textContent=place.copy;document.querySelector('#world-panel').setAttribute('aria-labelledby',tab.id);if(focus)tab.focus();}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>selectPlace(tab));tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=(i+1)%tabs.length;else if(e.key==='ArrowLeft')next=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();selectPlace(tabs[next],true);});});
const gallery=language==='fr'?
 [{src:'assets/capture-village.png',title:'Les ruelles de Valbrume',alt:'Capture du prototype : exploration de Valbrume avec le personnage et son interface de jeu'},{src:'assets/capture-donjon.png',title:'Sous les scellés',alt:'Capture du prototype : une expédition dans une salle de donjon'},{src:'assets/capture-capitale.png',title:'Le marché d’Auréval',alt:'Capture du prototype : la place du marché de la capitale Auréval'}]:
 [{src:'assets/capture-village.png',title:'The streets of Valbrume',alt:'Prototype screenshot: exploring Valbrume with the player and game interface visible'},{src:'assets/capture-donjon.png',title:'Beneath the seals',alt:'Prototype screenshot: a dungeon expedition'},{src:'assets/capture-capitale.png',title:'The market of Auréval',alt:'Prototype screenshot: the market square in Auréval, the capital'}];
const dialog=document.querySelector('#lightbox');let galleryIndex=0,lastGalleryTrigger;
function showImage(index){galleryIndex=(index+gallery.length)%gallery.length;const item=gallery[galleryIndex];const img=document.querySelector('#lightbox-image');img.src=item.src;img.alt=item.alt;document.querySelector('#lightbox-title').textContent=item.title;document.querySelector('#image-position').textContent=`${galleryIndex+1} / ${gallery.length}`;}
document.querySelectorAll('[data-gallery]').forEach(button=>button.addEventListener('click',()=>{lastGalleryTrigger=button;showImage(Number(button.dataset.gallery));dialog.showModal();document.body.classList.add('scroll-locked');}));
document.querySelector('.lightbox-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>{document.body.classList.remove('scroll-locked');lastGalleryTrigger?.focus();});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();showImage(galleryIndex+1);}if(e.key==='ArrowLeft'){e.preventDefault();showImage(galleryIndex-1);}});
document.querySelector('#previous-image').addEventListener('click',()=>showImage(galleryIndex-1));document.querySelector('#next-image').addEventListener('click',()=>showImage(galleryIndex+1));
document.querySelector('#share-project').addEventListener('click',async()=>{const status=document.querySelector('#share-status');const url=window.location.origin+window.location.pathname;try{if(navigator.share){await navigator.share({title:'ETERNAL REALM',text:labels.share,url});status.textContent=labels.thanks;}else if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(url);status.textContent=labels.copied;}else{const field=document.createElement('textarea');field.value=url;field.style.position='fixed';field.style.opacity='0';document.body.append(field);field.select();const copied=document.execCommand('copy');field.remove();status.textContent=copied?labels.copied:`${labels.address}: ${url}`;}}catch(error){if(error.name!=='AbortError')status.textContent=`${labels.address}: ${url}`;}});
