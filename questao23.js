function processarNotas(listaAlunos) {
  let index = 0
  let alunoAtual = listaAlunos[index]

  while (alunoAtual.codigo >= 0) {
    const notas = [alunoAtual.nota1, alunoAtual.nota2, alunoAtual.nota3]
    notas.sort((a, b) => b - a)

    const somaDosPesos = 4 + 3 + 3
    const mediaFinal =
      (notas[0] * 4 + notas[1] * 3 + notas[2] * 3) / somaDosPesos

    const status = mediaFinal >= 5 ? "APROVADO" : "REPROVADO"

    console.log(
      `Código: ${alunoAtual.codigo} | Notas: ${alunoAtual.nota1}, ${alunoAtual.nota2}, ${alunoAtual.nota3} | Média: ${mediaFinal.toFixed(1)} -> ${status}`,
    )

    index++
    alunoAtual = listaAlunos[index]

    if (!alunoAtual) break
  }
}
