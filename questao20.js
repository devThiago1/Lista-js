function calcularCedulas(valorSaque) {
  let valorRestante = valorSaque
  let resultado = ""
  function extrairNotas(valorNota) {
    if (valorRestante >= valorNota) {
      let quantidadeNotas = Math.floor(valorRestante / valorNota)

      valorRestante = valorRestante % valorNota

      resultado += `${quantidadeNotas} nota(s) de R$ ${valorNota}. `
    }
  }

  extrairNotas(100)
  extrairNotas(50)
  extrairNotas(10)
  extrairNotas(5)
  extrairNotas(1)

  return resultado.trim()
}
