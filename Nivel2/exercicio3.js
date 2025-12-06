// Imprimir o IMC (peso / altura²)

const prompt = require('prompt-sync')();

let peso = parseFloat(prompt('Digite seu peso: '))
let altura = parseFloat(prompt('Digite sua altura: '))

let imc = peso / (altura * altura)

console.log(`Seu IMC é ${imc.toFixed(2)}`)