// Imprimir a média ponderada de 4 números (pesos: 3, 1, 4, 2)

let numero1 = 3 
let numero2 = 1 
let numero3 = 4
let numero4 = 2

let peso1 = 3
let peso2 = 1
let peso3 = 4
let peso4 = 2

let somaPesos = peso1 + peso2 + peso3 + peso4

console.log('Soma dos pesos = ' + somaPesos)

let multPeso1 = numero1 * peso1
let multPeso2 = numero2 * peso2
let multPeso3 = numero3 * peso3
let multPeso4 = numero4 * peso4

let somaDasMult = multPeso1 + multPeso2 + multPeso3 + multPeso4

console.log('resultado da multiplicação = ' + somaDasMult)

let resultado = somaDasMult / somaPesos

console.log('A media ponderada de (3, 1, 4, 2) é igual a ' + resultado )