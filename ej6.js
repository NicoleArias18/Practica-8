// Ejercicio 6: Funciones con parámetros por defecto 
// Crea una función crearPerfil que reciba los siguientes parámetros: nombre (obligatorio), 
// edad (por defecto 18), ciudad (por defecto "No especificada"), y profesión (por defecto 
// "Estudiante"). La función debe retornar un objeto con toda la información del perfil. 
// Demuestra diferentes formas de llamar la función omitiendo algunos parámetros. 

function crearPerfil(nombre, edad=23, ciudad= "no especificada", profesión = "Maestro"){
    //retornamos el objeto
    return{
        nombre:nombre,
        edad:edad,
        ciudad:ciudad,
        profesión:profesión
    }
}

//Funcionamieto
//Todos los parametros
let perfil1 = crearPerfil("Juan", 22,"San Miguel", "Ingeniero en Software")
console.log("Perfil 1:", perfil1)

//Solo con nombre
let perfil2 = crearPerfil("Maria") //Los otros datos quedaran por defecto
console.log(perfil2)

//Solo nombre y edad
let perfil3 = crearPerfil("Julio", 25)
console.log("Perfil 3:", perfil3)
