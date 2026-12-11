const { generarCatalogo } = require("./generador");

const TOTAL_LIBROS = 10000;
const libros = generarCatalogo(TOTAL_LIBROS);

// Verificación de unicidad de ISBN y longitud de 13 caracteres
const setIsbn = new Set();
let longitudesValidas = true;

for (const libro of libros) {
  if (typeof libro.isbn !== "string" || libro.isbn.length !== 13) {
    longitudesValidas = false;
  }
  setIsbn.add(libro.isbn);
}

let anioMasAntiguo = Infinity;
let anioMasReciente = -Infinity;
let totalPrestamos = 0;

for (const libro of libros) {
  if (libro.anio < anioMasAntiguo) {
    anioMasAntiguo = libro.anio;
  }
  if (libro.anio > anioMasReciente) {
    anioMasReciente = libro.anio;
  }
  totalPrestamos += libro.prestamos;
}

console.log("=== Verificación del generador ===");
console.log(`Libros generados: ${libros.length}`);
console.log(`ISBN únicos: ${setIsbn.size}`);
console.log(`Todos de 13 caracteres: ${longitudesValidas ? "Sí" : "No"}`);

console.log("\n=== Primeros 5 libros ===");
console.log(libros.slice(0, 5));

console.log("\n=== Resumen del catálogo ===");
console.log(`Año más antiguo: ${anioMasAntiguo}`);
console.log(`Año más reciente: ${anioMasReciente}`);
console.log(`Total de préstamos: ${totalPrestamos.toLocaleString("es-CO")}`);