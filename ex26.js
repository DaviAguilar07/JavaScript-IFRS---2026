//Contexto this
function Pessoa() {
    this.idade = 0;
    setInterval(() => {
        this.idade++; // "this" refere-se ao contexto da função envolvente (Pessoa)
        console.log(this.idade);
    }, 1000);
}

const p = new Pessoa();
