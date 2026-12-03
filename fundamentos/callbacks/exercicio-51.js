// Exercício 51 - Callback com flatMap() e transformação de atividades

// Utilize flatMap() para percorrer o array de usuários.
// Utilize map() para percorrer as atividades de cada usuário.
// Retorne um objeto com o nome do usuário e sua respectiva atividade.
// Armazene o resultado em uma variável chamada atividadesUsuarios.
// Exiba o resultado no console.

let usuarios = [
    {
        nome: "Ana",
        atividades: ["Leitura", "Corrida"]
    },
    {
        nome: "Carlos",
        atividades: ["Natação", "Ciclismo", "Musculação"]
    },
    {
        nome: "Mariana",
        atividades: ["Dança", "Yoga"]
    }
];

let atividadesUsuarios = usuarios.flatMap((usuario) => {

    return usuario.atividades.map((atividade) => {

        return {
            nome: usuario.nome,
            atividade: atividade
        }

    });

});

console.log(atividadesUsuarios);