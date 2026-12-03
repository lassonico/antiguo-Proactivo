
const formulario = document.getElementById('formulario');
const nombre = document.querySelector('#nombre');
const apellido = document.querySelector('#apellido');
const edad = document.querySelector('#edad');
const telefono = document.querySelector('#telefono');
const email = document.querySelector('#email');
const actividad = document.querySelector('#actividad');
const fondo = document.querySelector('#fondo');
const institucion = document.querySelector('#institucion');
const aceptarTerminos = document.querySelector('#invalidCheck');

const er = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
const ter = /^\d{10}$/;
const edader = /^[0-9]+$/;

const mensaje = {
    nombre: '¡Ingresa tu nombre por favor!',
    nombre2: '¡Ingresa tu nombre de forma correcta! Sólo texto y sin tildes',
    apellido: '¡Ingresa tu apellido por favor!',
    apellido2: '¡Ingresa tu apellido de forma correcta! Sólo texto y sin tildes',
    edad: '¡Falta tu edad!',
    edad2: '¡Tu edad debe ser en número!',
    telefono: '¡Ingresa tu WhatsApp por favor!',
    telefono2: '¡Ingresa un WhatsApp válido!',
    correo: '¡Ingresa tu email por favor!',
    correo2: '¡Ingresa un correo válido por favor!',
    actividades: {
        actividadselect: '¡Selecciona tu actividad por favor',
        pensionado:'Selecciona el fondo de pensión al que perteneces',
        empleado: '¡Cuéntanos donde laboras!'
    },
    terminos: '¡SÓLO ACEPTA TERMINOS Y LISTO!',
    exito: '¡EXCELENTE TUS DATOS SE ENVIARON CORRECTAMENTE!'
}

formulario.addEventListener('submit', (e)=>{
    e.preventDefault()
    e.stopPropagation()

    const data = new FormData(formulario)
    
    if(!data.get('nombre').trim()){
        console.log('sin nombre')
        alertas(mensaje.nombre)
        campoErr(nombre)
        return
    }
        campoOk(nombre)

    if(!data.get('apellido').trim()){
        console.log('sin apellido')
        alertas(mensaje.apellido)
        campoErr(apellido)
        return
    }
        campoOk(apellido)

    if(!data.get('edad').trim()){
        console.log('sin edad ingresada')
        alertas(mensaje.edad)
        campoErr(edad)
        return
    }
    campoOk(edad)

    if(!edader.test(edad.value)){
        console.log('edad inválida')
        alertas(mensaje.edad2)
        campoErr(edad)
        return
    }
    campoOk(edad)

    if(!data.get('telefono').trim()){
        console.log('sin telefono')
        alertas(mensaje.telefono)
        campoErr(telefono)
        return
    }
        campoOk(telefono)

    if(!ter.test(telefono.value)){
        console.log('Ingresó un telefono inválido')
        campoErr(telefono)
        alertas(mensaje.telefono2)
        return
    }
        campoOk(telefono)
    
    if(!data.get('email').trim()){
        console.log('sin correo electrónico detectado')
        alertas(mensaje.correo)
        campoErr(email)
        return
    }
        campoOk(email)
    
    if(!er.test(email.value)){
        console.log('Correo electrónico inválido')
        campoErr(email)
        alertas(mensaje.correo2)
        return
    }
        campoOk(email)
    

    if(data.get('actividad') == 0){
        console.log('no selecciono actividad')
        alertas(mensaje.actividades.actividadselect)
        campoErr(actividad)
        return
    }
        campoOk(actividad)

    if(data.get('selecciona__fondo') == 'ninguno' && data.get('actividad') == 'pensionado'){
        alertas(mensaje.actividades.pensionado)
        campoErr(fondo)
        return
    }
        campoOk(fondo)

    if(data.get('institucion') == '' && data.get('actividad') == 'empleado'){
        alertas(mensaje.actividades.empleado)
        campoErr(institucion)
        return
    }
        campoOk(institucion)

    if(!data.get('terminos')){
        alertas(mensaje.terminos)
        campoErr(aceptarTerminos)
        aceptarTerminos.focus()
        return
    }
    campoOk(aceptarTerminos)

    console.log('todos los campos completos')

    fetch('formulario.php', {
        method: 'POST',
        body: data
    })
        .then(res => res.json())
        .then(datos => {

            console.log(datos)

            if(datos.error){
                switch(datos.campo){
                    case 'nombre':
                        alertas(mensaje.nombre2)
                        campoErr(nombre)
                        break
                    case 'apellido':
                        alertas(mensaje.apellido2)
                        campoErr(apellido)
                        break
                    case 'edad':
                        alertas(mensaje.edad2)
                        campoErr(edad)
                        break
                    case 'telefono':
                        alertas(mensaje.telefono2)
                        campoErr(telefono)
                        break
                    case 'email':
                        alertas(mensaje.correo2)
                        campoErr(email)
                        break
                    case 'actividad':
                        alertas(mensaje.actividades.actividadselect)
                        campoErr(actividad)
                        break
                    case 'fondo':
                        alertas(mensaje.actividades.pensionado)
                        campoErr(fondo)
                        break
                    case 'institucion':
                        alertas(mensaje.actividades.empleado)
                        campoErr(institucion)
                        break
                    case 'terminos':
                        alertas(mensaje.terminos)
                        campoErr(aceptarTerminos)
                        break
                    default:
                        alertas('¡Ocurrió un error, inténtalo de nuevo en un rato!')
                        break
                }
                return
            }

            enviando()
        })
        .catch( e => {
            console.log(e)
            alertas('¡No pudimos enviar tus datos, inténtalo de nuevo en un rato!')
        })
})

// --- FUNCIONES ---

function campoOk(campo){
    campo.classList.remove('is-invalid')
    campo.classList.add('is-valid')
}
function campoErr(campo){
    campo.classList.add('is-invalid')
    campo.classList.remove('is-valid')
    campo.focus()
}

function alertas(mensaje){
    const Toast = Swal.mixin({
        toast: true,
        position: 'top-end',
        icon: 'error',
        showConfirmButton: false,
        timer: 4000,
        timerProgressBar: true,
        didOpen: (toast) => {
          toast.addEventListener('mouseenter', Swal.stopTimer)
          toast.addEventListener('mouseleave', Swal.resumeTimer)
        }
    })
    Toast.fire({
        background: '#cdf2ff',
        icon: 'error',
        title: mensaje
    });
    
}

function enviando(){
    const nav = document.querySelector('.contenedor-menu-responsive');
    const spenners = document.getElementById('speener');
    const btenviardatos = document.getElementById('submit-container');
    const btnIrArriba = document.getElementById('btnIrArriba');

    spenners.classList.remove('d-none')
    btenviardatos.classList.add('d-none')
    nav.classList.add('d-none')
    btnIrArriba.classList.add('d-none')

    setTimeout(() => {

        limpiarForm()
        spenners.classList.add('d-none')
        btenviardatos.classList.remove('d-none')
        nav.classList.remove('d-none')
        btnIrArriba.classList.remove('d-none')

        Swal.fire({
            icon: 'success',
            title: '¡EXCELENTE!',
            text: '¡Tus datos se enviaron correctamente! Pronto uno de nuestros profesionales en libranza te contactará',
            backdrop: '#000000cb',
            confirmButtonColor: '#0c6c8e',
            footer: '<a href="https://www.facebook.com/proactivosoluciones" style="text-decoration: none" target="_blank">Síguenos en facebook</a>'
          })
    }, 1500);
}

function limpiarForm(){
    console.log('mensaje enviado con éxito!')
    formulario.reset()
    nombre.classList.remove('is-valid')
    apellido.classList.remove('is-valid')
    edad.classList.remove('is-valid')
    telefono.classList.remove('is-valid')
    email.classList.remove('is-valid')
    edad.classList.remove('is-valid')
    actividad.classList.remove('is-valid')
    fondo.classList.remove('is-valid')
    institucion.classList.remove('is-valid')
    aceptarTerminos.classList.remove('is-valid')
    aceptarTerminos.classList.remove('is-invalid')
}
setOcupacion()
function setOcupacion(){

    const actividad = document.getElementById('actividad');
    const fondoContenedor = document.querySelector('.fondo-content');
    const empleadoContenedor =  document.querySelector('.empleados');
    const contenedor = document.querySelector('#contact')

    actividad.addEventListener('change', () => {
        if(actividad.value == 'pensionado'){  
            console.log('me diste click en pensionado')
            fondoContenedor.classList.remove('d-none');
            empleadoContenedor.classList.add('d-none');
        }
        if(actividad.value == 'empleado'){
            console.log('diste click en empleado')
            empleadoContenedor.classList.remove('d-none');
            fondoContenedor.classList.add('d-none');
        }
        if(actividad.value == 0){
            fondoContenedor.classList.add('d-none');
            empleadoContenedor.classList.add('d-none');
        }
    });
}

function empleados(){
    if(institucion.value == ''){
        console.log('no ingresó la institución')
        campoErr(institucion)
        return
    }
    campoOk(institucion)
    campoOk(fondo)
    // fondo.remove()   
}

function pensionados(){
    if(fondo.value == 'ninguno'){
        campoErr(fondo)
        alertas(mensaje.actividades.pensionado)
        return
    }
    campoOk(fondo)
    campoOk(institucion)
    // institucion.remove()
}

