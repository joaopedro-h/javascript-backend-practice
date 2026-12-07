// Exercício 58 - Callback com filter(), every() e map()

// Utilize filter() para percorrer os projetos.
// Utilize every() para selecionar projetos em que todas as tarefas foram concluídas.
// Utilize map() para criar novos objetos com projeto e quantidadeTarefas.
// Armazene o resultado em projetosConcluidos.
// Exiba o resultado no console.

let projetos = [
    {
        nome: "Frontend",
        tarefas: [
            { titulo: "Criar tela de login", status: "concluida" },
            { titulo: "Criar tela de cadastro", status: "concluida" }
        ]
    },
    {
        nome: "Backend",
        tarefas: [
            { titulo: "Implementar autenticação", status: "concluida" },
            { titulo: "Criar API de tarefas", status: "pendente" }
        ]
    },
    {
        nome: "Banco de Dados",
        tarefas: [
            { titulo: "Realizar modelagem", status: "concluida" },
            { titulo: "Criar tabelas", status: "concluida" },
            { titulo: "Criar índices", status: "concluida" }
        ]
    },
    {
        nome: "Testes",
        tarefas: [
            { titulo: "Testar login", status: "em andamento" },
            { titulo: "Testar cadastro", status: "pendente" }
        ]
    }
];

let projetosConcluidos = projetos.filter((projeto) => {

    return projeto.tarefas.every((tarefa) => {

        return tarefa.status === "concluida";

    });

}).map((projeto) => {

    return {
        projeto: projeto.nome,
        quantidadeTarefas: projeto.tarefas.length
    };

});

console.log(projetosConcluidos);