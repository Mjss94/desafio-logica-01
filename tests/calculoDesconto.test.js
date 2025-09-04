const {descontoDeProdutos} = require('../src/calculoDesconto');

const produto1 = { preco: 500, descontoDeProdutos: 15};
const produto2 = { preco: 800, descontoDeProdutos: 20};
const resultadoEsperado = 'O preço do produto 1 com desconto é : 425 e o preço do produto 2 com desconto é : 640';

console.log(descontoDeProdutos (produto1, produto2));



