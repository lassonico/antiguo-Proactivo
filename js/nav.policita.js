const ham = document.querySelector('.nav__ham');
const menu = document.querySelector('.nav__menu');
const logo = document.querySelector('#contened__logo');
const hero = document.querySelector('.hero__text');
const barras = document.querySelectorAll('.nav__ham span');
const barraMenuPolitica = document.querySelectorAll('.nav__ham2 span')

// *** MENÚ RESPONSIVO *** //

ham.addEventListener('click', ()=>{
    menu.classList.toggle('activado');
    ham.classList.toggle('rotate');
    barras.forEach(child =>{child.classList.toggle('animado')});
    barraMenuPolitica.forEach(child =>{child.classList.toggle('animado')});
})
