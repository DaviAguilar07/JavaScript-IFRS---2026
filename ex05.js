function exemplo(){

    if (true){

        var x = 5; // Tem escopo de bloco
    }
    console.log(x) // Exibe 5, pois a variável é acessível em toda a função

}
exemplo(); // Executa a função exemplo()


function exemplo2(){

    if (true){

        let x = 5; // Tem escopo de bloco

    }
    console.log(x) // Erro: variável não está disponível fora do bloco

}
exemplo2(); // Executa a função exemplo2()
