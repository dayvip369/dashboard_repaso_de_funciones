// OBTENER ELEMENTOS DEL HTML
const NUMEROS = document.getElementById("numeros"); //document = toda la página HTML 
const BTN = document.getElementById("btn");  //getElementById() = busca un elemento por su id
const RESULTADO = document.getElementById("resultado");



// FUNCIÓN QUE RECIBE EL ARRAY Y DEVUELVE [MAYOR, MENOR]
const obtenerMayorYMenor = (array) => { //array: recibe un array de números [1, 4, 5, 99, -60]
    //...array: Convierte [1, 4, 5, 99, -60] en 1, 4, 5, 99, -60
  const mayor = Math.max(...array); //max: Busca el número más grande ...99
  const menor = Math.min(...array); //min: Busca el número más pequeño ...-60
  return [mayor, menor]; //Devuelve un nuevo array: [99, -60]
};


// FUNCIÓN PRINCIPAL
function main() {

  // Leer datos
  let texto = NUMEROS.value.trim(); //trim: Elimina espacios al principio y al final.

  // Convertir texto a array de números
  //split(",")...Convierte "texto": ["1, 4, 5, 99, -60"] en texto separado por una coma: ["1", " 4", " 5", " 99", " -60"]
  //.map(function(numero)...recorre cada elemento del array y crea un nuevo array aplicando la función (numero)...["1", " 4", " 5", " 99", " -60"]...[1, 4, 5, 99, -60]
  
  //return...regresa el valor a la funcion (número)
  // Number("1")...convierte c/texto en número...p. ej. "1" ... 1
  // trim()...Elimina espacios al principio y al final:_"1".trim()= "1"
  let arrayNumeros = texto.split(",").map(function(numero) {return Number(numero.trim());
});

  // Validar que todos sean números
  //for: (iniciacion, condicion, incremento)
  //for: recorre el array ...
  //let i = 0 (inicia en cero); ...
  // i < arrayNumeros.length (mientras i sea menor que la longitud del array, el bucle sigue ejecutándose de inicio-fin.);
  // i++ (cuando se cumple lo anterior (true) ya no inicies desde cero i=0, ahora inicia en 1 (i++...i = i + 1;) ve al siguiente valor
 for (let i = 0; i < arrayNumeros.length; i++) {

//if: sino...   
//isNaN(arrayNumeros[i]: cuando el valor de let i en "arrayNumeros" no es un numero (is not a Number (isNaN)) entonces...RESULTADO.innerHTML...etc.
  if (isNaN(arrayNumeros[i])) {
    RESULTADO.innerHTML = "Todos los valores deben ser números.";
    return;
  }

}
  // Llamar a la función y guardar el resultado
  let resultado = obtenerMayorYMenor(arrayNumeros);

  // Mostrar resultado
  //Un array tiene posiciones: [99, -60] ↑    ↑  `[0    1]
  RESULTADO.innerHTML = `<strong>Número más alto:</strong> ${resultado[0]}<br><strong>Número más bajo:</strong> ${resultado[1]}`;
}

// LISTENER
BTN.addEventListener("click", main); //"click" = cuando el usuario hace click...main = función que se ejecuta*/