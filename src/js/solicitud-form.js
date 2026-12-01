import './proteccion.js'
import './main.js'
import { obtenerSolicitud, crearSolicitud, actualizarSolicitud } from './datos.js'

const formulario = document.querySelector('#form-solicitud')
const error = document.querySelector('#error-solicitud')
const boton = formulario.querySelector('button[type="submit"]')
const id = new URLSearchParams(location.search).get('id')

function mostrarError(texto) {
    error.textContent = texto
    error.hidden = false
}

async function cargarSolicitud() {
    document.title = 'Editar solicitud · Reporta'
    document.querySelector('#titulo-form').textContent = 'Editar solicitud'

    try {
        const solicitud = await obtenerSolicitud(id)

        for (const [campo, valor] of Object.entries(solicitud)) {
            if (formulario.elements[campo]) formulario.elements[campo].value = valor
        }
    } catch (e) {
        mostrarError(e.message)
        boton.disabled = true
    }
}

if (id) await cargarSolicitud()

formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault()
    error.hidden = true
    boton.disabled = true
    boton.textContent = 'Guardando...'

    try {
        const datos = Object.fromEntries(new FormData(formulario))
        if (id) await actualizarSolicitud(id, datos)
        else await crearSolicitud(datos)

        location.href = 'solicitudes.html'
    } catch (e) {
        mostrarError(e.message)
        boton.disabled = false
        boton.textContent = 'Guardar'
    }
})
