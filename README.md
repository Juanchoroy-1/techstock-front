# TechStock V5
Front-end académico en HTML, CSS y JavaScript. Requiere la API Express de TechStock con MySQL y rutas /registro, /login, /perfil, /productos, /carrito, /favoritos y /pedidos (incluidas /pedidos/admin y /pedidos/:id/estado).

1. Iniciar MySQL y ejecutar los archivos techstock.sql y comercio.sql si las tablas aún no existen (no repetir los INSERT de prueba).
2. Iniciar el back-end con npm start desde su carpeta. Configurar CORS con el origen de Live Server.
3. Abrir index.html con Live Server. La URL de la API se configura en js/config.js.
4. Iniciar sesión para guardar carrito y favoritos. Comprar ahora agrega al carrito y lo abre; finalizar registra un pedido simulado con el carrito de MySQL. No hay pagos reales.
5. El administrador puede gestionar productos y pedidos desde app.html.

LocalStorage almacena solamente el token. Los arreglos del front-end son copias temporales de las respuestas de la API. Las imágenes se sirven desde uploads del back-end.
