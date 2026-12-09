// Exercício 64 - Callback com flatMap(), filter(), map(), sort() e reduce()

// Utilize flatMap() para percorrer os clientes e reunir todos os pedidos.
// Utilize filter() para selecionar pedidos com status "pago".
// Utilize map() para criar novos objetos com cliente, produto, quantidade e subtotal.
// Utilize sort() para organizar os produtos pelo subtotal, do maior para o menor.
// Armazene o resultado em produtosVendidos.
// Utilize reduce() para somar todos os subtotais.
// Armazene o resultado em faturamentoTotal.
// Exiba os resultados no console.

let clientes = [
    {
        nome: "Ana",
        pedidos: [
            { produto: "Mouse", status: "pago", quantidade: 2, preco: 50 },
            { produto: "Teclado", status: "pendente", quantidade: 1, preco: 120 }
        ]
    },
    {
        nome: "Carlos",
        pedidos: [
            { produto: "Monitor", status: "pago", quantidade: 1, preco: 800 },
            { produto: "Headset", status: "pago", quantidade: 2, preco: 150 }
        ]
    },
    {
        nome: "Mariana",
        pedidos: [
            { produto: "Webcam", status: "pendente", quantidade: 2, preco: 200 },
            { produto: "Mousepad", status: "pago", quantidade: 3, preco: 80 }
        ]
    }
];

let produtosVendidos = clientes.flatMap((cliente) => {

    return cliente.pedidos.filter((pedido) => {

        return pedido.status === "pago"

    }).map((pedido) => {

        return {
            cliente: cliente.nome,
            produto: pedido.produto,
            quantidade: pedido.quantidade,
            subtotal: pedido.quantidade * pedido.preco
        }

    });

}).sort((pedido1, pedido2) => {

    return pedido2.subtotal - pedido1.subtotal;

})

let faturamentoTotal = produtosVendidos.reduce((acumulador, pedido) => {

    return acumulador + pedido.subtotal;

}, 0);

console.log(produtosVendidos);
console.log(faturamentoTotal);