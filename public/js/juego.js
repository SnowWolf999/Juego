"use strict";
const opciones = ['piedra', 'papel', 'tijeras', 'lagarto', 'spock'];
const ganaContra = {
    piedra: ['tijeras', 'lagarto'],
    papel: ['piedra', 'spock'],
    tijeras: ['papel', 'lagarto'],
    lagarto: ['spock', 'papel'],
    spock: ['tijeras', 'piedra']
};
const contenedorOpciones = document.getElementById('choices');
const seleccionJugador = document.getElementById('player-selection');
const seleccionComputadora = document.getElementById('computer-selection');
const encabezadoResultado = document.getElementById('result');
function obtenerOpcionAleatoria() {
    const indice = Math.floor(Math.random() * opciones.length);
    return opciones[indice];
}
function decidirGanador(jugador, computadora) {
    if (jugador === computadora) {
        return 'empate';
    }
    return ganaContra[jugador].indexOf(computadora) >= 0 ? 'jugador' : 'computadora';
}
function mostrarSeleccion(contenedor, opcion) {
    contenedor.innerHTML = `<img src="/public/imagen/${opcion}.png" alt="${opcion}">`;
}
contenedorOpciones.querySelectorAll('img').forEach((imagen) => {
    imagen.addEventListener('click', () => {
        const eleccionJugador = imagen.getAttribute('data-choice');
        if (!eleccionJugador)
            return;
        const eleccionComputadora = obtenerOpcionAleatoria();
        mostrarSeleccion(seleccionJugador, eleccionJugador);
        mostrarSeleccion(seleccionComputadora, eleccionComputadora);
        const ganador = decidirGanador(eleccionJugador, eleccionComputadora);
        if (ganador === 'empate') {
            encabezadoResultado.textContent = `Empate.`;
        }
        else if (ganador === 'jugador') {
            encabezadoResultado.textContent = `¡Ganaste!`;
        }
        else {
            encabezadoResultado.textContent = `No ganaste.`;
        }
    });
});
