function calcularDesconto (valor, porcentagem){
    const resultado = (valor * porcentagem / 100);
    return resultado;
}

console.log(calcularDesconto(550, 10));