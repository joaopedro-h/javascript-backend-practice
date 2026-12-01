// Exercício 48 - Callback com flatMap() e transformação de arrays

// Utilize flatMap() para percorrer o array de setores.
// Utilize map() para percorrer os funcionários de cada setor.
// Retorne um objeto com o nome do funcionário e seu respectivo setor.
// Armazene o resultado em uma variável chamada funcionarios.
// Exiba o resultado no console.

let setores = [
    { nome: "NOC", funcionarios: ["Ana", "Carlos"] },
    { nome: "SAC", funcionarios: ["Mariana", "Pedro", "Lucas"] },
    { nome: "Comercial", funcionarios: ["João", "Beatriz"] }
];

let funcionarios = setores.flatMap((setor) => {

    return setor.funcionarios.map((funcionario) => {

        return {
            nome: funcionario,
            setor: setor.nome
        };

    });

});

console.log(funcionarios);