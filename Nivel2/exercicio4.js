// Imprimir o perímetro de um círculo (2 × π × raio)

const prompt = require('prompt-sync')();

const pi = 3.14;
const valor = 2;

let raio = parseFloat(prompt('Digite o raio do circulo: '))

let perimetro = valor * pi * raio

console.log(`O perimetro do circulo com o raio ${raio} é igual a ${perimetro.toFixed(2)}cm `)