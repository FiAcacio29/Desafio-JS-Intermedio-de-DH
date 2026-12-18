// ejercicio 1- Unir dos arrays
function unirArrays(arr1, arr2) {
    return arr1.concat(arr2);
}

let arregloPrueba = [4, 5, 6]
console.log(unirArrays([1, 2, 3],arregloPrueba )); // Output: [1, 2, 3, 4, 5, 6]

// ejercicio 2- Eliminar primer elemento en un array mediante funcion 
function eliminarPrimerElemento(array) {
    array.shift();
    return array;
}

let colores = ["negro", "azul", "violeta", "rojo"]
console.log(eliminarPrimerElemento(colores))

// ejercicio 3
function convertirTexto(string){
    console.log(string.toLowerCase());
    console.log(string.toUpperCase());
}

let palabras = "Hola como estas, me llamo fiama"
convertirTexto(palabras)

// ejercicio 4

let persona = {
    nombre : "Sandra",
    edad: 25,
    ocupacion: "Ingeniera"
}

function mostrar(quien){
    console.log(quien.nombre)
    console.log(quien.edad)
    console.log(quien.ocupacion)
}

persona.estudio= "Universitario"
persona.habilidades = "js,ccs,html"

mostrar(persona)

// ejercicio 5

persona.ubicacion = {
    codigoPostal: 5000,
    ciudad: "Cordoba",
    calle: "Rafael Nuñez",
    numero:"2230"
};
console.log(persona)

function eliminar(objeto, prop){
   switch(prop){
    case "nombre":
        delete objeto.nombre
    break;
    case "edad":
        delete objeto.edad
    break;
    case "ocupacion":
        delete objeto.ocupacion
    break;
    case "habilidades":
        delete objeto.habilidades
    break;
    case "estudio":
        delete objeto.estudio
    break;
    case "ubicacion":
        delete objeto.ubicacion
    break;
    default:
        console.log("Dicha propiedad no existe en el objeto");
    break;
   }
}

eliminar(persona, "nombre");
console.log(persona)
