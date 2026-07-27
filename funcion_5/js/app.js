// OBTENER ELEMENTOS DEL HTML
const TEXTO = document.getElementById("palabra"); //document = toda la página HTML 
const BTN = document.getElementById("btnInvertir"); //getElementById() = busca un elemento por su id
const RESULTADO = document.getElementById("resultado");


// FUNCIÓN PURA (sin reverse) 🧠 lógica (función pura) !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
const invertirCadena = (cadena) => { 
  let invertida = ""; //Empieza con un string vacío:

//Posiciones cadena: letre = H O L A ... i = 0 1 2 3
//for es un BUBLE: idea "Vas a recorrer la palabra al revés, letra por letra."
//Inicio del bucle (let i) = empiezas en la última letra (A): ... let i = cadena.length - 1;  Si la palabra es "HOLA": length = 4 : 4 - 1 = 3
//Condición: sigues mientras no llegues al inicio ... i >= 0
//Decremento: vas hacia atrás (3 → 2 → 1 → 0) ... i--

  for (let i = cadena.length - 1; i >= 0; i--) { 
    invertida += cadena[i]; // i = let i (i = 3 2 1 0 ... letra = A L O H) ... += significa...Ve cogiendo letras de la cadena desde el final y pégalas una detrás de otra ...invertida = "A" "AL" "ALO" "ALOH" 
    
  }
  return invertida; //Devuelve el resultado final:
};

// FUNCIÓN MAIN 🎮 CONTROL DEL PROGRAMA!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
const main = () => { // => Equivale a: function main() { } //
  const valor = TEXTO.value; //TEXTO.value → lo que escribió el usuario

  // LLAMAR A LA FUNCION LOGICA
  const resultado = invertirCadena(valor); //Toma este texto (valor) y procésalo dentro de la función "invertirCadena” 

  // salida
  RESULTADO.innerHTML = resultado;
};

// LISTENER
BTN.addEventListener("click", main); //"click" = cuando el usuario hace click...main = función que se ejecuta