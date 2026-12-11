# 📓 Bitácora — Libro Abierto Catálogo

## MiniReto 1 — Modelo de datos y generador de catálogo

### ¿Por qué el ISBN se guarda como texto (`string`) y no como número (`number`)?
- **Conservación de dígitos y ceros:** Un código ISBN funciona como identificador de texto, no como una magnitud sobre la que se hagan sumas o promedios; convertirlo a número puede omitir ceros iniciales o tratarlo como cifra aritmética.
- **Precisión:** Aunque un ISBN-13 cabe en enteros seguros de JavaScript, mantenerlo como `string` evita conversiones accidentales de formato y facilita comparaciones de texto exactas o con `localeCompare`.

### Comprobación de unicidad con `n = 10.000`
- En `generarCatalogo(n)` se mantiene un `Set` con los ISBN ya asignados: si el código aleatorio ya está en el `Set`, el ciclo `do...while` genera otro hasta obtener uno nuevo.
- En `src/explorar.js`, tras generar `10.000` libros, se insertan todos los `libro.isbn` en un `Set` y se verifica `libros.length === setIsbn.size` (`10000 === 10000`) y `libro.isbn.length === 13` en todos los registros.

### Consultas de la red y cardinalidad esperada
- **Consulta por ISBN:** Identifica un ejemplar/edición específica en el catálogo (en condiciones normales devuelve **un libro**; si hay copias repetidas de un mismo ISBN en distintas sedes, puede haber **varias copias** con ese mismo ISBN).
- **Consulta por título:** Suele buscar un título concreto; puede devolver **un libro** (o `null` si no existe), aunque si existen varias ediciones o reimpresiones con el mismo título puede devolver **uno o varios libros** según la regla de la consulta.
- **Consulta por autor:** Agrupa la obra de un escritor en la red, por lo que normalmente debe devolver **varios libros** (o un arreglo vacío si el autor no figura).