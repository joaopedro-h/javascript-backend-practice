// Exercício 46 - Callback com filter() e sort() para filtrar e ordenar produtos

// Utilize o filter() para selecionar produtos com preço maior ou igual a 100.
// Utilize o sort() para ordenar os produtos selecionados pelo preço em ordem crescente.
// Utilize arrow functions como callbacks.
// Armazene o resultado em uma variável chamada produtosFiltradosOrdenados.
// Exiba o resultado no console.

let produtos = [
    { nome: "Mouse", preco: 50 },
    { nome: "Teclado", preco: 120 },
    { nome: "Monitor", preco: 800 },
    { nome: "Headset", preco: 150 },
    { nome: "Webcam", preco: 200 },
    { nome: "Cadeira", preco: 450 },
    { nome: "Mousepad", preco: 80 }
];

let produtosFiltradosOrdenados = produtos.filter((produto) => {

    return produto.preco >= 100;

}).sort((produto1, produto2) => {

    return produto1.preco - produto2.preco

});

console.log(produtosFiltradosOrdenados);