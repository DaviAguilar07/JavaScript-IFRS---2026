//Allow functions e closures
function criarContador() {
  let cont = 0;
  return () => {
    cont++;
    return cont;
  };
}

const contador = criarContador();
console.log(contador()); // Retorna 1
console.log(contador()); // Retorna 2
