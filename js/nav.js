// variables
const ham = document.querySelector('.nav__ham');
const menu = document.querySelector('.nav__menu');
const logo = document.querySelector('#contened__logo');
const hero = document.querySelector('.title-content');
const heroSub = document.querySelector('.subtitle-content');
const img = document.querySelector('#amgen-prc');
const heroEnlace = document.getElementById('boton-info');
const barras = document.querySelectorAll('.nav__ham span');

// *** MENÚ RESPONSIVO *** //

const toggleMenu = () => {
    menu.classList.toggle('activado');
    hero.classList.toggle('inactivo');
    heroSub.classList.toggle('inactivo');
    heroEnlace.classList.toggle('inactivo');
    img.classList.toggle('inactivo');
    ham.classList.toggle('rotate');
    barras.forEach(child =>{child.classList.toggle('animado')});
};

const closeMenu = () => {
    if (!menu.classList.contains('activado')) return;
    menu.classList.remove('activado');
    hero.classList.remove('inactivo');
    heroSub.classList.remove('inactivo');
    heroEnlace.classList.remove('inactivo');
    img.classList.remove('inactivo');
    ham.classList.remove('rotate');
    barras.forEach(child =>{child.classList.remove('animado')});
};

ham.addEventListener('click', toggleMenu);

// *** NAVEGACIÓN SIN MOSTRAR EL HASH EN LA URL *** //

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        const hash = link.getAttribute('href');
        if (!hash || hash === '#' || hash.length < 2) return;
        const target = document.querySelector(hash);
        if (!target) return;
        e.preventDefault();
        closeMenu();
        target.scrollIntoView({ behavior: 'smooth' });
        history.replaceState(null, '', window.location.pathname + window.location.search);
    });
});

// Si se llega desde otra página (ej: /#contact), se limpia el hash de la URL
window.addEventListener('load', () => {
    if (!window.location.hash) return;
    const target = document.querySelector(window.location.hash);
    if (target) target.scrollIntoView();
    history.replaceState(null, '', window.location.pathname + window.location.search);
});

// *** BOTON SCROLL TOP *** //  

document.addEventListener('DOMContentLoaded', ()=>{
    const up = document.getElementById('btnIrArriba');
    const nav = document.querySelector('.nav');
    const logotipo = document.querySelector('.nav__logo');
    const navMovil = document.querySelector('.contenedor-menu-responsive');
    const obtener_pixele_inicio = ()=> document.documentElement.scrollTop || document.body.scrollTop;
    const indicadorScroll = () =>{
        const barraScroll = document.getElementById('btnIrArriba');
        if(obtener_pixele_inicio() > 25 ){
            navMovil.classList.add('nav-fijo');
        }else{
            navMovil.classList.remove('nav-fijo');
        }
        if(obtener_pixele_inicio() > 70 ){
            barraScroll.classList.add('btnIrArriba--disabled');
        }else{
            barraScroll.classList.remove('btnIrArriba--disabled');
        }
        if(obtener_pixele_inicio() > 5500){
            nav.classList.add('arriba');
            logotipo.classList.add('arriba');
        }else{
            nav.classList.remove('arriba');
            logotipo.classList.remove('arriba');
        }
        
    }
    window.addEventListener('scroll', indicadorScroll);
})
    
