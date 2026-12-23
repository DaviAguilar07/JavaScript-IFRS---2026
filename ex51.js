// Primeira maneira:

const verificar = document.getElementById('evento00');

verificar.addEventListener('click', function(){
    alert('Você clicou no botão 1!');
})

// Segunda maneira:

const verificar2 = document.getElementById('evento01');

function handleClick(){
    alert('Você clicou no botão 2!');
}

verificar2.addEventListener('click', handleClick);
