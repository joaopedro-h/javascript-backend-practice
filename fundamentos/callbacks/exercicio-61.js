// Exercício 62 - Callback com flatMap() e reduce()

// Utilize flatMap() para percorrer os projetos e reunir todas as tarefas.
// Utilize reduce() para contabilizar as tarefas de acordo com seus status.
// Utilize um objeto como acumulador com as propriedades pendentes, emAndamento e concluidas.
// Armazene o resultado em resumoTarefas.
// Exiba o resultado no console.

let projetos = [
    {
        nome: "Frontend",
        tarefas: [
            { titulo: "Criar tela de login", status: "concluida" },
            { titulo: "Desenvolver dashboard", status: "pendente" },
            { titulo: "Criar menu", status: "em andamento" }
        ]
    },
    {
        nome: "Backend",
        tarefas: [
            { titulo: "Implementar autenticação", status: "concluida" },
            { titulo: "Criar API de tarefas", status: "pendente" },
            { titulo: "Implementar validação", status: "pendente" }
        ]
    },
    {
        nome: "Banco de Dados",
        tarefas: [
            { titulo: "Realizar modelagem", status: "concluida" },
            { titulo: "Criar índices", status: "concluida" },
            { titulo: "Criar relacionamentos", status: "pendente" }
        ]
    }
];

let resumoTarefas = projetos.flatMap((projeto) => {

    return projeto.tarefas;

}).reduce((acumulador, tarefa) => {

    if (tarefa.status === "pendente") {

        acumulador.pendentes += 1;

    }else if (tarefa.status === "em andamento") {

        acumulador.emAndamento += 1;

    } else {

        acumulador.concluidas += 1;

    }

    return acumulador;

}, {pendentes: 0, emAndamento: 0, concluidas: 0})

console.log(resumoTarefas);