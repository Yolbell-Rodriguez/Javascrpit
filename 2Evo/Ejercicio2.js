/*Cada vez que el usuario pulse un botón del ratón en cualquier punto del documento, muestra en un párrafo de la página
qué botón se ha pulsado (izquierdo, central o derecho) y las coordenadas del puntero en ese momento respecto a la ventana del navegador
(la zona visible), respecto al documento completo y respecto a la pantalla del ordenador. Al pulsar con el botón derecho no debe aparecer
el menú contextual del navegador.

Usa como base el documento ejEventos2.html adjunto, que ya tiene contenido suficiente para hacer scroll. 
Prueba a pulsar antes y después de desplazarte, y también después de mover la ventana del navegador, y 
explica en un comentario qué diferencia hay entre los tres pares de coordenadas.
*/ 
const informacion = document.getElementById('informacion');
const nombresBoton = ['izquierdo', 'central', 'derecho'];

document.addEventListener('mousedown', function (e) {
const boton = nombresBoton[e.button] || ('otro (' + e.button + ')');
informacion.textContent =
'Botón pulsado: ' + boton + '\n' +
'Ventana (client): X = ' + e.clientX + ', Y = ' + e.clientY + '\n' +
'Documento (page): X = ' + e.pageX + ', Y = ' + e.pageY + '\n' +
'Pantalla (screen): X = ' + e.screenX + ', Y = ' + e.screenY;
if (e.button === 1) e.preventDefault(); // evita el autoscroll del botón central
});

// Sin menú contextual con el botón derecho
document.addEventListener('contextmenu', function (e) {
e.preventDefault();
});