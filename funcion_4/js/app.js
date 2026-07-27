// OBTENER ELEMENTOS DEL HTML
const TEXTO = document.getElementById("palabra");
const NUMERO = document.getElementById("numero");
const BTN = document.getElementById("btn");
const RESULTADO = document.getElementById("resultado");

// FUNCIÓN QUE HACE LA LÓGICA (recibe parámetros y devuelve resultado)
const repetirTexto = (texto, veces) => { //texto → la palabra, veces → cuántas veces repetirla
  let resultado = ""; //Empieza con un string vacío:

  for (let i = 0; i < veces; i++) { //Usa un bucle for: Se repite tantas veces como diga veces. 
    resultado += texto + " "; //En cada vuelta: Añade la palabra + un espacio
  }  return resultado; //Devuelve el resultado final:
};

// FUNCIÓN MAIN: la “puente” (lee y llama a la función lógica)
const main = () => {
  const texto = TEXTO.value; //Lee lo que el usuario escribió: TEXTO.value
  const veces = Number(NUMERO.value); //Lo que el usuario escribió: NUMERO.value... y Convierte el número a tipo Number:Number(NUMERO.value)
  return repetirTexto(texto, veces); //Llama a la función lógica: "repetirTexto" y actualiza esto (texto, veces). Finalmente devuelve el resultado final "return"
};

// EVENTO/RESULTADO 
const boton = () => {
  const resultadoFinal = main(); // main devuelve el resultado
  RESULTADO.innerHTML = resultadoFinal; // lo mostramos en pantalla
  return resultado;
};

// listener
BTN.addEventListener("click", boton);


















/*este funciona:
// OBTENER ELEMENTOS DEL HTML
const TEXTO = document.getElementById("palabra");
const NUMERO = document.getElementById("numero");
const BTN = document.getElementById("btn");
const RESULTADO = document.getElementById("resultado");


// FUNCIÓN QUE HACE LA LÓGICA (recibe parámetros y devuelve resultado)
const repetirTexto = (texto, veces) => {
  let resultado = "";

  for (let i = 0; i < veces; i++) {
    resultado += texto + " ";
  }

  return resultado.trim();
};


// FUNCIÓN MAIN (lee, valida y llama a la función lógica)
const main = () => {
  const texto = TEXTO.value.trim();
  const veces = Number(NUMERO.value);

  // validación
  if (texto === "") {
    return "Debes escribir un texto";
  }

  if (isNaN(veces) || veces <= 0) {
    return "Debes introducir un número válido mayor que 0";
  }

  // llamamos a la función principal de lógica
  const resultado = repetirTexto(texto, veces);

  return resultado;
};


// EVENTO (escuchador)
const boton = () => {
  const resultadoFinal = main(); // main devuelve el resultado
  RESULTADO.textContent = resultadoFinal; // lo mostramos en pantalla
};


// listener
BTN.addEventListener("click", boton);*/