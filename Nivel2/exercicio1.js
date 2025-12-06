// Imprimir a média de seis números

const prompt = require('prompt-sync')();

let nota1 = parseFloat(prompt('Digite a nota 1: '))
let nota2 = parseFloat(prompt('Digite a nota 2: '))
let nota3 = parseFloat(prompt('Digite a nota 3: '))
let nota4 = parseFloat(prompt('Digite a nota 4: '))
let nota5 = parseFloat(prompt('Digite a nota 5: '))
let nota6 = parseFloat(prompt('Digite a nota 6: '))

let media = (nota1 + nota2 + nota3 + nota4 + nota5 + nota6) / 6

console.log('A média das notas é igual a ' + media)