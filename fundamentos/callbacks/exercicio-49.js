// Exercício 50 - Callback com flatMap() e separação de palavras

// Utilize flatMap() para percorrer o array de frases.
// Separe cada frase em palavras utilizando split().
// Retorne todas as palavras em um único array.
// Armazene o resultado em uma variável chamada palavras.
// Exiba o resultado no console.

let frases = [
    "Estudar JavaScript",
    "Aprender Node.js",
    "Praticar TypeScript",
    "Desenvolver projetos"
];

let palavras = frases.flatMap((frase) => {

    return frase.split(" ");

});

console.log(palavras);