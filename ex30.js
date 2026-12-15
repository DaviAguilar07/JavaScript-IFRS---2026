//Valores padrão para parâmetros
function saudar(nome = "Visitante"){
    console.log("Olá, "+nome+"!")
}

saudar(); //Olá, Visitante
saudar("Luana"); // Olá, Luana

//Parâmetros rest
function somar(...valores){
    return valores.reduce((acc, cur) => acc + cur, 0);
}

console.log(somar(4, 6, 3, 2))

//Parâmetros rest pt2
function lista(nome, ...nomes){
    console.log(nome)
    console.log(nomes)
}

console.log("João", "Pedro", "Ruan", "Luan", "Jonas") //Nome: João; Nomes: Pedro, Ruan, Luan, Jonas
