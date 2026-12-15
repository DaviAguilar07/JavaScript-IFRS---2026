//Hoisting

//TESTE 01
function teste(){
    var x = 7;
    console.log(x);
} //Executa normalmente

//TESTE 02
function teste2(){
    console.log(y);
    var y = 8;
}//Undefined: O Hoisting ocorre com as declarações, mas as atribuições não são incluídas

//TESTE 03
function teste3(){
    z = 15
    console.log(z)
    var z
}//Ocorre o Hoisting. A declaração é içada ao início da função, após é feita a leitura da atribuição
