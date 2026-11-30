import { URL_API } from '../config.js';
import { obtenerToken, cerrarSesion } from '../sesion.js';
async function pedir(ruta, metodo = 'GET', datos) {
    const token = obtenerToken(); if (!token) throw new Error('Debes iniciar sesión.');
    const headers = { Authorization: `Bearer ${token}` };
    if (datos !== undefined) headers['Content-Type'] = 'application/json';
    const r = await fetch(URL_API + ruta, { method: metodo, headers, body: datos === undefined ? undefined : JSON.stringify(datos) });
    if (r.status === 401 && obtenerToken() === token) cerrarSesion();
    if (r.status === 204) return;
    const resultado = await r.json();
    if (!r.ok) throw new Error(resultado.error || Object.values(resultado.errores || {}).join('. ') || 'No se pudo completar la operación.');
    return resultado;
}
export async function perfil() { return (await pedir('/perfil')).usuario; }
export const listarCarrito = () => pedir('/carrito');
export const agregarCarrito = (producto_id, cantidad = 1) => pedir('/carrito', 'POST', { producto_id, cantidad });
export const cambiarCantidad = (id, cantidad) => pedir('/carrito/' + id, 'PATCH', { cantidad });
export const quitarCarrito = id => pedir('/carrito/' + id, 'DELETE');
export const listarFavoritos = () => pedir('/favoritos');
export const agregarFavorito = producto_id => pedir('/favoritos', 'POST', { producto_id });
export const quitarFavorito = id => pedir('/favoritos/' + id, 'DELETE');
export const crearPedido = productos => pedir('/pedidos', 'POST', productos === undefined ? {} : { productos });
export const listarPedidos = () => pedir('/pedidos');
export const detallePedido = id => pedir('/pedidos/' + id);
export const listarPedidosAdmin = () => pedir('/pedidos/admin');
export const cambiarEstado = (id, estado) => pedir('/pedidos/' + id + '/estado', 'PATCH', { estado });
