// Exercício 63 - Callback com flatMap(), filter() e reduce()

// Utilize flatMap() para percorrer os projetos e reunir todas as tarefas.
// Utilize filter() para selecionar tarefas com status "pendente".
// Armazene o resultado em tarefasPendentes.
// Utilize reduce() para somar as horas de todas as tarefas pendentes.
// Armazene o resultado em totalHorasPendentes.
// Exiba os resultados no console.

let projetos = [
    {
        nome: "Frontend",
        tarefas: [
            { titulo: "Criar tela de login", status: "concluida", horas: 4 },
            { titulo: "Desenvolver dashboard", status: "pendente", horas: 6 },
            { titulo: "Criar menu", status: "pendente", horas: 3 }
        ]
    },
    {
        nome: "Backend",
        tarefas: [
            { titulo: "Implementar autenticação", status: "pendente", horas: 8 },
            { titulo: "Criar API de tarefas", status: "em andamento", horas: 5 }
        ]
    },
    {
        nome: "Banco de Dados",
        tarefas: [
            { titulo: "Realizar modelagem", status: "concluida", horas: 2 },
            { titulo: "Criar índices", status: "pendente", horas: 3 },
            { titulo: "Criar relacionamentos", status: "pendente", horas: 2 }
        ]
    }
];

let tarefasPendentes = projetos.flatMap((projeto) => {

    return projeto.tarefas.filter((tarefa) => {

        return tarefa.status === "pendente"

    });

});

let totalHorasPendentes = tarefasPendentes.reduce((acumulador, tarefa) => {

    return acumulador + tarefa.horas;

}, 0);

console.log(tarefasPendentes);
console.log(totalHorasPendentes);