// Ejercicio 3: Funciones como argumentos (Higher-order functions)
//  Implementa una función llamada procesarArray que reciba un array de números y una 
// función como parámetros. Esta función debe aplicar la función recibida a cada elemento 
// del array. Crea diferentes funciones de procesamiento (duplicar, elevar al cuadrado, 
// calcular la raíz cuadrada) y demuestra cómo procesarArray puede usar cada una de ellas.
function procesarArray(array, funcion){
    const resultado = []
    for (let i=0; i< array.length; i++){
        resultado.push(funcion(array[i]))

    }
    return resultado
}
function duplicar(numero){
    return numero * 2
}

function cuadrado(numero){
    return numero **2
}

function raiz(numero){
    return Math.sqrt(numero)
}

let numeros = [2,4,6,8]

console.log(numeros)
console.log("Numeros duplicados", procesarArray(numeros, duplicar))
console.log("Numeros al cuadrado:", procesarArray(numeros, cuadrado))
console.log("Raiz de los numeros:", procesarArray(numeros, raiz))