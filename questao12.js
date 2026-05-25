function calcularFatorial(numero) {
  if (numero < 0) return "Não existe fatorial de número negativo."
  if (numero === 0 || numero === 1) return 1

  let fatorial = 1
  for (let i = numero; i > 1; i--) {
    fatorial *= i
  }

  return fatorial
}

console.log(calcularFatorial(4))
