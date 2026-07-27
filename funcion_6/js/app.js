// OBTENER ELEMENTOS DEL HTML
const TEXTO = document.getElementById("texto"); //document = toda la página HTML 
const BUSQUEDA = document.getElementById("busqueda"); //getElementById() = busca un elemento por su id
const BTN = document.getElementById("btn"); 
const RESULTADO = document.getElementById("resultado");

// 🔹 FUNCIÓN QUE CUENTA REPETICIONES (FUNCIONAL + RETURN)
const contarPalabra = (texto, palabra) => {
  if (!texto || !palabra) return 0;

  const palabras = texto.toLowerCase().split(" ");
  const objetivo = palabra.toLowerCase();

  let contador = 0;

  palabras.forEach(p => {
    if (p === objetivo) {
      contador++;
    }
  });

  return contador;
};


// 🔹 FUNCIÓN MAIN (LEE, VALIDA, LLAMA Y MUESTRA)
const main = () => {
  const texto = TEXTO.value
  const palabra = BUSQUEDA.value

  // validación básica
  if (texto === "" || palabra === "") {
    RESULTADO.innerHTML = "Por favor, rellena ambos campos.";
    return;
  }
  const resultado = contarPalabra(texto, palabra);

  // salida
  RESULTADO.innerHTML = `La palabra "${palabra}" aparece ${resultado} veces.`;
  return resultado;
};

// LISTENER
BTN.addEventListener("click", main); //"click" = cuando el usuario hace click...main = función que se ejecuta