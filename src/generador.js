const SUSTANTIVOS = [
  "Camino",
  "Silencio",
  "Río",
  "Espejo",
  "Invierno",
  "Umbral",
  "Viento",
  "Memoria",
  "Niebla",
  "Bosque",
  "Reloj",
  "Destino",
];

const COMPLEMENTOS = [
  "de piedra",
  "bajo el agua",
  "sin regreso",
  "del sur",
  "en la bruma",
  "de ceniza",
  "al alba",
  "entre sombras",
  "del tiempo",
  "de cristal",
];

const NOMBRES = [
  "Camila",
  "Mateo",
  "Valentina",
  "Andrés",
  "Sofía",
  "Daniel",
  "Lucía",
  "Tomás",
  "Isabela",
  "Sebastián",
];

const APELLIDOS = [
  "Restrepo",
  "Gómez",
  "Ospina",
  "Vargas",
  "Cardona",
  "Mendoza",
  "Salazar",
  "Castaño",
  "Ríos",
  "Quintero",
];

function enteroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function elegirDe(lista) {
  return lista[enteroAleatorio(0, lista.length - 1)];
}

function generarIsbnUnico(usados) {
  let isbn = "";
  do {
    // Genera un código de hasta 13 dígitos y rellena a 13 caracteres con ceros a la izquierda
    const cuerpo = Math.floor(Math.random() * 10000000000000);
    isbn = String(cuerpo).padStart(13, "0");
  } while (usados.has(isbn));

  usados.add(isbn);
  return isbn;
}

function generarCatalogo(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error("El parámetro n debe ser un número entero mayor o igual a 0.");
  }

  const isbnsUsados = new Set();
  const catalogo = [];

  for (let i = 0; i < n; i++) {
    const isbn = generarIsbnUnico(isbnsUsados);
    const titulo = `${elegirDe(SUSTANTIVOS)} ${elegirDe(COMPLEMENTOS)}`;
    const autor = `${elegirDe(NOMBRES)} ${elegirDe(APELLIDOS)}`;
    const anio = enteroAleatorio(1900, 2026);
    const prestamos = enteroAleatorio(0, 500);

    catalogo.push({
      isbn,
      titulo,
      autor,
      anio,
      prestamos,
    });
  }

  return catalogo;
}

module.exports = { generarCatalogo };