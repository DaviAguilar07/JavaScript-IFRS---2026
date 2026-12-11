function verificarMaioridade(idade) {
    if (idade >= 18) {
        return "Maior de idade"; // Sai da função se idade >= 18
    }
    return "Menor de idade";
}

console.log(verificarMaioridade(20)); // Saída: "Maior de idade"
