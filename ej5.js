// Ejercicio 5: Scope y Closures 
// Crea una función crearContador que retorne un objeto con métodos para incrementar, 
// decrementar y obtener el valor actual de un contador. El valor del contador debe ser 
// privado (no accesible directamente desde fuera). Demuestra cómo múltiples contadores 
// pueden mantener sus propios valores independientes usando closures.

function crearContador(){
    //variable privada, solo accesible dentro de la funcion
    let contador = 0
    // retornanos un objeto con 3 metodos
    //sumar el contador en 1
    return{
    incrementar: function(){
        contador++
    },
    //restar el contador en 1
    descrementar: function(){
        contador--
    },
    //devuelve los valores actuales del contador
    valorContador: function(){
        return contador
    }


    }
}

let contador1 = crearContador()
let contador2 = crearContador()
console.log("Contador 1:", contador1.valorContador())

contador2.descrementar()
console.log("Contador 2", contador2.valorContador())

console.log("Contador 1 sigue siendo:", contador1.valorContador())
console.log("Contador 2 sigue siendo:", contador2.valorContador())