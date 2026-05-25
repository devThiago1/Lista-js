function calcularJurosSimples(capital, taxa, tempo) {
  return capital * (1 + taxa * tempo)
}
function calcularJurosCompostos(capital, taxa, tempo) {
  return capital * (1 + taxa) ** tempo
}
