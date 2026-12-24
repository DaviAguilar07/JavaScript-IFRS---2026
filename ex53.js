const analise = document.getElementById('meuBotao');

function handleClick(){
    alert('Você clicou no botão!')
}

// Adiciona o evento de clique
analise.addEventListener('click', handleClick);
// Remove o evento de clique
analise.removeEventListener('click', handleClick);

// Dessa maneira o alert não será executado, pois está sendo removido após a sua inserção.
