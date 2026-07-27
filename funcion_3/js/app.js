// OBTENER ELEMENTOS DEL HTML
const TEXTO = document.getElementById("texto");
const CARACTER = document.getElementById("caracter");
const BTN = document.getElementById("btn");
const RESULTADO = document.getElementById("resultado");

const cadena = (parrafo,caracter)  => { //Función flecha que recibe: parrafo → el texto completo / caracter → el separador
let palabra = parrafo.split(" ") //split: divide el texto cada vez que encuentra un espacio. Resultado array: ["hola", "que", "tal"]
let unir = palabra.join(caracter); // join: Unir elementos de array usando el separador(caracter) : Ej: ["hola", "que", "tal"].join(",") Resultado: "hola,que,tal"
return unir; //Retornar el resultado (devuelve un nuevo texto modificado)
}

const boton = () => { //Esta función se ejecuta cuando haces click en el botón.
    let frase = TEXTO.value; //Obtener valores escritos por el usuario
    let separa = CARACTER.value; //Obtener valores escritos por el usuario
let result = cadena(frase, separa); //Llamar a la función cadena y toma el valor de (texto con valor: frase, separa). Let result = guarda el resultado

//Mostrar resultado o "EVENTO" en HTML 
let resultado = RESULTADO.innerHTML = result; 
return resultado;
};

//Escuchador
BTN.addEventListener("click",boton);
