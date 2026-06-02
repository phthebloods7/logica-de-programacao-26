import leia from 'readline-sync'

var valorProduto = leia.questionInt ("qual o valor do seu produto")
var soma = valorProduto / 10;
var soma = ("seu produto teve o desconto de 10%: " + soma.toFixed(2))

console.log (valorProduto + soma)
