 function testar() {
    let mensagem = "só existo aqui";
    console.log(mensagem)
 }
 testar();

 //const quadrado = (n) => n * n;
 function quadrado (n) {
    return n * n;
 }
 //const somaQuadrados = (a, b) => quadrado(a) + quadrado (b);
 function somaQuadrados (a, b) {
    //Chama a função quadrado() para cada número e soma os resultados
    return quadrado(a) + quadrado(b);
 }

 console.log(somaQuadrados(3, 4));