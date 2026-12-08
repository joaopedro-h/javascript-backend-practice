// Exercício 60 - Callback com flatMap(), map() e findIndex()

// Utilize flatMap() para percorrer os projetos e acessar suas tarefas.
// Utilize map() para criar novos objetos com projeto, tarefa, status e prioridade.
// Utilize findIndex() para localizar a posição da primeira tarefa pendente com prioridade 3.
// Armazene o resultado em indiceTarefa.
// Exiba o resultado no console.

let projetos = [
    {
        nome: "Frontend",
        tarefas: [
            { titulo: "Criar tela de login", status: "concluida", prioridade: 2 },
            { titulo: "Desenvolver dashboard", status: "pendente", prioridade: 1 }
        ]
    },
    {
        nome: "Backend",
        tarefas: [
            { titulo: "Implementar autenticação", status: "pendente", prioridade: 3 },
            { titulo: "Criar API de tarefas", status: "em andamento", prioridade: 2 }
        ]
    },
    {
        nome: "Banco de Dados",
        tarefas: [
            { titulo: "Realizar modelagem", status: "pendente", prioridade: 1 },
            { titulo: "Criar índices", status: "concluida", prioridade: 2 }
        ]
    }
];

let indiceTarefa = projetos.flatMap((projeto) => {

    return projeto.tarefas.map((tarefa) => {

        return {
            projeto: projeto.nome,
            tarefa: tarefa.titulo,
            status: tarefa.status,
            prioridade: tarefa.prioridade
        }

    });

}).findIndex((tarefa) => {

    return tarefa.status === "pendente" && tarefa.prioridade === 3;

});

console.log(indiceTarefa);