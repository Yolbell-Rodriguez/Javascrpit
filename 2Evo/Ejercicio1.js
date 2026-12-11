/*Asigna un manejador de evento a cada uno de los tres momentos del ciclo de vida de la página: cuando el DOM está construido (DOMContentLoaded),
cuando la página ha terminado de cargar todos sus recursos (load) y cuando el usuario está a punto de abandonarla (beforeunload).
En cada uno muestra por consola el tipo de evento y su target. Usa como base el documento ejEventos1.html
adjunto, que incluye varias imágenes de gran tamaño para que se aprecie la diferencia entre los dos primeros.

Comprueba en qué orden aparecen los mensajes y anota en un comentario qué target obtienes en cada caso.
¿Coincide siempre con el objeto al que has asignado el manejador?

Ampliación: haz que, al intentar cerrar la pestaña o salir de la página, el navegador pida confirmación al usuario.
Aparece siempre la confirmación? Prueba también a cerrar la pestaña nada más abrir la página, sin hacer clic en ningún sitio, 
y anota en un comentario lo que observas.

Curiosidad: al recargar la página la consola se borra, así que el mensaje de beforeunload desaparece antes de que puedas leerlo.
Las herramientas de desarrollador permiten conservar los mensajes entre recargas: en Chrome, en la configuración de la consola
(icono de la rueda), activa la opción «Preserve log»; en Firefox hay una opción equivalente («Persist Logs»)
en el menú de configuración de la consola.*/
function mostrar(e){
    console.log( e.type, e.target);
}

document.addEventListener("DOMContentLoaded", mostrar);

window.addEventListener("load", mostrar);

window.addEventListener("beforeunload", function(e){
    mostrar(e);
    e.preventDefault();
    e.returnValue= "";
});

