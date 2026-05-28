import promptSync from 'prompt-sync';

const prompt = promptSync();
// Variables y datos
//Ejercicio 1
let nombre = "Ramiro";
let edad = 24;
let esEstudiante = true;

//Ejercicio 2
let sinValor = undefined;
let valorNulo = null;
console.log(sinValor, valorNulo);

//Ingreso de Datos por Teclado
//Ejercicio 1
let year = parseInt(prompt("Ingrese año de nacimiento: "));
let edadCliente = 2026 - year;
console.log(`Su edad es: ${edadCliente}`);

//Ejecicio 2
let num1 = parseInt(prompt("Ingrese el primer numero: "));
let num2 = parseInt(prompt("Ingrese el segundo numero: "));
let resultado = num1 + num2;
console.log(`El resultado de la suma de estos numeros es: ${resultado}`);

//Condicional if
//Ejercicio 1
let mas18 = parseInt(prompt("Ingrese su edad: "));
if(mas18 < 18){
    console.log("No puedes entrar");
}else{
    console.log("Puedes entrar");
};

//Ejercicio 2
let number = parseInt(prompt("Ingrese un numero: "));
if (number < 0) {
    console.log("Es negativo");
} else if(number > 0) {
    console.log("Es positivo");
}else{
    console.log("Es cero");
};

//Bucle while
//Ejercicio 1
let vueltas = parseInt(prompt("Ingrese un numero de vueltas: "));
let i = 1;
while(i <= vueltas){
    console.log(i)
    i++
};

//Ejercicio 2
let password = prompt("Ingrese su contraseña: ");
const passwordValid = "1234";

while (password !== passwordValid) {
    let password = prompt("Ingrese su contraseña: ");
    console.log("Contraseña correcta");
    break;
};

//Bucle for
// Ejercicio 1
for (let i = 1; i <= 10; i++) {
    console.log(i)
};

//Ejercicio 2
let numMulti = parseInt(prompt("Ingrese un numero: "));
for (let i = 1; i <= 10; i++) {
    console.log(`${numMulti} x ${i} = ${numMulti*i}`)
};




