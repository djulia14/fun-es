function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

let imc = calcularIMC(70, 1.75);

console.log("IMC: " + imc);