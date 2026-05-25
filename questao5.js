function formatarMoeda(valor) {
  const valorFormatado = valor.toFixed(2).replace(".", ",")

  return `R$${valorFormatado}`
}

console.log(formatarMoeda(0.1 + 0.2))
