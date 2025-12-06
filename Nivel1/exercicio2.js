// Imprimir o perímetro de um quadrado (4 × aresta)

const prompt = require('prompt-sync')();
const lado = 4

let aresta = prompt('Digite o valor da aresta: ')

let perimetro = lado * aresta

console.log('O perímetro do quadrado é: ' + perimetro)