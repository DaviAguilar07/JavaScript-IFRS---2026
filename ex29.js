//Passagem de parâmetros

//Por valor
function multiplicar(a){
    return a * 5;
}

let a = 4;
console.log(multiplicar(a));
console.log(a);

//Por referência
function mudar_referencia(obj){
    obj.nome = "Maria";
}

let valor = {
    nome: "João"
}

console.log(valor.nome); //Antes de acionar a mudança -> João
mudar_referencia(valor); //Acionamento da mudança
console.log(valor.nome) ;//Depois de acionar a mudança -> Maria
