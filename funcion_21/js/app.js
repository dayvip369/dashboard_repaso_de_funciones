// OBTENER ELEMENTOS DEL HTML
const NUMEROS = document.getElementById("numeros"); //document = toda la página HTML 
const RESULTADO = document.getElementById("resultado");//getElementById() = busca un elemento por su id
const FORM = document.getElementById("btncito"); //esto es para el escuchador

// Función que calcula el promedio
const promedio = (arreglo) => {
//let suma = 0...constante que guardara valores, inicia en cero
    let suma = 0;
//bucle ...significa: i = posicion 0, i = posicion 1, i = posicion 2 ...porque "arreglo.length" vale: 3 valores ...suponiendo que const arreglo = [5, 10, 15];
  for (let i = 0; i < arreglo.length; i++) {

//entonces....suma += arreglo[0]; suma = 0 + 5; Resultado: suma = 5;
//luego: suma += arreglo[1]; suma = 5 + 10; Resultado:suma = 15;
//luego: suma += arreglo[2]; suma = 15 + 15; Resultado:suma = 30; 
    suma += arreglo[i];
  }
//Finalmente: return suma / arreglo.length; return 30 / 3; Resultado: 10
  return suma / arreglo.length;
};

// Función principal
const main = () => {
  // Leer datos
  const texto = NUMEROS.value.trim();

  // Convertir el texto en arreglo de números
  //split(",")...convierte: "10,20,30" en ["10", "20", "30"]
  //map(numero => numero.trim())...Quita espacios p. ej. De: ["10", " 20 ", "30"] a ["10", "20", "30"]
  //filter(numero => numero !== "")...Elimina elementos vacíos p. ej. De: ["10", "", "30"] a ["10", "30"]
  //map(numero => Number(numero))...Convierte texto a números. p. ej. De: ["10", "20", "30"] a [10, 20, 30]
  const arreglo = texto
    .split(",")
    .map(numero => numero.trim())
    .filter(numero => numero !== "")
    .map(numero => Number(numero));

  // Verificar que todos sean números válidos
  for (let i = 0; i < arreglo.length; i++) {
  if (isNaN(arreglo[i])) {
    RESULTADO.innerHTML =
      "Introduce únicamente números separados por comas.";
    return;
  }
}

  // Verificar que haya al menos un número
  if (arreglo.length === 0) {
    RESULTADO.innerHTML = "Debes introducir al menos un número.";
    return;
  }

  // Calcular promedio
  const resultadoPromedio = promedio(arreglo);

  // Mostrar resultado
  RESULTADO.innerHTML = `El promedio es: ${resultadoPromedio}`;
};

// LISTENER
FORM.addEventListener("submit", (e) => { //cuando el usuario hace click en el boton, submit llama la funcion...main = función que se ejecuta*/
  e.preventDefault(); // evita recargar la página
  main();
});