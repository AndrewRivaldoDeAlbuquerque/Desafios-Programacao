// Imprimir o perímetro de um retângulo (soma dos 4 lados)
const prompt = require('prompt-sync')();

let base = prompt('Digite a base do retângulo: ')
let altura = prompt('Digite a altura do retângulo: ')
let perimetro = (base * 2) + (altura * 2)

console.log('O perímetro do retângulo é igual a: ' + perimetro)
