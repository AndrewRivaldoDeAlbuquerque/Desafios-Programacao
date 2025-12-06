// Imprimir a área de um triângulo isósceles (base × altura / 2)

const prompt = require('prompt-sync')();

console.log('Calcular a área de um triângulo isósceles')

let base = prompt('Digite a base: ')
let altura = prompt('Digite a altura: ')

let area = (base * altura) / 2

console.log(`A área de um triângulo isósceles com base ${base} e altura ${altura} é igual a ${area}cm²`)