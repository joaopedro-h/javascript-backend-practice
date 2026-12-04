// Exercício 55 - Callback com flatMap(), filter() e map()

// Utilize flatMap() para percorrer o array de lojas.
// Utilize filter() para selecionar produtos com estoque maior que zero.
// Utilize map() para transformar os produtos em novos objetos.
// Inclua o produto, preço, estoque e nome da loja.
// Armazene o resultado em produtosDisponiveis.
// Exiba o resultado no console.

let lojas = [
    {
        nome: "Loja Centro",
        produtos: [
            { nome: "Mouse", preco: 50, estoque: 10 },
            { nome: "Teclado", preco: 120, estoque: 0 },
            { nome: "Monitor", preco: 800, estoque: 5 }
        ]
    },
    {
        nome: "Loja Norte",
        produtos: [
            { nome: "Headset", preco: 150, estoque: 3 },
            { nome: "Webcam", preco: 200, estoque: 0 }
        ]
    },
    {
        nome: "Loja Sul",
        produtos: [
            { nome: "Cadeira", preco: 450, estoque: 2 },
            { nome: "Mousepad", preco: 80, estoque: 0 }
        ]
    }
];

let produtosDisponiveis = lojas.flatMap((loja) => {

    return loja.produtos.filter((produto) => {

        return produto.estoque > 0;

    }).map((produto) => {

        return {
            produto: produto.nome,
            preco: produto.preco,
            estoque: produto.estoque,
            loja: loja.nome
        }

    });

});

console.log(produtosDisponiveis);