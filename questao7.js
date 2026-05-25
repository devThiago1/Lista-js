function calcularBhaskara(a, b, c) {
  const delta = b ** 2 - 4 * a * c
  if (delta < 0) {
    return "Delta é negativo"
  }

  const raizDelta = delta ** 0.5

  const x1 = (-b + raizDelta) / (2 * a)
  const x2 = (-b - raizDelta) / (2 * a)

  return [x1, x2]
}
