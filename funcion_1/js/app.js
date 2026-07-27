const PALABRA = document.getElementById("palabra")
const RESULTADO = document.getElementById("resultado")
const BTN = document.getElementById("btnNumeros")


// Función que recibe parámetros y devuelve resultado. Esto es utilizando FLECHAS
const contarCaracteres = (cadena) => {
  return cadena.length;
};

// Función principal
const mostrarNumeros = () => {

// Leer dato
  const PALABRA = document.getElementById("palabra").value;

  // Llamar función y guardar retorno
  const resultado = contarCaracteres(PALABRA);

  // Mostrar resultado
  RESULTADO.innerHTML = `El parrafo tiene ${resultado} caracteres`;
  return resultado;
}

// Escuchador del botón
BTN.addEventListener("click", mostrarNumeros);


//Esto es la explicacion del ejercicio:

//Función flecha:
//const contarCaracteres = (cadena) => {}

//Parámetros:
//(cadena)

//Return:
//return cadena.length;

//Escuchador de eventos:
//addEventListener("click", mostrarNumeros);

//Separación lógica correcta:
/*Evento click
   ↓
Función main
   ↓
Lee y valida
   ↓
Llama función secundaria
   ↓
return
   ↓
Muestra resultado*/

