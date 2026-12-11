// Exercício 67 - Callback com filter(), every(), map(), sort() e reduce()

// Utilize filter() para selecionar projetos em que todas as tarefas estejam concluídas.
// Utilize every() para verificar se todas as tarefas possuem status "concluida".
// Utilize map() para criar novos objetos com projeto, quantidadeTarefas e totalHoras.
// Utilize sort() para organizar os projetos pelo totalHoras, do maior para o menor.
// Armazene o resultado em projetosConcluidos.
// Utilize reduce() para calcular a quantidade de projetos, tarefas e horas.
// Armazene o resultado em resumoProjetos.
// Exiba os resultados no console.

let projetos = [
    {
        nome: "Frontend",
        tarefas: [
            { titulo: "Login", status: "concluida", horas: 5 },
            { titulo: "Dashboard", status: "concluida", horas: 8 },
            { titulo: "Menu", status: "concluida", horas: 3 }
        ]
    },
    {
        nome: "Backend",
        tarefas: [
            { titulo: "Autenticação", status: "concluida", horas: 6 },
            { titulo: "API", status: "pendente", horas: 10 },
            { titulo: "Validação", status: "concluida", horas: 4 }
        ]
    },
    {
        nome: "Banco de Dados",
        tarefas: [
            { titulo: "Modelagem", status: "concluida", horas: 4 },
            { titulo: "Índices", status: "concluida", horas: 3 },
            { titulo: "Relacionamentos", status: "concluida", horas: 5 }
        ]
    },
    {
        nome: "Mobile",
        tarefas: [
            { titulo: "Tela inicial", status: "concluida", horas: 4 },
            { titulo: "Navegação", status: "concluida", horas: 2 }
        ]
    },
    {
        nome: "UX",
        tarefas: [
            { titulo: "Design", status: "concluida", horas: 7 },
            { titulo: "Protótipo", status: "em andamento", horas: 5 }
        ]
    }
];


let projetosConcluidos = projetos.filter((projeto) => {

    return projeto.tarefas.every((tarefa) => {

        return tarefa.status === "concluida";

    })

}).map((projeto) => {

    let totalHoras = projeto.tarefas.reduce((acumulador, tarefa) => {

        acumulador += tarefa.horas;

        return acumulador;

    }, 0)

    return {
        projeto: projeto.nome,
        quantidadeTarefas: projeto.tarefas.length,
        totalHoras: totalHoras
    }

}).sort((projeto1, projeto2) => {

    return projeto2.totalHoras - projeto1.totalHoras;

});


let resumoProjetos = projetosConcluidos.reduce((acumulador, projeto) => {

    acumulador.quantidadeProjetos += 1;
    acumulador.quantidadeTarefas += projeto.quantidadeTarefas;
    acumulador.totalHoras += projeto.totalHoras;

    return acumulador;

}, {quantidadeProjetos: 0, quantidadeTarefas:0, totalHoras: 0})

console.log(projetosConcluidos);
console.log(resumoProjetos);