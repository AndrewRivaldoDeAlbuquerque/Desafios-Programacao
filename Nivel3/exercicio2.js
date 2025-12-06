// Calcular as raízes de uma equação de segundo grau ax² + bx + c

const prompt = require('prompt-sync')()

console.log('Equação: ax² + bx + c = 0')

let a = parseInt(prompt('Digite o valor de A: '))
let b = parseInt(prompt('Digite o valor de B: '))
let c = parseInt(prompt('Digite o valor de C: '))

let delta = (b * b) - (4 * a * c)

console.log(`Sua equação é: ${a}x² + ${b}x + ${c} = 0`)

console.log('O delta é: ' + delta)

let x1 = (-b + Math.sqrt(delta)) / (2 * a) 

console.log(`O x1 da equação é: ${x1.toFixed(2)}`)

let x2 = (-b - Math.sqrt(delta)) / (2 * a) 

console.log(`O x2 da equação é: ${x2.toFixed(2)}`)