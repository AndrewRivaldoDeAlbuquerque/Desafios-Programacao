// Imprimir o perímetro de um triângulo equilátero (3 × aresta)

const lado = 3
const prompt = require('prompt-sync')();

let aresta = prompt('Digite o valor da aresta: ')

let perimetro = lado * aresta

console.log('O perímetro do triângulo equilátero é: ' + perimetro)