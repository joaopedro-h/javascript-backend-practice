// Exercício 57 - Callback com flatMap(), filter(), map() e sort()

// Utilize flatMap() para percorrer os usuários e acessar suas tarefas.
// Utilize filter() para selecionar tarefas com status "pendente".
// Utilize map() para criar novos objetos com responsável, tarefa e prioridade.
// Utilize sort() para organizar as tarefas por prioridade, da maior para a menor.
// Armazene o resultado em tarefasPendentes.
// Exiba o resultado no console.

let usuarios = [
    {
        nome: "Ana",
        tarefas: [
            { titulo: "Corrigir erro de login", status: "pendente", prioridade: 3 },
            { titulo: "Criar endpoint de usuários", status: "concluida", prioridade: 2 }
        ]
    },
    {
        nome: "Carlos",
        tarefas: [
            { titulo: "Ajustar validação", status: "pendente", prioridade: 2 },
            { titulo: "Revisar autenticação", status: "em andamento", prioridade: 1 }
        ]
    },
    {
        nome: "Mariana",
        tarefas: [
            { titulo: "Implementar paginação", status: "pendente", prioridade: 1 },
            { titulo: "Atualizar documentação", status: "concluida", prioridade: 1 }
        ]
    }
];

let tarefasPendentes = usuarios.flatMap((usuario) => {

    return usuario.tarefas.filter((tarefa) => {

        return tarefa.status === "pendente";

    }).map((tarefa) => {

        return { 
            responsavel: usuario.nome,
            tarefa: tarefa.titulo,
            prioridade: tarefa.prioridade
        }

    });

}).sort((tarefa1, tarefa2) => {

    return tarefa2.prioridade - tarefa1.prioridade;

});

console.log(tarefasPendentes);