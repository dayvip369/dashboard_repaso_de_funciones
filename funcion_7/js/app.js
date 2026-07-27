// OBTENER ELEMENTOS DEL HTML
const PALABRA = document.getElementById("palabra"); //document = toda la página HTML 
const BTN = document.getElementById("btn");  //getElementById() = busca un elemento por su id
const RESULTADO = document.getElementById("resultado");


// FUNCIÓN QUE COMPRUEBA SI ES PALÍNDROMO
const esPalindromo = (texto) => {

  // Pasar a minúsculas y eliminar espacios
  //toLowerCase: Convierte todo a minúsculas. 
  //replaceAll: Elimina todos los espacios y cambialos por no espacios. Se hace porque los espacios no cuentan para saber si es palíndromo.
  const textoLimpio = texto.toLowerCase().replaceAll(" ", ""); 

  // Invertir el texto
  //split: Convierte el texto en un array de letras..."salas"...["s","a","l","a","s"]
  //reverse: Invierte el array...En este caso queda igual porque es un palíndromo.
  //join: Vuelve a unir las letras.

  const textoInvertido = textoLimpio.split("").reverse().join("");

  // === Compara ambos textos 
  //return: devolver el valor true o false
  return textoLimpio === textoInvertido;
};

// FUNCIÓN PRINCIPAL: Esta función se ejecutará cuando se pulse el botón.
const main = () => {

  // Leer dato
  const palabra = PALABRA.value; //Obtiene lo que escribió el usuario.

  // Llamar a la función y guardar el resultado
  const resultado = esPalindromo(palabra); //Si el usuario escribió: ...  //se ejecuta:... // y devuelve al resultado: true/false

  // Mostrar resultado


  if (resultado) {
  RESULTADO.innerHTML = `"${palabra}" es un palíndromo ✅`;
} else {
  RESULTADO.innerHTML = `"${palabra}" NO es un palíndromo ❌`;
}
  return resultado;
};


// LISTENER
BTN.addEventListener("click", main); //"click" = cuando el usuario hace click...main = función que se ejecuta*/


