// Ejercicio 2: Expresiones de función y funciones anónimas 
// Define la misma función calcularCubo de dos maneras diferentes: como declaración de 
// función y como expresión de función asignada a una variable. Luego, crea una función que 
// reciba un array de números y use una función anónima como callback para transformar 
// cada elemento (por ejemplo, elevar al cuadrado). Muestra los resultados de ambos 
// enfoques.
console.log(`El numero 2 elevado al cubo (declaracion) es igual a: ${calcularCubo(2)}`)

function calcularCubo(n1){
    let cubo = (n1)**3
    return cubo
}

let calcularCubo2 = function(n1){
    let cubo = n1**3
    return cubo
}

console.log(`El numero 4 elevado al cubo (expresion) es igual a:  ${calcularCubo2(4)}`)

function arrayCuadrado(numeros, callback){
let resultado = []

for(let i = 0; i < numeros.length; i++){
    resultado.push(callback(numeros[i]))
}

return resultado
}

let numeros = [2,3,4,5,6]

let cuadrados = arrayCuadrado(numeros, function(num){
    return num**2
})

console.log("Array original:", numeros)
console.log("Array al cuadrado: ", cuadrados)
