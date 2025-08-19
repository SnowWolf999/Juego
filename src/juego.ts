const opciones: string[] = ['piedra', 'papel', 'tijeras', 'lagarto', 'spock'];

const ganaContra: Record<string, string[]> = {
    piedra: ['tijeras', 'lagarto'],
    papel: ['piedra', 'spock'],
    tijeras: ['papel', 'lagarto'],
    lagarto: ['spock', 'papel'],
    spock: ['tijeras', 'piedra']
};

const contenedorOpciones = document.getElementById('choices') as HTMLElement;
const seleccionJugador = document.getElementById('player-selection') as HTMLElement;
const seleccionComputadora = document.getElementById('computer-selection') as HTMLElement;
const encabezadoResultado = document.getElementById('result') as HTMLElement;

function obtenerOpcionAleatoria(): string {
    const indice: number = Math.floor(Math.random() * opciones.length);
    return opciones[indice];
}

function decidirGanador(jugador: string, computadora: string): 'jugador' | 'computadora' | 'empate' {
    if (jugador === computadora) {
        return 'empate';
    }
    return ganaContra[jugador].indexOf(computadora) >= 0 ? 'jugador' : 'computadora';
}


function mostrarSeleccion(contenedor: HTMLElement, opcion: string): void {
    contenedor.innerHTML = `<img src="/public/imagen/${opcion}.png" alt="${opcion}">`;
}

contenedorOpciones.querySelectorAll('img').forEach((imagen: Element) => {
    imagen.addEventListener('click', () => {
        const eleccionJugador: string | null = imagen.getAttribute('data-choice');
        if (!eleccionJugador) return;

        const eleccionComputadora: string = obtenerOpcionAleatoria();

        mostrarSeleccion(seleccionJugador, eleccionJugador);
        mostrarSeleccion(seleccionComputadora, eleccionComputadora);

        const ganador = decidirGanador(eleccionJugador, eleccionComputadora);

        if (ganador === 'empate') {
            encabezadoResultado.textContent = `Empate.`;
        } else if (ganador === 'jugador') {
            encabezadoResultado.textContent = `¡Ganaste!`;
        } else {
            encabezadoResultado.textContent = `No ganaste.`;
        }
    });
});
