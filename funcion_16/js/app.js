// OBTENER ELEMENTOS DEL HTML
const NUMEROS = document.getElementById("numeros"); //document = toda la página HTML 
const BTN = document.getElementById("btn");  //getElementById() = busca un elemento por su id
const RESULTADO = document.getElementById("resultado");

// FUNCIÓN PURA
//Recibe un array: [1, 4, 5] 
//Y devuelve otro array con cada número al cuadrado: [1, 16, 25]
const elevarAlCuadrado = (arrayNumeros) => {

//Creamos array vacío. Aquí guardaremos los resultados.
  const resultado = [];
//for = Bucle:Recorremos el array
//let i = 0 ...empieza en 0; 
//i < arrayNumeros.length;...ve de inicio-hasta el final del array 
//i++ ... avanza de uno en uno
  for (let i = 0; i < arrayNumeros.length; i++) {
//resultado → guardamos el resultado
//push → añadir al nuevo array llamado "resultado"
//arrayNumeros[i] ...Accedemos a cada número: i = 0 1 2  ...valor = 1 4 5
//** 2 → elevar al cuadrado
    resultado.push(arrayNumeros[i] ** 2);
  }
  return resultado;
};

// MAIN (CONTROL DEL PROGRAMA)
const main = () => {
  const valor = NUMEROS.value; //Es texto, no array aún: "1,4,5"

  // Convertir string a array de números
  const arrayNumeros = valor.split(","); //split(",") = convierte texto en array: "1,4,5" → ["1", "4", "5"]

//Creamos array vacío. Aquí guardaremos los resultados.
  const numerosLimpios = [];

  // Convertir "array de numeros" a "número" 
  for (let i = 0; i < arrayNumeros.length; i++) {
    
//push → añadir al nuevo array llamado "numerosLimpios" 
    numerosLimpios.push(Number(arrayNumeros[i]));
  }

  // Validar que todos sean números
  for (let i = 0; i < numerosLimpios.length; i++) {
    if (isNaN(numerosLimpios[i])) {
      RESULTADO.innerHTML = "❌ Error: solo números válidos";
      return;
    }
  }

  // Llamar a la función pura
  const resultado = elevarAlCuadrado(numerosLimpios);

  // Mostrar resultado
  RESULTADO.innerHTML = "Resultado: " + resultado.join(", ");
};

// LISTENER
BTN.addEventListener("click", main); //"click" = cuando el usuario hace click...main = función que se ejecuta*/