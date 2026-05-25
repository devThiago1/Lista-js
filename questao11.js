function verificarAnoBissexto(ano) {
  const ehBissexto = ano % 400 === 0 || (ano % 4 === 0 && ano % 100 !== 0)

  if (ehBissexto) {
    console.log(`O ano ${ano} é bissexto!`)
  } else {
    console.log(`O ano ${ano} não é bissexto.`)
  }

  return ehBissexto
}
