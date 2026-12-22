const elemento = document.createElement('div');
//Adicionando id, classe e texto ao elemento:
elemento.id = 'meuid'
elemento.className = 'minha_classe'
elemento.textContent = 'O meu primeiro texto'

//Modificando o seu estilo:
elemento.style.color = 'yellow'
elemento.style.backgroundColor = 'green'
elemento.style.fontSize = '16px'

//Adicionando atributo:
elemento.setAttribute('data-ordem_cronologica', 'ordem_dos_acontecimentos')
