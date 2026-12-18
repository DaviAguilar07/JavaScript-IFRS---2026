//SetAttribute:
const elemento = document.getElementById('elemento');

elemento.setAttribute('src', 'Imagem.jpg'); //O atributo src recebe o valor imagem.jpg

//GetAttribute:
const elemento2 = document.getElementById('elemento');

elemento.getAttribute('src'); //O get "pega" o valor (imagem.jpg) do atributo src

//RemoveAttribute:
const elemento3 = document.getElementById('elemento');

elemento3.removeAttribute('src'); //Remove o atributo src do id elemento
