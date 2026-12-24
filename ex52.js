function handleClick(event) {
  console.log('Tipo de evento:', event.type);
  console.log('Elemento alvo:', event.target);
  console.log('Elemento que registrou o manipulador:', event.currentTarget);
  event.preventDefault(); // Impede qualquer ação padrão do botão, se houver
}

const botao = document.getElementById('meuBotao');
botao.addEventListener('click', handleClick);