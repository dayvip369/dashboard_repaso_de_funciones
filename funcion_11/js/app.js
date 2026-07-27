 // OBTENER ELEMENTOS DEL HTML
const BINARIO = document.getElementById("binario"); //document = toda la página HTML 
const BTN1 = document.getElementById("btn1");  //getElementById() = busca un elemento por su id
const RESULTADO1 = document.getElementById("resultado1");

const DECIMAL = document.getElementById("decimal"); 
const BTN2 = document.getElementById("btn2");  
const RESULTADO2 = document.getElementById("resultado2");

// FUNCIONES PURAS (CON RETURN)

// binario -> decimal
//parseInt() convierte texto en número.
//base 2 significa binario (dos numeros=binario)
//return parseInt(num, base);...regresa el valor cuando sea un numero con dos numeros de base
const binarioADecimal = (num, base) => {
  return parseInt(num, base);
};

// decimal -> binario    
//decimalABinario... Convierte texto → número → binario..Ej."10" → Number("10") → 10...10.toString(2) → "1010"...Resultado final: "1010"
//Convierte el número a binario usando .toString(2) ...Ejemplo:(10).toString(2) → "1010"
//Number(num)...Convierte el valor a número real...Ejemplo:Number("10") → 10, 
//.toString(2)...Convierte ese número a otra base...Ejemplo: (10).toString(2) → "1010"...El 2 significa:base 2 = binario
const decimalABinario = (num) => {
  return Number(num).toString(2);
};


// FUNCIONES MAIN (LÓGICA)

const main = () => {
  const valor = BINARIO.value.trim();

  // validación básica....La condición completa será verdadera si:
  //valor === ""...Comprueba si la cadena está vacía..
  //OR ("o")
  
  //! ... El signo ! niega el resultado...quiere decir SiNO tiene solo 0 y 1 (!/^[01]) ......Resultado:false (!true)
  // ^ ...Inicio del texto
  //[01]...Solo permite los caracteres 0 o 1
  //+ ... Uno o más caracteres
  //$ ... Fin del texto
  //.test(valor)...comprueba si valor coincide con la expresión regular...Ej.:/^[01]+$/.test("1010"); // true.../^[01]+$/.test("1020"); // false

  //(valor === "" || !/^[01]+$/.test(valor))...Si está vacío ❌ O si no tiene solo 0 y 1 ❌...Por tanto, solo acepta cadenas como: "0", "1", "1010", "111111", "0001" ...y rechaza: "102", "abc", "10a1", "", "2"
  if (valor === "" || !/^[01]+$/.test(valor)) {
    RESULTADO1.innerHTML = "❌ Introduce un número binario válido (solo 0 y 1)";
    return;
  }

  const resultado = binarioADecimal(valor, 2);

  RESULTADO1.innerHTML = `<strong>Resultado:</strong> ${resultado} (base 10)`;
};

const main2 = () => {
  const valor = DECIMAL.value.trim();

  // validación básica
  if (valor === "" || isNaN(valor)) {
    RESULTADO2.innerHTML = "❌ Introduce un número decimal válido";
    return;
  }

  const resultado = decimalABinario(valor);

  RESULTADO2.innerHTML = `<strong>Resultado:</strong> ${resultado} (base 2)`;
};

// LISTENER
BTN1.addEventListener("click", main); //"click" = cuando el usuario hace click...main = función que se ejecuta*/
BTN2.addEventListener("click", main2); //"click" = cuando el usuario hace click...main = función que se ejecuta*/



/*¿Qué hace este programa?

Tienes dos conversiones:

Binario ➜ Decimal (ej: 1010 → 10)
Decimal ➜ Binario (ej: 10 → 1010)

El flujo siempre es el mismo:

El usuario escribe un número en el HTML
Hace click en un botón
Se ejecuta una función main
Esa función:
lee el valor
lo valida
lo manda a una función “pura”
La función pura devuelve el resultado (return)
Se muestra en pantalla */
