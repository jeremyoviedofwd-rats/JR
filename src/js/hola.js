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


const usuarios1 = [
    { nombre: "Jeremy", edad: 17 },
    { nombre: "Carlos", edad: 25 },
    { nombre: "Ana", edad: 19 },
    { nombre: "Luis", edad: 16 },
    { nombre: "María", edad: 30 }
];

// Buscar el primer usuario mayor de edad
const primerMayor1 = usuarios1.find(usuario => usuario.edad > 18);

// Quedarse con los tres primeros usuarios
const primerosTres1 = usuarios1.slice(0, 3);

console.log("Primer usuario mayor de edad:", primerMayor1);
console.log("Primeros tres usuarios:", primerosTres1);

/* P2 */

/* codigo con el error  */

/* const usuarios = [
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
 */

/* promp utilizado: Tengo este código de JavaScript con errores intencionales. Identifi
ca todos los errores y corrígelo. El código debe utilizar find() para localizar el 
primer usuario mayor de edad y slice() para obtener los tres primeros usuarios del arreglo. 
Explica por qué ocurre cada error y proporciona el código corregido. */


//correccion propuesta x la ia

const usuarios2 = [
    { nombre: "Jeremy", edad: 17 },
    { nombre: "Carlos", edad: 25 },
    { nombre: "Ana", edad: 19 },
    { nombre: "Luis", edad: 16 },
    { nombre: "María", edad: 30 }
];

// Buscar el primer usuario mayor de edad
const primerMayor2 = usuarios2.find(usuario => usuario.edad >= 18);

// Obtener los tres primeros usuarios
const primerosTres2 = usuarios2.slice(0, 3);

console.log("Primer usuario mayor de edad:", primerMayor2);
console.log("Primeros tres usuarios:", primerosTres2);

/* 
p3 */

/* solucion 1 */

const texto1 = "  Hola, MUNDO!!  ";

const resultado1 = texto1
    .trim()
    .toLowerCase()
    .replace(/[^a-záéíóúüñ\s]/gi, "")
    .replace(/\s+/g, " ");

console.log(resultado1);

/* solucion 2 */

const texto2 = "  Hola, MUNDO!!  ";

const resultado2 = texto2
    .trim()
    .toLowerCase()
    .replace(",", "")
    .replace("!", "")
    .replace("!", "");

console.log(resultado2);

/* p4 */

// Ejercicio 4: Casos de prueba para parseInt() y parseFloat()

console.log("parseInt(\"42\") =", parseInt("42"));
console.log("parseInt(\"42px\") =", parseInt("42px"));
console.log("parseInt(\"   42   \") =", parseInt("   42   "));
console.log("parseInt(\"3.99\") =", parseInt("3.99"));
console.log("parseInt(\"abc123\") =", parseInt("abc123"));
console.log("parseInt(\"0x1F\") =", parseInt("0x1F"));
console.log("parseInt(\"1F\", 16) =", parseInt("1F", 16));

console.log("parseFloat(\"3.14abc\") =", parseFloat("3.14abc"));
console.log("parseFloat(\"   2.5   \") =", parseFloat("   2.5   "));
console.log("parseFloat(\".75\") =", parseFloat(".75"));
console.log("parseFloat(\"3.14.15\") =", parseFloat("3.14.15"));
console.log("parseFloat(\"texto\") =", parseFloat("texto"));

/* p5 */

/* codigo sin split ni repeat */

function generarFacturaSimple(listaProductos) {
    let factura = "===== FACTURA =====\n";
    factura += "--------------------------------\n";
    factura += "Producto 1: " + listaProductos + "\n";
    factura += "--------------------------------\n";
    factura += "Gracias por su compra\n";
    return factura;
}

console.log(generarFacturaSimple("Pan, Leche, Huevos, Café"));

/* codigo con la carambada */

function generarFactura(listaProductos) {
    const productos = listaProductos.split(",").map(p => p.trim());
    const linea = "-".repeat(40);

    let factura = "===== FACTURA =====\n";
    factura += linea + "\n";
    productos.forEach((producto, index) => {
        factura += `Producto ${index + 1}: ${producto}\n`;
    });
    factura += linea + "\n";
    factura += "Gracias por su compra\n";

    return factura;
}

console.log(generarFactura("Pan, Leche, Huevos, Café"));

/* p6 */

function contarPalabras(frase) {
    const limpia = frase.trim();
    const palabras = limpia.split(/\s+/);
    return palabras.length;
}

console.log(contarPalabras("   el sol brilla hoy   ")); // 4