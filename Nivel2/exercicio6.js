// Imprimir o volume de uma caixa (base × altura × profundidade)

const prompt = require('prompt-sync')();

console.log('Calcular o volume de uma caixa')

let comprimento = prompt('Digite o comprimento da caixa: ')
let largura = prompt('Digite a largura da caixa: ')
let profundidade = prompt('Digite a altura da caixa: ')

let volume = comprimento * largura * profundidade

console.log(`O volume de uma caixa com Comprimento: ${comprimento} 
                \n largura: ${largura}
                \n profundidade ${profundidade}
                \n é igual a ${volume} cm³`)
