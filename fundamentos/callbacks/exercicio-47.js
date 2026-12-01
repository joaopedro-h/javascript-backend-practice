// Exercício 47 - Callback com map() e transformação de objetos

// Utilize o map() para percorrer o array de produtos.
// Calcule um desconto de 10% sobre o preço de cada produto.
// Retorne um novo objeto com o nome, preço original e preço com desconto.
// Armazene o resultado em uma variável chamada produtosComDesconto.
// Exiba o resultado no console.

let produtos = [
    { nome: "Mouse", preco: 50 },
    { nome: "Teclado", preco: 120 },
    { nome: "Monitor", preco: 800 },
    { nome: "Headset", preco: 150 },
    { nome: "Webcam", preco: 200 }
];

let produtosComDesconto = produtos.map((produto) => {

    let desconto = produto.preco * 0.10;

    return {nome: produto.nome, precoOriginal: produto.preco, precoComDesconto: produto.preco - desconto}

});

console.log(produtosComDesconto);