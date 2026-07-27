// OBTENER ELEMENTOS DEL HTML
const PALABRA = document.getElementById("palabra"); //document = toda la página HTML 
const PATRON = document.getElementById("patron"); //getElementById() = busca un elemento por su id
const BTN = document.getElementById("btn");  
const RESULTADO = document.getElementById("resultado");


// FUNCIÓN PURA: elimina el patrón del texto
//texto.split(patron): Divide el texto cada vez que aparece el patrón y los hace array
//join: Une todo otra vez, pero sin el patrón
const eliminarPatron = (texto, patron) => {
  return texto.split(patron).join("");
};

// FUNCIÓN MAIN: lee, valida, llama y muestra resultado
const main = () => {
  const palabravalor = PALABRA.value;
  const patronvalor = PATRON.value;

  // Llamada a la función lógica "eliminarPatron"
  //Te paso los valores de arriba: texto y patron, de aqui encuentra el resultado de (eliminarPatron)”
  const resultado = eliminarPatron(palabravalor, patronvalor);
  

  // Mostrar resultado
  RESULTADO.innerHTML = resultado;
  return resultado;
}

// LISTENER
BTN.addEventListener("click", main); //"click" = cuando el usuario hace click...main = función que se ejecuta*/

