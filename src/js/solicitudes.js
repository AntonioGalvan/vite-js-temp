import './proteccion.js'
import { formatearFecha } from './main.js'
import { obtenerSolicitudes, eliminarSolicitud } from './datos.js'

const tabla = document.querySelector('#tabla-solicitudes')
const cuerpo = document.querySelector('#body-solicitudes')
const mensaje = document.querySelector('#mensaje-solicitudes')

function crearAcciones(solicitud, fila) {
    const celda = document.createElement('td')
    const acciones = document.createElement('div')
    acciones.className = 'acciones-fila'

    const editar = document.createElement('a')
    editar.className = 'boton boton-secundario boton-chico'
    editar.href = `solicitud-form.html?id=${solicitud.id}`
    editar.textContent = 'Editar'

    const eliminar = document.createElement('button')
    eliminar.type = 'button'
    eliminar.className = 'boton boton-peligro boton-chico'
    eliminar.textContent = 'Eliminar'

    eliminar.addEventListener('click', async () => {
        if (!confirm(`¿Eliminar tu solicitud de "${solicitud.tipo}"? Esta acción no se puede deshacer.`)) return

        eliminar.disabled = true
        try {
            await eliminarSolicitud(solicitud.id)
            fila.remove()

            if (cuerpo.children.length === 0) {
                tabla.hidden = true
                mensaje.textContent = 'Todavía no tienes solicitudes.'
                mensaje.hidden = false
            }
        } catch (e) {
            alert(e.message)
            eliminar.disabled = false
        }
    })

    acciones.append(editar, eliminar)
    celda.append(acciones)
    return celda
}

async function mostrarSolicitudes() {
    try {
        // No se manda el id del usuario: la API lo saca del token y regresa solo las suyas
        const solicitudes = await obtenerSolicitudes()

        if (solicitudes.length === 0) {
            mensaje.textContent = 'Todavía no tienes solicitudes.'
            return
        }

        for (const solicitud of solicitudes) {
            const fila = document.createElement('tr')

            const celdaTipo = document.createElement('td')
            celdaTipo.textContent = solicitud.tipo

            const celdaDescripcion = document.createElement('td')
            celdaDescripcion.textContent = solicitud.descripcion

            const celdaFecha = document.createElement('td')
            celdaFecha.textContent = formatearFecha(solicitud.fecha)

            fila.append(celdaTipo, celdaDescripcion, celdaFecha, crearAcciones(solicitud, fila))
            cuerpo.append(fila)
        }

        mensaje.hidden = true
        tabla.hidden = false
    } catch (error) {
        mensaje.textContent = error.message
    }
}

await mostrarSolicitudes()
