function calcularPedido(codigo, quantidade) {
  switch (codigo) {
    case 100:
      return `Valor a pagar: R$ ${(3.0 * quantidade).toFixed(2)}`
    case 200:
      return `Valor a pagar: R$ ${(4.0 * quantidade).toFixed(2)}`
    case 300:
      return `Valor a pagar: R$ ${(5.5 * quantidade).toFixed(2)}`
    case 400:
      return `Valor a pagar: R$ ${(7.5 * quantidade).toFixed(2)}`
    case 500:
      return `Valor a pagar: R$ ${(3.5 * quantidade).toFixed(2)}`
    case 600:
      return `Valor a pagar: R$ ${(2.8 * quantidade).toFixed(2)}`
    default:
      return "Produto não existente."
  }
}
