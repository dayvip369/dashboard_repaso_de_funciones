// OBTENER ELEMENTOS DEL HTML
const NOMBRE = document.getElementById("nombre"); //document = toda la página HTML 
const BTN = document.getElementById("btn");  //getElementById() = busca un elemento por su id
const RESULTADO = document.getElementById("resultado");

// FUNCIÓN LÓGICA (VALIDACIÓN): Recibe un texto y devuelve true o false.
// solo letras (incluye acentos) y apóstrofes
//trim ...Elimina espacios al inicio y al final:
const validarNombre = (texto) => {
  const limpio = texto;

  // Regex = Permite SOLO: letras (a-z, A-Z), letras con acentos (áéíóú...), ñ o Ñ, espacios, apóstrofe (')
  //^ ... empieza el texto
  //[] ... conjunto de caracteres permitidos
  //+$ ...final del texto
  const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ' ]+$/;

  //test(): Si "limpio" cumple la regla → true, Si no cumple → false
  return regex.test(limpio);
};

// FUNCIÓN MAIN (LEE, VALIDA Y DEVUELVE RESULTADO)
const main = () => {
  const valor = NOMBRE.value;

  // llamamos a la función lógica
  const esValido = validarNombre(valor);

 // Mostrar resultado
  if (esValido) {
    RESULTADO.innerHTML = "✅ El email es válido.";
  } else {
    RESULTADO.innerHTML = "❌ El email no es válido.";
  }
};

// LISTENER
BTN.addEventListener("click", main); //"click" = cuando el usuario hace click...main = función que se ejecuta*/
