// Imprimir o perímetro de um hexágono (soma dos 6 lados)


const prompt = require('prompt-sync')();

let lado1 = parseFloat(prompt('Digite o lado 1: '))
let lado2 = parseFloat(prompt('Digite o lado 2: '))
let lado3 = parseFloat(prompt('Digite o lado 3: '))
let lado4 = parseFloat(prompt('Digite o lado 4: '))
let lado5 = parseFloat(prompt('Digite o lado 5: '))
let lado6 = parseFloat(prompt('Digite o lado 6: '))

let perimetro = lado1 + lado2 + lado3 + lado4 + lado5 + lado6

console.log('O perímetro do hexágono é igual a: ' + perimetro)
