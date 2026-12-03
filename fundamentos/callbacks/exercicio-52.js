// Exercício 52 - Callback com flatMap(), filter() e map()

// Utilize flatMap() para percorrer o array de turmas.
// Utilize filter() para selecionar os alunos aprovados.
// Utilize map() para transformar os alunos em novos objetos.
// Inclua o nome, a nota e a turma de cada aluno.
// Armazene o resultado em uma variável chamada alunosAprovados.
// Exiba o resultado no console.

let turmas = [
    {
        nome: "Turma A",
        alunos: [
            { nome: "Ana", nota: 8 },
            { nome: "Carlos", nota: 5 },
            { nome: "Mariana", nota: 9 }
        ]
    },
    {
        nome: "Turma B",
        alunos: [
            { nome: "Pedro", nota: 6 },
            { nome: "João", nota: 7.5 },
            { nome: "Lucas", nota: 4 }
        ]
    },
    {
        nome: "Turma C",
        alunos: [
            { nome: "Beatriz", nota: 10 },
            { nome: "Rafael", nota: 6 }
        ]
    }
];

let alunosAprovados = turmas.flatMap((turma) => {

    return turma.alunos.filter((aluno) => {

        return aluno.nota >= 7;

    }).map((aluno) => {

        return {
            nome: aluno.nome,
            nota: aluno.nota,
            turma: turma.nome
        }

    });

});

console.log(alunosAprovados);