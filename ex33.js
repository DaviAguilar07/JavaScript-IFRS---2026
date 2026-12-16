function externa(){
    const x = 10;

    function interna(){
        console.log(x); // Acessa a variável definida no escopo externo
    }
    return interna(); // Retorna a variável interna (que "lembra" da função externa)
}
const minhafunçao = externa;
minhafunçao() //10
