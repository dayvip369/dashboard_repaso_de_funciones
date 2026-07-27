// OBTENER ELEMENTOS DEL HTML
const TEXTO = document.getElementById("texto"); //document = toda la página HTML 
const BTN = document.getElementById("btn");  //getElementById() = busca un elemento por su id
const RESULTADO = document.getElementById("resultado");

// FUNCIÓN FLECHA: Esto equivale a function contarVocalesConsonantes(cadena) {}
//cadena: Parámetro...Es el texto que recibe la función...p. ej. contarVocalesConsonantes("Hola Mundo");
//Creamos dos variables para ir contando, iniciando desde cero... let vocales = 0; ...let consonantes = 0;
const contarVocalesConsonantes = (cadena) => {
  let vocales = 0;
  let consonantes = 0;

//Convertir todo a minúsculas facilita el conteo
  cadena = cadena.toLowerCase();

//Este bucle "for" recorre cada "of" carácter de cadena.  Si: cadena = "hola"... 1 2 3 4 ...h o l a
//Comprobar si es vocal: ... includes: significa "Comprueba si algo está dentro de una cadena". p. ej. "aeiou".includes("a")
//vocales++; significa...vocales = vocales + 1;
//Comprobar si es consonante: Como las vocales ya se contaron en el if, aquí solo entrarán las consonantes.
//return: Devuelve un valor a quien llamó a la función.
  for (let letra of cadena) {
    if ("aeiouáéíóú".includes(letra)) {
      vocales++;
    } else if (letra >= "a" && letra <= "z") {
      consonantes++;
    }
  }
  return `Vocales: ${vocales}, Consonantes: ${consonantes}`;
};

// FUNCIÓN MAIN
function main() {
  // Leer dato
  const cadenavalor = TEXTO.value

  // Llamar a la función y guardar resultado
  const resultado = contarVocalesConsonantes(cadenavalor);

  // Mostrar resultado
  RESULTADO.innerHTML = resultado;
}


// LISTENER
BTN.addEventListener("click", main); //"click" = cuando el usuario hace click...main = función que se ejecuta*/

