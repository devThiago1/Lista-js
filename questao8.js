function avaliarDesempenho(pontuacoesStr) {
  const pontuacoes = pontuacoesStr.split(" ")

  let quebrasDeRecorde = 0
  let piorJogo = 1
  let maiorPontuacao = parseInt(pontuacoes[0])
  let menorPontuacao = parseInt(pontuacoes[0])

  for (let i = 1; i < pontuacoes.length; i++) {
    let pontuacaoAtual = parseInt(pontuacoes[i])

    if (pontuacaoAtual > maiorPontuacao) {
      maiorPontuacao = pontuacaoAtual
      quebrasDeRecorde++
    } else if (pontuacaoAtual < menorPontuacao) {
      menorPontuacao = pontuacaoAtual
      piorJogo = i + 1
    }
  }
  return [quebrasDeRecorde, piorJogo]
}

const stringDePontuacoes = "10 20 20 8 25 3 0 30 1"
console.log(avaliarDesempenho(stringDePontuacoes))
