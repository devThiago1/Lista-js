function classificarAluno(nota) {
  if (nota < 38) {
    return nota
  }
  const restoDaDivisao = nota % 5
  const diferencaParaProximoMultiplo = 5 - restoDaDivisao

  if (diferencaParaProximoMultiplo < 3) {
    return nota + diferencaParaProximoMultiplo
  }

  return nota
}
