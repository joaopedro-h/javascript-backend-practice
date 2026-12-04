// Exercício 54 - Callback com flatMap(), filter() e map()

// Utilize flatMap() para percorrer os departamentos.
// Utilize filter() para selecionar funcionários com salário >= 3000.
// Utilize map() para transformar os funcionários em novos objetos.
// Inclua o nome, salário e departamento de cada funcionário.
// Armazene o resultado em funcionariosSelecionados.
// Exiba o resultado no console.

let departamentos = [
    {
        nome: "TI",
        funcionarios: [
            { nome: "Ana", salario: 4500 },
            { nome: "Carlos", salario: 2800 },
            { nome: "Mariana", salario: 5200 }
        ]
    },
    {
        nome: "Suporte",
        funcionarios: [
            { nome: "Pedro", salario: 2500 },
            { nome: "João", salario: 3200 }
        ]
    },
    {
        nome: "Comercial",
        funcionarios: [
            { nome: "Beatriz", salario: 4000 },
            { nome: "Rafael", salario: 2700 }
        ]
    }
];

let funcionariosSelecionados = departamentos.flatMap((departamento) => {

    return departamento.funcionarios.filter((funcionario) => {

        return funcionario.salario >= 3000;

    }).map((funcionario) => {

        return {
            nome: funcionario.nome,
            salario: funcionario.salario,
            departamento: departamento.nome
        }

    });

});

console.log(funcionariosSelecionados);