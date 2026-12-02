const scenes = [
...document.querySelectorAll('.scene')
];

const dots = [
...document.querySelectorAll('.nav-dot')
];

function showScene(id) {

scenes.forEach(scene => {

scene.classList.toggle(
  'active',
  scene.id === id
);
});

dots.forEach(dot => {

dot.classList.toggle(
  'active',
  dot.dataset.go === id
);
});

window.scrollTo({
top: 0,
behavior: 'smooth'
});

}

// الانتقال بين المشاهد

document.querySelectorAll('[data-next]').forEach(button => {

button.addEventListener('click', () => {

showScene(button.dataset.next);
});

});

// التنقل من النقاط أسفل الشاشة

dots.forEach(dot => {

dot.addEventListener('click', () => {

showScene(dot.dataset.go);
});

});