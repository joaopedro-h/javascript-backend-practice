// Exercício 67 - Callback com flatMap(), filter(), map(), sort(), find() e reduce()

// Utilize flatMap() para percorrer as equipes e reunir todas as tarefas.
// Utilize filter() para selecionar tarefas com status "pendente".
// Utilize map() para criar novos objetos com equipe, tarefa, prioridade e horas.
// Utilize sort() para organizar as tarefas pela prioridade, da maior para a menor.
// Armazene o resultado em tarefasPendentes.
// Utilize find() para localizar a primeira tarefa com prioridade 3.
// Armazene o resultado em tarefaPrioritaria.
// Utilize reduce() para calcular a quantidade de tarefas e o total de horas.
// Armazene o resultado em resumoTarefas.
// Exiba os resultados no console.

let equipes = [
    {
        nome: "Frontend",
        tarefas: [
            { titulo: "Login", status: "pendente", prioridade: 3, horas: 5 },
            { titulo: "Dashboard", status: "concluida", prioridade: 2, horas: 4 },
            { titulo: "Menu", status: "pendente", prioridade: 1, horas: 3 }
        ]
    },
    {
        nome: "Backend",
        tarefas: [
            { titulo: "Autenticação", status: "em andamento", prioridade: 3, horas: 6 },
            { titulo: "API", status: "pendente", prioridade: 2, horas: 8 },
            { titulo: "Validação", status: "pendente", prioridade: 3, horas: 4 }
        ]
    },
    {
        nome: "Banco de Dados",
        tarefas: [
            { titulo: "Modelagem", status: "concluida", prioridade: 1, horas: 2 },
            { titulo: "Índices", status: "pendente", prioridade: 2, horas: 3 },
            { titulo: "Relacionamentos", status: "pendente", prioridade: 1, horas: 2 }
        ]
    }
];

let tarefasPendentes = equipes.flatMap((equipe) => {

    return equipe.tarefas.filter((tarefa) => {

        return tarefa.status === "pendente";

    }).map((tarefa) => {

        return {
            equipe: equipe.nome,
            tarefa: tarefa.titulo,
            prioridade: tarefa.prioridade,
            horas: tarefa.horas
        }

    });

}).sort((tarefa1, tarefa2) => {

    return tarefa2.prioridade - tarefa1.prioridade;

});


let tarefaPrioritaria = tarefasPendentes.find((tarefa) => {

    return tarefa.prioridade === 3;

});


let resumoTarefas = tarefasPendentes.reduce((acumulador, tarefa) => {

    acumulador.quantidadeTarefas += 1;
    acumulador.totalHoras += tarefa.horas

    return acumulador;

}, {quantidadeTarefas: 0, totalHoras: 0})

console.log(tarefasPendentes);
console.log(tarefaPrioritaria);
console.log(resumoTarefas);