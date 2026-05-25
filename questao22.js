function calcularAnuidade(mes, valorBase) {
  if (mes < 1 || mes > 12) return "Mês inválido."

  const atraso = mes - 1
  const taxaDeJuros = 0.05

  const valorFinal = valorBase * (1 + taxaDeJuros) ** atraso

  return `Valor a ser pago: R$ ${valorFinal.toFixed(2)}`
}
