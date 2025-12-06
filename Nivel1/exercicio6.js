// Converter segundos em horas
const prompt = require('prompt-sync')();

let segundos = parseInt(prompt('Digite quantos segundos você deseja converter para horas: '))

let horas = segundos / 3600

console.log( segundos + ' segundos' + ' é igual a ' + horas + ' horas')