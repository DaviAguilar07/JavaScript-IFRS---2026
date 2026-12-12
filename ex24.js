//Função anônima

const multiplicar = function(a, b){
    return a * b;
}
console.log(multiplicar(3, 2));


//Função nomeada

const fatorial = function fat(a){
    return a < 2 ? 1 : a * fat(a - 1);
}
console.log(fat(3));
