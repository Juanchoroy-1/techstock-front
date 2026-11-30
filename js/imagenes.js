import { URL_API } from './config.js';
export function imagenProducto(p) {
    if (p.imagen && p.imagen.startsWith('/uploads/')) return URL_API + p.imagen;
    const archivo = { Celulares: 'celular', Computadores: 'portatil', Accesorios: 'audifonos' }[p.categoria] || 'celular';
    return `assets/${archivo}.svg`;
}
export function leerImagen(archivo) { return new Promise((resolve, reject) => { const lector = new FileReader(); lector.onload = () => resolve(lector.result); lector.onerror = () => reject(new Error('No se pudo leer la imagen')); lector.readAsDataURL(archivo); }); }
export function errorImagen(archivo) { if (!archivo || !archivo.size) return ''; if (!['image/jpeg', 'image/png', 'image/webp'].includes(archivo.type)) return 'Selecciona JPG, PNG o WEBP.'; if (archivo.size > 5 * 1024 * 1024) return 'La imagen no puede superar 5 MB.'; return ''; }
