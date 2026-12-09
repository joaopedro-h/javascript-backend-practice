// Exercício 65 - Callback com flatMap(), filter(), map(), sort() e reduce()

// Utilize flatMap() para percorrer as lojas e reunir todos os produtos.
// Utilize filter() para selecionar produtos com quantidade maior que zero.
// Utilize map() para criar novos objetos com loja, produto, quantidade e valorEstoque.
// Utilize sort() para organizar os produtos pelo valorEstoque, do maior para o menor.
// Armazene o resultado em produtosDisponiveis.
// Utilize reduce() para calcular a quantidade e o valor total do estoque.
// Armazene o resultado em resumoEstoque.
// Exiba os resultados no console.

let lojas = [
    {
        nome: "Loja Centro",
        produtos: [
            { nome: "Mouse", quantidade: 10, preco: 50 },
            { nome: "Teclado", quantidade: 0, preco: 120 }
        ]
    },
    {
        nome: "Loja Norte",
        produtos: [
            { nome: "Monitor", quantidade: 3, preco: 800 },
            { nome: "Headset", quantidade: 5, preco: 150 }
        ]
    },
    {
        nome: "Loja Sul",
        produtos: [
            { nome: "Webcam", quantidade: 0, preco: 200 },
            { nome: "Mousepad", quantidade: 8, preco: 80 }
        ]
    }
];

let produtosDisponiveis = lojas.flatMap((loja) => {

    return loja.produtos.filter((produto) => {

        return produto.quantidade > 0;

    }).map((produto) => {

        return {
            loja: loja.nome,
            produto: produto.nome,
            quantidade: produto.quantidade,
            valorEstoque: produto.quantidade * produto.preco
        }

    });

}).sort((produto1, produto2) => {

    return produto2.valorEstoque - produto1.valorEstoque;

});

let resumoEstoque = produtosDisponiveis.reduce((acumulador, produto) => {

    acumulador.quantidadeTotal += produto.quantidade;
    acumulador.valorTotal += produto.valorEstoque;

    return acumulador;

}, {quantidadeTotal: 0, valorTotal: 0});

console.log(produtosDisponiveis);
console.log(resumoEstoque);