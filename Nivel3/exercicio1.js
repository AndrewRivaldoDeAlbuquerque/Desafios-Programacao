// Escolher o maior entre dois números

const prompt = require('prompt-sync')()

let numero1 = prompt('Digite o primeiro numero: ')
let numero2 = prompt('Digite o segundo numero: ')

if(numero1 > numero2){
    console.log(`O número ${numero1} é maior que o número ${numero2}.`)
}else if(numero2 > numero1){
     console.log(`O número ${numero2} é maior que o número ${numero1}.`)
}else{
    console.log('Os numeros são iguais.')
}
