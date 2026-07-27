// OBTENER ELEMENTOS DEL HTML
const BTN = document.getElementById("btn");  //document = toda la página HTML 
const RESULTADO = document.getElementById("resultado"); //getElementById() = busca un elemento por su id

// Crear la función que genera un número aleatorio entre dos valores
//funcion flecha en lugar de: function nombreFuncion() {} ... //min = 501 max = 600
const obtenerAleatorio = (min, max) => { 

 //Math.floor = Elimina los decimales hacia abajo
 //Math.random: Genera un número decimal aleatorio entre: 0 y 0.999999...
 //Multiplicación: Math.random() * (max = 600 - min = 501 + 1 da: 100)
 //Por tanto: Math.random(0 y 0.999999) * 100 =  p. ej. 0.1*100= 10
 //Sumar el mínimo: + 501 ...obtenemos: 501, 502, 503 ... 600
 //retur: devuelve este valor a quien llamó la función
  return Math.floor(Math.random() * (max - min + 1)) + min; 
};

// Función principal: esta función se ejecutará cuando el usuario pulse el botón.
const main = () => {

  // Los límites del rango.
  const minimo = 501;
  const maximo = 600;

  // Llamada a la función
  // te paso 501 y 600, devuélveme un número aleatorio (obtenerAleatorio)”
  const resultado = obtenerAleatorio(minimo, maximo);

  // Mostrar resultado
  RESULTADO.innerHTML = `Número aleatorio: ${resultado}`;
  return resultado;

};


// LISTENER
BTN.addEventListener("click", main); //"click" = cuando el usuario hace click...main = función que se ejecuta*/