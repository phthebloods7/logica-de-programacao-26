import leia from 'readline-sync'
var nota1 = leia.questionInt("qual sua nota?")
var nota2 = leia.questionInt("qual sua nota?")
var nota3 = leia.questionInt("qual sua nota?")

var soma1 = nota1 + nota2 + nota3;
var soma2 = soma1 / 3;
console.log ("a soma das suas 3 notas é" + soma1)
console.log ("a media das suas 3 notas é" + soma2)
