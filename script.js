function selecionarGenero(opcao) {
  let genero;

  switch (opcao) {
    case 1:
      genero = "Rock";
      break;
    case 2:
      genero = "Pop";
      break;
    case 3:
      genero = "Hip Hop";
      break;
    case 4:
      genero = "Eletrônica";
      break;
    case 5:
      genero = "Jazz";
      break;
    case 6:
      genero = "Clássica";
      break;
    default:
      genero = null;
  }

  if (genero) {
    document.getElementById("resultado").innerText =
      "Seu gênero musical preferido é: " + genero;
  } else {
    document.getElementById("resultado").innerText =
      "Opção inválida! Escolha um número de 1 a 6.";
  }
}