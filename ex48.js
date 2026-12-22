const pai = document.getElementById('pai');

const elemento_novo = document.createElement('div');
elemento_novo.textContent = 'Sou o elemento novo.';

const elemento_antigo = document.getElementById('elemento_antigo');

pai.replaceChild(elemento_novo, elemento_antigo);
