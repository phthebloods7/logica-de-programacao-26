import leia from 'readline-sync'

var salario1 = leia.questionInt("qual é seu salario ")

var salario2 = salario1 * 1.15;

console.log ("seu salario com 15% a mais é " + salario2)
