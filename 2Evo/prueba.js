



/*document.addEventListener("DOMContentLoaded", asignarListener);

function asignarListener() {
    document.querySelector("button").addEventListener("click", (e) => {
        alert(`hola jefe has pulsado en las coordenadas ${e.clientX}:${e.clientY}`);
        e.target.textContent = `me has pulsado con el botón ${e.button}`;
        console.log(e);
    }, { once: true });
}
    */ document.addEventListener("DOMContentLoaded", asignarListener);

function asignarListener() {
    document.addEventListener("keydown", (e) => {
        alert(`Has pulsado la tecla: ${e.key} `);
    });
}