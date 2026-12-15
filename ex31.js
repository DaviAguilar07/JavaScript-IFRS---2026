//Escopo de função
function exemplo1(){
    const x = 10
    console.log(x)
}

exemplo1() //Imprimirá 10
console.log(x) //Undefined


//Escopo global
var globo = 12

function canal(){
    console.log("Meu canal preferido é o número ", globo)
}

canal() //Imprimirá: Meu canal preferido é o número...
console.log("O canal que eu menos assisto é o número ", globo) // Imprimirá: O canal que eu menos assisto é o número...
