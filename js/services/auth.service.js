import { URL_API } from '../config.js';
async function enviar(ruta, datos) { const r = await fetch(URL_API + ruta, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos) }); const resultado = await r.json(); if (!r.ok) throw resultado; return resultado; }
export function registrar(datos) { return enviar('/registro', datos); }
export function iniciarSesion(datos) { return enviar('/login', datos); }
