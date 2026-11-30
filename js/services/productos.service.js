import { URL_API } from '../config.js';
import { obtenerToken, cerrarSesion } from '../sesion.js';

async function pedir(ruta = '', metodo = 'GET', datos) {
    const headers = {};
    const formulario = datos instanceof FormData;
    if (datos !== undefined && !formulario) headers['Content-Type'] = 'application/json';
    if (metodo !== 'GET' && obtenerToken()) headers.Authorization = `Bearer ${obtenerToken()}`;
    const respuesta = await fetch(URL_API + '/productos' + ruta, {
        method: metodo, headers,
        body: datos === undefined ? undefined : formulario ? datos : JSON.stringify(datos)
    });
    if (respuesta.status === 204) return;
    if (respuesta.status === 401) cerrarSesion();
    const resultado = await respuesta.json();
    if (!respuesta.ok) throw resultado;
    return resultado;
}
export function listarProductos() { return pedir(); }
export function obtenerProducto(id) { return pedir('/' + id); }
export function crearProducto(datos) { return pedir('', 'POST', datos); }
export function editarProducto(id, datos) { return pedir('/' + id, 'PUT', datos); }
export function actualizarProducto(id, datos) { return pedir('/' + id, 'PATCH', datos); }
export function eliminarProducto(id) { return pedir('/' + id, 'DELETE'); }
