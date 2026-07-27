// OBTENER ELEMENTOS DEL HTML
const CORREO = document.getElementById("correo"); //document = toda la página HTML 
const BTN = document.getElementById("btn");  //getElementById() = busca un elemento por su id
const RESULTADO = document.getElementById("resultado");

// FUNCIÓN QUE VALIDA EL EMAIL
// Parametro = email ...
const validarEmail = (email) => {
  // Expresión regular básica para emails ... Define una regla "const patron":
//^ → empieza aquí,
// [] → considera lo que este dentro de aqui 
// [^\s@]+ → cualquier cosa menos espacios o @ (usuario), 
// +@ → obligatorio,
// [^\s@]+ → dominio (gmail, outlook…),
// +\. → punto obligatorio, 
// +$ → termina aqui (es, com…) 
  const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// .test() comprueba si el email cumple la regla ... true → válido/false → no válido y devuelve el valor
  return patron.test(email);
};

// FUNCIÓN MAIN (CONTROLADOR)
const main = () => {
  // Leer datos
  const emailvalue = CORREO.value

  // Llamar a la función lógica
  const esValido = validarEmail(emailvalue);

  // Mostrar resultado
  if (esValido) {
    RESULTADO.innerHTML = "✅ El email es válido.";
  } else {
    RESULTADO.innerHTML = "❌ El email no es válido.";
  }
};

// LISTENER
BTN.addEventListener("click", main); //"click" = cuando el usuario hace click...main = función que se ejecuta*/