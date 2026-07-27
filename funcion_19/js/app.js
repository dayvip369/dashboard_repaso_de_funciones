// OBTENER ELEMENTOS DEL HTML
const NUMEROS = document.getElementById("numeros"); //document = toda la página HTML 
const BTN = document.getElementById("btn");  //getElementById() = busca un elemento por su id
const RESULTADO = document.getElementById("resultado");

// FUNCIÓN QUE ORDENA LOS NÚMEROS
const ordenarNumeros = (arreglo) => {

//...arreglo → copia el array (para no modificar el original)
//.sort((a, b) => a - b) → ordena de menor a mayor
//.sort((a, b) => b - a) → ordena de mayor a menor
  const asc = [...arreglo].sort((a, b) => a - b);
  const desc = [...arreglo].sort((a, b) => b - a);
  return {
    asc,
    desc
  };
};

// FUNCIÓN PRINCIPAL
const main = () => {

  // Leer dato del input
  const texto = NUMEROS.value;

  // Validar que no esté vacío
  if (texto === "") {
    RESULTADO.innerHTML = "Por favor, introduce números.";
    return;
  }

  // Convertir a arreglo de números
  const arreglo = texto.split(",").map(num => Number(num.trim()));

  // Validar que todos sean números
  const sonNumerosValidos = arreglo.every(num => !isNaN(num));

  if (!sonNumerosValidos) {
    RESULTADO.innerHTML = "Solo se permiten números separados por comas.";
    return;
  }

  // Llamar a la función y guardar el resultado
  const resultado = ordenarNumeros(arreglo);

  // Mostrar resultado
  RESULTADO.innerHTML = `
    <strong>Ascendente:</strong> [${resultado.asc.join(", ")}] <br>
    <strong>Descendente:</strong> [${resultado.desc.join(", ")}]
  `;
};
  


// LISTENER
BTN.addEventListener("click", main); //"click" = cuando el usuario hace click...main = función que se ejecuta*/