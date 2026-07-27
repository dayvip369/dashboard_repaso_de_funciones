// OBTENER ELEMENTOS DEL HTML
const CELSIUS = document.getElementById("celsius"); //document = toda la página HTML 
const BTN1 = document.getElementById("btn1");  //getElementById() = busca un elemento por su id
const RESULTADO1 = document.getElementById("resultado1");

const FAHRENHEIT = document.getElementById("fahrenheit"); 
const BTN2 = document.getElementById("btn2");  
const RESULTADO2 = document.getElementById("resultado2");

// 🔥 FUNCIONES DE LÓGICA (PURAS)
// ==========================

// Celsius -> Fahrenheit
//F=(C×5/9​)+32
//1 °C equivale a 1.8 °F ...180ºF/100ºC = 9/5
//Se suma "32" Porque los “cero” no coinciden: 0 °C no es 0 °F
const celsiusAFahrenheit = (grados) => {
  return (grados * 9/5) + 32; 
};

// Fahrenheit -> Celsius
//C=(F−32)×5/9
//1.8 °F equivale a 1 °C ...100ºC/180ºF = 5/9
//Se resta "32" Porque los “cero” no coinciden: 32 °F no es 0 °C
const fahrenheitACelsius = (grados) => {
  return (grados - 32) * 5/9;
};

// ==========================
// 🧠 FUNCIONES MAIN: Celsius -> Fahrenheit 
// ==========================

const main = () => {
  const valor = Number(CELSIUS.value);
  const resultado = celsiusAFahrenheit(valor);
  RESULTADO1.innerHTML = `${valor} °C = ${resultado} °F`;
  return resultado;

};

// ==========================
// 🧠 FUNCIONES MAIN: Fahrenheit -> Celsius
// ==========================

const main2 = () => {
  const valor = Number(FAHRENHEIT.value);
  const resultado = fahrenheitACelsius(valor);
  RESULTADO2.innerHTML = `${valor} °F = ${resultado} °C`;
  return resultado;

};

// LISTENER
BTN1.addEventListener("click", main); //"click" = cuando el usuario hace click...main = función que se ejecuta*/
BTN2.addEventListener("click", main2); //"click" = cuando el usuario hace click...main = función que se ejecuta*/

