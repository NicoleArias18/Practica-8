// Ejercicio 1: Declaración y llamada de funciones básicas 
// Implementa una función formatearSaludo que reciba dos parámetros: un 
// objeto persona con propiedades nombre, edad y una cadena horaDelDia (por ejemplo, 
// "mañana", "tarde", "noche"). Retorna el saludo personalizado considerando la edad (usa 
// una variante formal para mayores de edad) y ajusta el mensaje según la hora del día. 
// Luego, crea otra función calcularArea que reciba el radio de un círculo y retorne su área. 
// Demuestra el uso de ambas funciones con diferentes valores de entrada y muestra los 
// resultados por consola. 

import readline from 'readline'


const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
});


 function formatearSaludo(persona, horaDelDia="tarde"){
    

     if (persona.edad < 18){ 
         console.log(`Buenos ${horaDelDia},  ${persona.nombre}`) //si la persona es menor de edad, usa un salido menos formal
    }else{
         console.log(`Hola, muy buenas ${horaDelDia}, ${persona.nombre}`) //si la persona es mayor, se usa un saludo un poco mas formal
   }
    
 }


 function calcularAreadelCirculo(radio){
   let area = Math.PI * (parseFloat(radio)**2) //Formula:area = π * radio², Math.PI nos da el valor de π
   


    console.log("El area del circulo es: ",area.toFixed(2) ) // use toFixed para que solo muestre un total de 2 decimales
 }

rl.question("Ingrese su nombre: ", nombre =>{ //pregunta el nombre de la persona
    rl.question("Ingrese su edad: ", edad=>{ //pregunta la edad
         rl.question("Ingrese la hora del dia: ", horaDelDia=>{ //pregunta la hora del dia      
       let persona ={ //<--Creamos el objeto persona
         nombre: nombre,
         edad: parseInt(edad)//convertimos la edad de texto a numero 
     }
          formatearSaludo(persona, horaDelDia) //Llamamos la funcion del saludo
           
      



 rl.question("Ingrese el radio del circulo: ", radio=>{ //Pregunta el radio del circulo
     calcularAreadelCirculo(radio) //Llamamos la funcion que nos calcula el area del circulo 
     rl.close()
            })
     
         })
        
     })

 })


