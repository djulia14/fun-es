function verificarEstoque(produto, quantidade) {
    if (quantidade > 0) {
        console.log("Em estoque: " + produto);
    } else {
        console.log("Sem estoque: " + produto);
    }
}

// Exemplos
verificarEstoque("Arroz", 10);
verificarEstoque("Feijão", 0);