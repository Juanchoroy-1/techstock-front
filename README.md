# TechStock - Front-end

TechStock es una tienda virtual de productos tecnológicos que permite consultar, comprar y administrar productos mediante una API REST.

## Tecnologías utilizadas

- HTML
- CSS
- JavaScript
- Fetch API
- DOM
- LocalStorage para almacenar el token JWT

## Instalación

1. Clonar el repositorio.
2. Abrir la carpeta en Visual Studio Code.
3. Ejecutar previamente el back-end de TechStock.
4. Abrir el archivo index.html mediante Live Server.

La dirección de la API se configura en el archivo js/config.js.

Por defecto:

`http://127.0.0.1:3000`

## Funcionalidades del cliente

- Registro e inicio de sesión.
- Cierre de sesión.
- Consulta de productos.
- Búsqueda y filtros.
- Carrito de compras.
- Productos favoritos.
- Compras simuladas.
- Historial de pedidos.

## Funcionalidades del administrador

- Agregar productos.
- Consultar productos.
- Editar productos.
- Eliminar productos.
- Cargar y reemplazar imágenes.
- Actualizar precios y stock.
- Administrar pedidos.

## Organización del proyecto

- assets: recursos visuales.
- css: estilos de la página.
- js/pages: eventos y manipulación del DOM.
- js/services: peticiones HTTP hacia la API.
- js/config.js: dirección de la API.
- js/sesion.js: administración del token JWT.
- index.html: tienda virtual.
- app.html: panel administrativo.

## Almacenamiento

Los productos, usuarios, pedidos, carritos y favoritos se almacenan en MySQL mediante la API REST.

LocalStorage se utiliza únicamente para almacenar el token de autenticación.

Proyecto académico de programación, periodo 2026-2.