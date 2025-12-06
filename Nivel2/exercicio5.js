// Imprimir o volume de um cilindro (área da base × altura)
const prompt = require('prompt-sync')();

console.log('Calcular o valor do volume de um cilindro ')

const pi = 3.14
let areaBase = prompt('Digite a área da base: ')
let altura = prompt('Digite a altura: ')

let volume = (areaBase * areaBase) * altura

let volumeComPi = volume * pi

console.log(`O volume do cilindro é com base ${areaBase} e altura ${altura} é igual a ${volume} cm³`)

console.log(`O volume do cilindro COM O PI NO CALCULO é igual a ${volumeComPi} cm³`)