function venderFruta(fruta) {
  switch (fruta.toLowerCase()) {
    case "maçã":
    case "maca":
      return "Não vendemos esta fruta aqui"
    case "kiwi":
      return "Estamos com escassez de kiwis"
    case "melancia":
      return "Aqui está, são 3 reais o quilo"
    default:
      return "Erro: Fruta inválida ou não reconhecida no sistema."
  }
}

console.log(venderFruta("melancia"))
