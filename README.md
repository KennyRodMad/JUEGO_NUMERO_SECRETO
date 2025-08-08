# 🎯 Juego del Número Secreto

Este es un sencillo juego interactivo en **JavaScript** donde el usuario debe adivinar un número aleatorio entre **1 y 10**.  
El jugador cuenta con **3 intentos** para acertar.  
Después de cada intento, el juego indica si el número secreto es mayor o menor al ingresado.

---

## 🚀 Características
- Genera un número aleatorio entero entre **1 y 10**.
- El usuario tiene **3 intentos** para adivinarlo.
- Cada intento se guarda en una lista (`listaNumerosIngresados`).
- Mensajes dinámicos que indican si el número secreto es mayor o menor.
- Deshabilita el campo de entrada y el botón de intento cuando el juego termina.
- Permite reiniciar la partida con un botón de **"Nuevo Juego"**.

---

## 📂 Estructura del Código
El juego está desarrollado en **JavaScript** y utiliza **HTML y CSS** para la interfaz.

### Variables principales
- `numeroSecreto`: Guarda el número aleatorio generado.
- `intentos`: Contador de intentos realizados.
- `listaNumerosIngresados`: Lista de números que el usuario ha intentado.
- `numeroMaximo`: Límite superior para el número aleatorio.

### Funciones

#### `asignarTextoElemento(elemento, texto)`
Actualiza el contenido de un elemento HTML especificado por su selector.

#### `generarNumeroSecreto()`
Genera y devuelve un número aleatorio entre **1** y **numeroMaximo**.

#### `verificarIntento()`
- Lee el número ingresado por el usuario.
- Lo guarda en la lista de intentos.
- Compara el número con el **número secreto**.
- Muestra mensajes de pista ("mayor" o "menor").
- Si acierta o se acaban los intentos, termina el juego.

#### `condicionesIniciales()`
- Configura el estado inicial del juego.
- Genera un nuevo número secreto.
- Reinicia los intentos y limpia la lista de números ingresados.
- Habilita los controles de entrada.

#### `limpiarCaja()`
Vacía el campo de entrada del usuario.

#### `reiniciarJuego()`
Reinicia completamente el juego y vuelve a habilitar la interacción.

#### `finalizarJuego()`
- Deshabilita el campo de entrada y el botón de intentar.
- Habilita el botón de reinicio.

---

## 🖥 Ejecución del Juego
1. El usuario introduce un número entre **1** y **10**.
2. El juego indica si el número secreto es mayor o menor.
3. Si acierta o se queda sin intentos:
   - Se muestra el número secreto.
   - Se deshabilita la interacción.
   - Se habilita el botón de **"Nuevo Juego"**.
4. Al pulsar **"Nuevo Juego"**, se reinicia el juego.

## 📌 Notas
Los console.log() dentro del código ayudan a visualizar el código en la consola:

- El número secreto al inicio del juego.
- La lista de intentos después de cada jugada.

Para desactivar esta información, basta con comentar o eliminar esos console.log().