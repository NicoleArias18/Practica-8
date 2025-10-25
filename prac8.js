// //funcion para numero al cuadrado
// const square = (num) =>  num*num

// const res = square(2)
// console.log(res);

// function mapDef(arr, callback){
//     const resultado = []
  
//     for (let i=0; i < arr.length; i++){
//         resultado[i] = callback(arr[i])

//     }
//     console.log({resultado})
//     return resultado
// }
// let arr = [1, 2 ,3]
// const squares = mapDef(arr, square)
// console.log(squares)

//factorial
//n= cualquier numero
function factorial (n){
    console.log("recibido", n)
   
if(n === 0 || n === 1){
return 1

}else{
    console.log("resolviendo", n )
     return n * factorial(n - 1)


  }
}


//ejemplos
console.log("factorial: 3", factorial(100) )
// console.log("factorial: 3", factorial(5) )
// console.log("factorial: 3", factorial(6) )



