// ELEMENTOS DEL HTML
const PALABRA = document.getElementById("palabra");
const NUMERO = document.getElementById("numero");
const BTN = document.getElementById("btn");
const RESULTADO = document.getElementById("resultado");

/* -------------------------------
   FUNCIÓN PURA (lógica principal)
   - Recibe datos por parámetro....Son los datos que le pasas a la función cuando la llamas. Ejemplo: recortarTexto("Hola", 2):
   - return = Devuelve resultado
   - slice" sirve para recortar una parte de un texto: string.slice(inicio → desde dónde empiezas, fin → hasta dónde cortas (NO incluido)). 
--------------------------------*/
const recortarTexto = (texto, cantidad) => { 
    return texto.slice(0, cantidad); 
};

/* -------------------------------
   FUNCIÓN MAIN
   - Lee datos
   - Llama a la función lógica
   - Recibe resultado
   - Lo muestra en pantalla
--------------------------------*/
const main = () => {
    const palabra = PALABRA.value;
    const numero = parseInt(NUMERO.value);

    // Llamada a la función lógica
    const resultado = recortarTexto(palabra, numero);

    // Mostrar resultado
  RESULTADO.innerHTML = `"${resultado}" es tu nueva palabra`;
  return resultado;


};

/* -------------------------------
   EVENT LISTENER (en vez de onclick)
--------------------------------*/
BTN.addEventListener("click", main);