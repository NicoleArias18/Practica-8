// Ejercicio 4: Recursión 
// Implementa las siguientes funciones recursivas: 
// • Una función factorial que calcule el factorial de un número 
// • Una función fibonacci que calcule el n-ésimo número de la secuencia de Fibonacci 
// • Una función sumarDigitos que sume todos los dígitos de un número entero 
// Demuestra el funcionamiento de cada función con diferentes valores y explica el caso 
// base y el caso recursivo de cada una.

function factorial(n){
    if(n===0 || n===1){
        return 1 //caso base

    }else{
        return n * factorial(n-1) //caso recursivo
    }
}

function fibonacci(n){
    //caso base 1, si n es 0, el resultado es 0
    if(n===0){
        
        return 0 //caso base 1
        // caso base 2: si n es 1, el resultado es 1
    }else if (n===1){
        return 1 //caso base 2

    }else{
        // el n-esimo numero de fibonacci es la suma de los 2 anteriores 
        return fibonacci(n-1)+ fibonacci(n-2) //caso recursivo
    }
}

function sumarDigitos(num){
    //caso base, si el numero tiene solo un digito, se devuelve asi como esta
    if (num < 10){
        return num

    }else{ // caso recursivo 
        //se toma el ultimo digito y lo sumamos con la suma de los digitos restantes
        return (num % 10) + sumarDigitos(Math.floor(num / 10)) //caso recursivo

    }
}

console.log("Factorial de 7:", factorial(7))

console.log("Fibonacci de 9:", fibonacci(9))

console.log("Suma de digitos de 12345:", sumarDigitos(12345))