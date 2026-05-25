function tipoTriangulo(a, b, c) {
  if (a === b && b === c) {
    return "Equilátero"
  } else if (a === b || b === c || a === c) {
    return "Isósceles"
  } else {
    return "Escaleno"
  }
}
console.log(tipoTriangulo(3, 3, 3))
console.log(tipoTriangulo(3, 4, 4))
console.log(tipoTriangulo(3, 4, 5))
