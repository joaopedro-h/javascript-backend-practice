// Exercício 51 - Callback com flatMap() e transformação de pedidos

// Utilize flatMap() para percorrer o array de pedidos.
// Utilize map() para percorrer os produtos de cada pedido.
// Retorne um objeto com o nome do cliente e o produto.
// Armazene o resultado em uma variável chamada produtosVendidos.
// Exiba o resultado no console.

let pedidos = [
    {
        cliente: "Ana",
        produtos: ["Mouse", "Teclado"]
    },
    {
        cliente: "Carlos",
        produtos: ["Monitor", "Webcam", "Headset"]
    },
    {
        cliente: "Mariana",
        produtos: ["Cadeira"]
    }
];

let produtosVendidos = pedidos.flatMap((pedido) => {

    return pedido.produtos.map((produto) => {

        return {
            cliente: pedido.cliente,
            produto: produto
        };

    });
    
});

console.log(produtosVendidos);