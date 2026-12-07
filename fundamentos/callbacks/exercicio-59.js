// Exercício 60 - Callback com flatMap(), map() e find()

// Utilize flatMap() para percorrer os projetos e acessar suas tarefas.
// Utilize map() para criar novos objetos com projeto, tarefa, status e prioridade.
// Utilize find() para localizar a primeira tarefa com status "em andamento".
// Armazene o resultado em tarefaEmAndamento.
// Exiba o resultado no console.

let projetos = [
    {
        nome: "Frontend",
        tarefas: [
            { titulo: "Criar tela de login", status: "concluida", prioridade: 2 },
            { titulo: "Desenvolver dashboard", status: "em andamento", prioridade: 3 }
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
            { titulo: "Realizar modelagem", status: "em andamento", prioridade: 1 },
            { titulo: "Criar índices", status: "pendente", prioridade: 2 }
        ]
    }
];

let tarefaEmAndamento = projetos.flatMap((projeto) => {

    return projeto.tarefas.map((tarefa) => {

        return {
            projeto: projeto.nome,
            tarefa: tarefa.titulo,
            tarefa: tarefa.status,
            prioridade: tarefa.prioridade
        }

    }).find((tarefa) => {

        return tarefa.status === "em andamento"

    });;

})

console.log(tarefaEmAndamento);
