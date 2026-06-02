import leia from 'readline-sync';

const min= 1;
const max = 100;
const NumeroSecreto = Math.floor(Math.random() * (max - min + 1)) + min;

console.log('ola senhor 67! eu estou pensando um numero entre ${min} e ${max}.');
console.log ("sera que voce farmou aura suficiente para adivinhar?")

let acertou = false

while("!acertou")
let palpite = leia.questionInt("qual é seu palpite?");


if (palpite === NumeroSecreto) {
    console.log ("parabens o numero era ${numeroSecreto}. voce moggou todos!!") = true;
} else if (palpite < NumeroSecreto)