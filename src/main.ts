const numeroTurno = document.querySelector('.numero-turno');
const botonAnterior = document.getElementById('anterior');
const botonSiguiente = document.getElementById('siguiente');
const botonReset = document.getElementById('reset');
const inputTurno = document.getElementById('inputTurno');
const botonCambiarTurno = document.getElementById('cambiarTurno');

let turno = 1;

function actualizarTurno() {
  if (numeroTurno !== null && numeroTurno !== undefined && numeroTurno instanceof HTMLHeadingElement) {
    if (turno < 10) {
      numeroTurno.textContent = `0${turno}`;
    } else {
      numeroTurno.textContent = `${turno}`;
    }
  }
}

if (botonAnterior !== null && botonAnterior !== undefined && botonAnterior instanceof HTMLButtonElement) {
  botonAnterior.addEventListener('click', () => {
    if (turno > 1) {
      turno--;
      actualizarTurno();
    
  }});
}

if (botonSiguiente !== null && botonSiguiente !== undefined && botonSiguiente instanceof HTMLButtonElement) {
  botonSiguiente.addEventListener('click', () => {
    turno++;
    actualizarTurno();
  });
}

if (botonReset !== null && botonReset !== undefined && botonReset instanceof HTMLButtonElement) {
  botonReset.addEventListener('click', () => {
    turno = 1;
    actualizarTurno();
  });
}

if (botonCambiarTurno !== null && botonCambiarTurno !== undefined && botonCambiarTurno instanceof HTMLButtonElement) {
  botonCambiarTurno.addEventListener('click', function () {
    if (inputTurno !== null && inputTurno !== undefined && inputTurno instanceof HTMLInputElement) {
      const nuevoTurno = Number(inputTurno.value);
      if (!isNaN(nuevoTurno) && nuevoTurno >= 1) {
        turno = nuevoTurno;
        actualizarTurno();
        inputTurno.value = '';
      }
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  actualizarTurno();
})
