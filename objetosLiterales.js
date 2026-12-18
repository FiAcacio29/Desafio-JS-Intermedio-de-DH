// Crear un objeto

/*let persona = {
    nombre : "Ezequiel", 
    apellido : "Diaz",
    edad : 30,
};*/

// acceder a las propiedades de un objeto
//console.log(persona.edad);

//cargar una nueva propiedad 
//persona.deporteFavorito = "Futbol";
//console.log(persona);

// Modificar una propiedad
//persona.edad = 31;
//console.log(persona);

// Eliminar una propiedad
//delete persona.deporteFavorito;
//console.log(persona);

// llamada A UNA propiedad dentro de un objeto
let persona = {
    nombre : "Ezequiel", 
    apellido : "Diaz",
    edad : 30,
    saludar : function(){
        return "Hola, me llamo " + this.nombre + " " + this.apellido;
    }
};

console.log(persona.saludar());