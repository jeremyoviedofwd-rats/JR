/* 1 */

function validarInventario(productos) {
    const contieneAgotado = productos.includes("agotado");

    const tieneNombreLargo = productos.some(
        producto => producto.length > 15
    );

    return contieneAgotado || tieneNombreLargo;
}

// Ejemplos de prueba
console.log(validarInventario(["arroz", "leche", "agotado"]));
// true

console.log(validarInventario(["arroz", "supermercado", "leche"]));
// false

console.log(validarInventario(["arroz", "refrigerador industrial", "leche"]));
// true

console.log(validarInventario(["arroz", "leche", "cafe"]));
// false

/* 2 */


const usuarios = [
    { nombre: "Jeremy", edad: 17 },
    { nombre: "Carlos", edad: 25 },
    { nombre: "Ana", edad: 19 },
    { nombre: "Luis", edad: 16 },
    { nombre: "María", edad: 30 }
];

// Buscar el primer usuario mayor de edad
const primerMayor = usuarios.find(usuario => usuario.edad > 18);

// Quedarse con los tres primeros usuarios
const primerosTres = primerMayor.slice(0, 3);

console.log("Primer usuario mayor de edad:", primerMayor);
console.log("Primeros tres usuarios:", primerosTres);

/* P2 */

/* codigo con el error  */

const usuarios = [
    { nombre: "Jeremy", edad: 17 },
    { nombre: "Carlos", edad: 25 },
    { nombre: "Ana", edad: 19 },
    { nombre: "Luis", edad: 16 },
    { nombre: "María", edad: 30 }
];

// Buscar el primer usuario mayor de edad
const primerMayor = usuarios.find(usuario => usuario.edad > 18);

// Quedarse con los tres primeros usuarios
const primerosTres = primerMayor.slice(0, 3);

console.log("Primer usuario mayor de edad:", primerMayor);
console.log("Primeros tres usuarios:", primerosTres);


/* promp utilizado: Tengo este código de JavaScript con errores intencionales. Identifi
ca todos los errores y corrígelo. El código debe utilizar find() para localizar el 
primer usuario mayor de edad y slice() para obtener los tres primeros usuarios del arreglo. 
Explica por qué ocurre cada error y proporciona el código corregido. */


//correccion propuesta x la ia

const usuarios = [
    { nombre: "Jeremy", edad: 17 },
    { nombre: "Carlos", edad: 25 },
    { nombre: "Ana", edad: 19 },
    { nombre: "Luis", edad: 16 },
    { nombre: "María", edad: 30 }
];

// Buscar el primer usuario mayor de edad
const primerMayor = usuarios.find(usuario => usuario.edad >= 18);

// Obtener los tres primeros usuarios
const primerosTres = usuarios.slice(0, 3);

console.log("Primer usuario mayor de edad:", primerMayor);
console.log("Primeros tres usuarios:", primerosTres);