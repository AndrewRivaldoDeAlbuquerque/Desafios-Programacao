// Calcular a distância entre dois pontos tridimensionais

const prompt = require('prompt-sync')()

console.log('Distância entre dois pontos (x₁, y₁, z₁) e (x₂, y₂, z₂)')

let x1 = parseInt(prompt('Digite o valor de x1: '))
let y1 = parseInt(prompt('Digite o valor de y1: '))
let z1 = parseInt(prompt('Digite o valor de z1: '))

let x2 = parseInt(prompt('Digite o valor de x2: '))
let y2 = parseInt(prompt('Digite o valor de y2: '))
let z2 = parseInt(prompt('Digite o valor de z2: '))


    let resultadoX = (x1 - x2)
    resultadoX *= resultadoX
    console.log(`Distancia entre o (x1 e x2): ${resultadoX}`)

    let resultadoY = (y1 - y2)
    resultadoY *= resultadoY
    console.log(`Distancia entre o (x1 e x2): ${resultadoY}`)

    let resultadoZ = (z1 - z2)
    resultadoZ *= resultadoZ
    console.log(`Distancia entre o (x1 e x2): ${resultadoZ}`)

let distancia = Math.sqrt(resultadoX + resultadoY + resultadoZ)

console.log('A distância é igual a ' + distancia.toFixed(2))