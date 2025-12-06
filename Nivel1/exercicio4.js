// Imprimir o perímetro de um pentágono (soma dos 5 lados)

const prompt = require('prompt-sync')();

let lado1 = parseFloat(prompt('Digite o lado 1: '))
let lado2 = parseFloat(prompt('Digite o lado 2: '))
let lado3 = parseFloat(prompt('Digite o lado 3: '))
let lado4 = parseFloat(prompt('Digite o lado 4: '))
let lado5 = parseFloat(prompt('Digite o lado 5: '))

let perimetro = lado1 + lado2 + lado3 + lado4 + lado5

console.log('O perímetro do retângulo é igual a: ' + perimetro)
