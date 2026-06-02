import leia from 'readline-sync'

// entrada
var numero = leia.questionInt("digite um numero")

//processamento
var antecessor = numero - 1;

// saida
console.log("numero antecessor é; " + antecessor)

import leia from 'readline-sync'
//entrada
var celcius = leia.questionFloat("digite a temperatura em Graus Celcius")

//processamento
var faranraint = (celcius * 1.8) + 32

//saida
