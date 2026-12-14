//Chamando funções:

//Chamada direta
function somar(a, b){
    return a + b
}

console.log(somar(5, 2))

//Chamada como método

const Pessoa = {
    nome: "Luna",
    
    cumprimentar(){
        console.log("Olá, sou "+ this.nome +".")
    }
}
Pessoa.cumprimentar()

//Chamada como operador new

function Carro(marca) {
    this.marca = marca;
}

const meuCarro = new Carro("Toyota"); // Cria uma nova instância de `Carro`

// Chamada com callback
function executarComCallback(callback) {
    console.log("Antes do callback");
    callback(); // Chama a função de retorno
    console.log("Depois do callback");
}

executarComCallback(() => {
    console.log("Callback executado");
});

