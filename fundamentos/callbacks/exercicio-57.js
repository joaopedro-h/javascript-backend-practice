// Exercício 57 - Callback com flatMap(), filter(), map() e reduce()

// Utilize flatMap() para percorrer os projetos e acessar suas tarefas.
// Utilize filter() para selecionar tarefas com status "concluida".
// Utilize map() para criar novos objetos com projeto, tarefa e horas.
// Armazene o resultado em tarefasConcluidas.
// Utilize reduce() para contabilizar as tarefas e somar as horas utilizadas.
// Armazene o resultado em resumoTarefas.
// Exiba os resultados no console.

let projetos = [
    {
        nome: "Frontend",
        tarefas: [
            { titulo: "Criar tela de login", status: "concluida", horas: 4 },
            { titulo: "Desenvolver dashboard", status: "pendente", horas: 6 },
            { titulo: "Criar tela de cadastro", status: "concluida", horas: 3 }
        ]
    },
    {
        nome: "Backend",
        tarefas: [
            { titulo: "Implementar autenticação", status: "concluida", horas: 5 },
            { titulo: "Criar CRUD de tarefas", status: "em andamento", horas: 8 }
        ]
    },
    {
        nome: "Banco de Dados",
        tarefas: [
            { titulo: "Realizar modelagem", status: "concluida", horas: 2 },
            { titulo: "Criar índices", status: "pendente", horas: 3 }
        ]
    }
];

let tarefasConcluidas = projetos.flatMap((projeto) => {

    return projeto.tarefas.filter((tarefa) => {

        return tarefa.status === "concluida";

    }).map((tarefa) => {

        return {
            projeto: projeto.nome,
            tarefa: tarefa.titulo,
            horas: tarefa.horas
        }

    });

});

let resumoTarefas = tarefasConcluidas.reduce((acumulador, tarefa) => {

    acumulador.quantidadeTarefas += 1;
    acumulador.totalHoras += tarefa.horas;

    return acumulador;

}, {quantidadeTarefas: 0, totalHoras: 0});

console.log(tarefasConcluidas);
console.log(resumoTarefas);