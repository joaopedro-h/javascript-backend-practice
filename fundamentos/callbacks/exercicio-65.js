// Exercício 65 - Callback com filter(), some(), map(), sort() e reduce()

// Utilize filter() para selecionar clientes com pedidos pendentes.
// Utilize some() para verificar se existe algum pedido pendente.
// Utilize map() para criar novos objetos com cliente e pedidosPendentes.
// Utilize sort() para organizar os clientes pela quantidade de pedidos pendentes, do maior para o menor.
// Armazene o resultado em clientesPendentes.
// Utilize reduce() para calcular a quantidade de clientes e pedidos pendentes.
// Armazene o resultado em resumoPendencias.
// Exiba os resultados no console.

let clientes = [
    {
        nome: "Ana",
        pedidos: [
            { produto: "Mouse", status: "pago" },
            { produto: "Teclado", status: "pendente" },
            { produto: "Monitor", status: "pendente" }
        ]
    },
    {
        nome: "Carlos",
        pedidos: [
            { produto: "Monitor", status: "pago" },
            { produto: "Headset", status: "pago" }
        ]
    },
    {
        nome: "Mariana",
        pedidos: [
            { produto: "Webcam", status: "pendente" },
            { produto: "Mousepad", status: "pendente" },
            { produto: "Cadeira", status: "pago" }
        ]
    },
    {
        nome: "Pedro",
        pedidos: [
            { produto: "Cadeira", status: "pago" },
            { produto: "Mesa", status: "pendente" }
        ]
    },
    {
        nome: "Beatriz",
        pedidos: [
            { produto: "Tablet", status: "pendente" },
            { produto: "Capa", status: "pago" },
            { produto: "Carregador", status: "pendente" }
        ]
    }
];

let clientesPendentes = clientes.filter((cliente) => {

    return cliente.pedidos.some((pedido) => {

        return pedido.status === "pendente";

    });

}).map((cliente) => {

    let pedidosPendentes = cliente.pedidos.filter((pedido) => {

        return pedido.status === "pendente"

    });

    return {
        cliente: cliente.nome,
        pedidosPendentes: pedidosPendentes.length
    }

}).sort((pedido1, pedido2) => {

    return pedido2.pedidosPendentes - pedido1.pedidosPendentes;

});


let resumoPendencias = clientesPendentes.reduce((acumulador, cliente) => {
    
    acumulador.quantidadeClientes += 1;
    acumulador.totalPedidosPendentes += cliente.pedidosPendentes;
    
    return acumulador;
    
}, {quantidadeClientes: 0, totalPedidosPendentes: 0});

console.log(clientesPendentes);
console.log(resumoPendencias);