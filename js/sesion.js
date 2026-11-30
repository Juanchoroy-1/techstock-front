import { URL_API } from './config.js';
export function guardarToken(token) { localStorage.setItem('token', token); }
export function obtenerToken() { return localStorage.getItem('token'); }
export function cerrarSesion() { localStorage.removeItem('token'); }
export async function obtenerRol() {
    const token = obtenerToken();
    if (!token) return null;
    if (token.startsWith('demo-')) { cerrarSesion(); return null; }
    const respuesta = await fetch(URL_API + '/perfil', {
        headers: { Authorization: `Bearer ${token}` }
    });
    if (respuesta.status === 401) { cerrarSesion(); return null; }
    if (!respuesta.ok) throw new Error('No se pudo comprobar la sesión');
    const datos = await respuesta.json();
    return datos.usuario.rol;
}
