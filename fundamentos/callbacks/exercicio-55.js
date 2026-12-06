// Exercício 56 - Callback com flatMap(), filter(), map() e reduce()

// Utilize flatMap() para percorrer os pedidos.
// Utilize filter() para selecionar produtos com quantidade >= 2.
// Utilize map() para criar novos objetos com cliente, produto, quantidade e subtotal.
// Armazene o resultado em produtosSelecionados.
// Utilize reduce() para somar todos os subtotais.
// Armazene o resultado em faturamentoTotal.
// Exiba os resultados no console.

let pedidos = [
    {
        cliente: "Ana",
        produtos: [
            { nome: "Mouse", preco: 50, quantidade: 2 },
            { nome: "Teclado", preco: 120, quantidade: 1 }
        ]
    },
    {
        cliente: "Carlos",
        produtos: [
            { nome: "Monitor", preco: 800, quantidade: 1 },
            { nome: "Headset", preco: 150, quantidade: 3 }
        ]
    },
    {
        cliente: "Mariana",
        produtos: [
            { nome: "Webcam", preco: 200, quantidade: 2 },
            { nome: "Mousepad", preco: 80, quantidade: 1 }
        ]
    }
];

let produtosSelecionados = pedidos.flatMap((pedido) => {

    return pedido.produtos.filter((produto) => {

        return produto.quantidade >= 2;

    }).map((produto) => {

        return {
            cliente: pedido.cliente,
            produto: produto.nome,
            quantidade: produto.quantidade,
            subtotal: produto.quantidade * produto.preco
        }

    });

});

let faturamentoTotal = produtosSelecionados.reduce((acumulador, produto) => {

    return acumulador + produto.subtotal;

}, 0);

console.log(produtosSelecionados);
console.log(faturamentoTotal);