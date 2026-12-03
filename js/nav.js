// variables
const ham = document.querySelector('.nav__ham');
const menu = document.querySelector('.nav__menu');
const logo = document.querySelector('#contened__logo');
const hero = document.querySelector('.title-content');
const heroSub = document.querySelector('.subtitle-content');
const img = document.querySelector('#amgen-prc');
const heroEnlace = document.getElementById('boton-info');
const barras = document.querySelectorAll('.nav__ham span');
// const itemsMenu = document.querySelector('.nav__items');
const contacto = document.getElementById('contacto');
const nosotros = document.getElementById('nosotros');
const testimonio = document.getElementById('testimonios');
const servicios = document.getElementById('servicios');

// *** MENÚ RESPONSIVO *** //

ham.addEventListener('click', ()=>{
    
    menu.classList.toggle('activado');
    hero.classList.toggle('inactivo');
    heroSub.classList.toggle('inactivo');
    heroEnlace.classList.toggle('inactivo');
    img.classList.toggle('inactivo');
    ham.classList.toggle('rotate');
    barras.forEach(child =>{child.classList.toggle('animado')});
})

contacto.addEventListener('click', ()=>{
    menu.classList.toggle('activado');
    hero.classList.toggle('inactivo');
    heroSub.classList.toggle('inactivo');
    heroEnlace.classList.toggle('inactivo');
    img.classList.toggle('inactivo');
    ham.classList.toggle('rotate');
    barras.forEach(child =>{child.classList.toggle('animado')});
})

nosotros.addEventListener('click', ()=>{
    menu.classList.toggle('activado');
    hero.classList.toggle('inactivo');
    heroSub.classList.toggle('inactivo');
    heroEnlace.classList.toggle('inactivo');
    img.classList.toggle('inactivo');
    ham.classList.toggle('rotate');
    barras.forEach(child =>{child.classList.toggle('animado')});
})

testimonio.addEventListener('click', ()=>{
    menu.classList.toggle('activado');
    hero.classList.toggle('inactivo');
    heroSub.classList.toggle('inactivo');
    heroEnlace.classList.toggle('inactivo');
    img.classList.toggle('inactivo');
    ham.classList.toggle('rotate');
    barras.forEach(child =>{child.classList.toggle('animado')});
})

servicios.addEventListener('click', ()=>{
    menu.classList.toggle('activado');
    hero.classList.toggle('inactivo');
    heroSub.classList.toggle('inactivo');
    heroEnlace.classList.toggle('inactivo');
    img.classList.toggle('inactivo');
    ham.classList.toggle('rotate');
    barras.forEach(child =>{child.classList.toggle('animado')});
})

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
    
