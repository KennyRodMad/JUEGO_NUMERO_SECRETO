let numeroSecreto = 0; //variable para almacenar el número generado
let intentos = 0; //contador de intentos
let listaNumerosIngresados = []; //lista para agregar los intentos del usuario en cada juego
let numeroMaximo = 10; //rango patra generar número secreto

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

//función que genera el número secreto entre 1 y 10, retornar
function generarNumeroSecreto() {
    return Math.floor(Math.random() * numeroMaximo) + 1;
}

//verificar que alguno de los intentos ingresados por el usuario sea igual al número secreto
function verificarIntento() {

    //se convierte el valor ingresado por el usuario a entero y se agrega a la lista de intentos
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    listaNumerosIngresados.push(numeroDeUsuario);

    console.log("Lista de intentos:", listaNumerosIngresados); //mostrar la lista de intentos por consola

    //se evalúa el usuario acierta o no
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `¡Acertaste! El número era ${numeroSecreto}. Lo lograste en ${intentos} ${intentos === 1 ? 'intento' : 'intentos'}.`);
        finalizarJuego();
    } else {
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p', 'El número secreto es menor, intenta nuevamente.');
        } else {
            asignarTextoElemento('p', 'El número secreto es mayor, intenta nuevamente.');
        }
        intentos++;

        if (intentos > 3) {
            asignarTextoElemento('p', `Has agotado los intentos. El número secreto era ${numeroSecreto}.`);
            finalizarJuego();
        }
    }

    limpiarCaja();
}

function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego del número secreto');
    asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}. ¡Tienes 3 intentos!`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
    listaNumerosIngresados = [];
    // habilitar input y botón de intentar
    document.getElementById('valorUsuario').removeAttribute('disabled');
    document.getElementById('intentar').removeAttribute('disabled');

    console.log("Número secreto:", numeroSecreto); //mostrar el números secreo por consola
}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}

function reiniciarJuego() {
    limpiarCaja();
    condicionesIniciales();
    document.getElementById('reiniciar').setAttribute('disabled', 'true');
}

function finalizarJuego() {
    // Deshabilitar caja de texto y botón intentar
    document.getElementById('valorUsuario').setAttribute('disabled', 'true');
    document.getElementById('intentar').setAttribute('disabled', 'true');
    // Habilitar botón de reinicio
    document.getElementById('reiniciar').removeAttribute('disabled');
}

condicionesIniciales();
