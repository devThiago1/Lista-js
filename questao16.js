function calculadora(valor1, operacao, valor2) {
  switch (operacao) {
    case "+":
      return valor1 + valor2
    case "-":
      return valor1 - valor2
    case "*":
      return valor1 * valor2
    case "/":
      if (valor2 === 0) return "Erro: Divisão por zero"
      return valor1 / valor2
    default:
      return "Operação inválida"
  }
}
