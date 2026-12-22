//AppendChild (adiciona ao final):
const madeira = document.createElement('div');

document.body.appendChild(madeira); //Vai adicionar o elemento ao final do DOM

//insertbefore (adiciona antes de um elemento de referência):
const carne = document.createElement('p');

document.body.insertBefore(carne, madeira); //Vai adicionar antes do elemento madeira
