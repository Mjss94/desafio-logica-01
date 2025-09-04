function descontoDeProdutos(produto1, produto2) {
    const precoComDesconto1 = produto1.preco * (1 - produto1.descontoDeProdutos / 100);
    const precoComDesconto2 = produto2.preco * (1 - produto2.descontoDeProdutos / 100);
    return 'O preço do produto 1 com desconto é: ' + precoComDesconto1 + ' e o preço do produto 2 com desconto é: ' + precoComDesconto2;
}

module.exports = {descontoDeProdutos};
