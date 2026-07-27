// OBTENER ELEMENTOS DEL HTML
const NUMEROS = document.getElementById("numeros"); //document = toda la página HTML 
const BTN = document.getElementById("btn");  //getElementById() = busca un elemento por su id
const RESULTADO = document.getElementById("resultado");

// FUNCIÓN QUE SE ENCARGA DE SEPARAR PARES E IMPARES
const separarParesImpares = (arrayNumeros) => {
  let pares = [];
  let impares = [];

  for (let i = 0; i < arrayNumeros.length; i++) {
    if (arrayNumeros[i] % 2 === 0) {
      pares.push(arrayNumeros[i]);
    } else {
      impares.push(arrayNumeros[i]);
    }
  }

  return {
    pares: pares,
    impares: impares
  };
};

// FUNCIÓN PRINCIPAL
function main() {
  let entrada = NUMEROS.value.trim();

  // Convertir a arreglo de números
  let arregloNumeros = entrada.split(",").map(num => Number(num.trim()));

  // Validar que todos sean números
  for (let i = 0; i < arregloNumeros.length; i++) {
    if (isNaN(arregloNumeros[i])) {
      RESULTADO.innerHTML =
        "Solo debes ingresar números separados por comas.";
      return;
    }
  }

  // Llamar a la función
  let resultado = separarParesImpares(arregloNumeros);

  // Mostrar resultado
  RESULTADO.innerHTML = `
    <strong>Pares:</strong> [${resultado.pares.join(", ")}] <br>
    <strong>Impares:</strong> [${resultado.impares.join(", ")}]
  `;
}

// LISTENER
BTN.addEventListener("click", main); //"click" = cuando el usuario hace click...main = función que se ejecuta*/