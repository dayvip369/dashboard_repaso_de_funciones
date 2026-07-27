// OBTENER ELEMENTOS DEL HTML
const FECHA = document.getElementById("fecha"); //document = toda la página HTML 
const BTN = document.getElementById("btn");  //getElementById() = busca un elemento por su id
const RESULTADO = document.getElementById("resultado");

// FUNCIÓN QUE RECIBE LA FECHA POR PARÁMETRO
const calcularAnios = (fechaNacimiento) => { //equivale a: function calcularAnios(fechaNacimiento){
 

//Obtener la fecha actual
  const hoy = new Date();

//Calcular la diferencia de AÑOS.   *//getFullYear() = obtiene el año
//hoy.getFullYear()...devuelve...2026
//fechaNacimiento.getFullYear()...devuelve... 1984
//Entonces...2026 - 1984
  let anios = hoy.getFullYear() - fechaNacimiento.getFullYear();

//Obtener MES y DIA "hoy" ... *JavaScript cuenta los meses desde 0.
  const mesActual = hoy.getMonth();
  const diaActual = hoy.getDate();

//Obtener MES y DIA "fechaNacimiento" ...*JavaScript cuenta los meses desde 0.
  const mesNacimiento = fechaNacimiento.getMonth();
  const diaNacimiento = fechaNacimiento.getDate();

//Verificar si ya cumplió años  
//mesActual < mesNacimiento ...Si todavía no llegamos al mes de cumpleaños...Ej. Hoy: Marzo Cumpleaños: Mayo ...JS: 2 < 4..*JavaScript cuenta los meses desde 0.
//Esto: || significa: OR ...//Esto: && significa AND...
//mesActual === mesNacimiento...Estamos en el mismo mes pero falta el día... diaActual < diaNacimiento ...
//anios--;...Entonces:Todavía no cumplió años = Restar un año porque aun no cumple años
  if (mesActual < mesNacimiento || (mesActual === mesNacimiento && diaActual < diaNacimiento)){
      anios--;}
  return anios;
  };

// FUNCIÓN PRINCIPAL
const main = () => {
  // Leer dato ...
  // Obtiene el valor del input.
  // Convertir a objeto Date: Transforma:"1984-05-23"....en un objeto fecha.
  const fechaTexto = FECHA.value;
  const fechaNacimiento = new Date(fechaTexto);

  // Llamar a la función "calcularAnios" y guardar el resultado "const resultado"
  const resultado = calcularAnios(fechaNacimiento);

  // Mostrar resultado
  RESULTADO.innerHTML = `Han pasado ${resultado} años.`;
};

// LISTENER
BTN.addEventListener("click", main); //"click" = cuando el usuario hace click...main = función que se ejecuta*/


