// Exercício 47 - Callback com filter() e map() para selecionar nomes de produtos

// Utilize o filter() para selecionar produtos com preço maior ou igual a 100.
// Utilize o map() para retornar somente os nomes dos produtos selecionados.
// Encadeie os dois métodos.
// Armazene o resultado em uma variável chamada nomesProdutos.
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

let nomesProdutos = produtos.filter((produto) => {

    return produto.preco >= 100;

}).map((produto) => {

    return produto.nome;

});

console.log(nomesProdutos);