function calcularPlanoDeSaude(idade) {
  const valorBase = 100

  if (idade < 10) {
    return valorBase + 80
  } else if (idade >= 10 && idade <= 30) {
    return valorBase + 50
  } else if (idade > 30 && idade <= 60) {
    return valorBase + 95
  } else {
    return valorBase + 130
  }
}
