// OBTENER ELEMENTOS DEL HTML
const ELEMENTOS = document.getElementById("elementos"); //document = toda la página HTML 
const RESULTADO = document.getElementById("resultado");//getElementById() = busca un elemento por su id
const FORM = document.getElementById("btncito"); //esto es para el escuchador


// FUNCIÓN QUE ELIMINA DUPLICADOS
//El parámetro es: array
const eliminarDuplicados = (array) => {
//Crear un arreglo vacío donde se guardaran valores
  let nuevoArray = [];
//for: bucle ...
//El signo ! significa "NO".
//includes() devuelve: true si existe, false si no existe...Entonces...si devuelve:true, entonces:!true es: false
//push() ...Añade el elemento al final...p. ej. nuevoArray = [];...nuevoArray.push("x");
//return... Devolver el resultado a "nuevoArray"
  for (let i = 0; i < array.length; i++) {
    if (!nuevoArray.includes(array[i])) { //dice no incluyas valores de array si se repiten (true, true)
      nuevoArray.push(array[i]);
    }
  }
  return nuevoArray;
};

// FUNCIÓN PRINCIPAL
function main() {

  let texto = ELEMENTOS.value.trim(); 

  // Validación
  if (texto === "") {
    RESULTADO.innerHTML = "Debes introducir elementos.";
    return;
  }

  // Convertir texto a arreglo
  //split(",")...Si el usuario escribe: x,10,x,2,true...obtendremos:["x", "10", "x", "2", "true"]
  //map...Recorre cada posición del arreglo...Por ejemplo:["x", "10", "true"]...Procesará:"x"...después:"10"...después:"true"
  //trim...Elimina espacios al principio y al final
  let elementos = texto.split(",").map(elemento => {
    elemento = elemento.trim(); 

    //Convierte texto: "true" en: true
    //Convierte texto: "false" en: false
    if (elemento === "true") return true;
    if (elemento === "false") return false;

    if (!isNaN(elemento) && elemento !== "") {
      return Number(elemento); //Convertir texto a números... Si escribe:"10"...se convierte en: 10...y regresar valor a "elemento"
    }
    return elemento; //Dejar texto normal...Si es: "x"...sigue siendo:"x" y regresar valor a "elemento"
  });

  // Llamada a la función
  let resultado = eliminarDuplicados(elementos);

  // Mostrar resultado
  //join...une todos los elementos de un arreglo y los convierte en una sola cadena de texto
  RESULTADO.innerHTML = `[${resultado.join(", ")}]`; 
}

// LISTENER
FORM.addEventListener("submit", (e) => { //cuando el usuario hace click en el boton llama la funcion...main = función que se ejecuta*/
  e.preventDefault(); // evita recargar la página
  main();
});