// Calcular a hipotenusa de um triângulo retângulo

const prompt = require('prompt-sync')();

console.log('Calcular a hipotenusa de um triângulo retângulo (a^2+b^2=c^2)')

let a = prompt('Digite o cateto 1: ')
let b = prompt('Digite o cateto 2: ')

// É como se eu estivesse fazendo (a = a * a)
a *= a
b *= b

let soma = a + b

let resultado =  Math.sqrt(soma)

console.log(`A hipotenusa é igual a ${resultado}cm`)
