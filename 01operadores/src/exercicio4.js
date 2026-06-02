import leia from 'readline-sync'

var anos = leia.questionInt("quantos anos voce tem")
var meses = leia.questionInt("quantos meses")
var dias = leia.questionInt("quantos dias")

const idadeEmDias = (anos * 365) + (meses * 30) + dias

console.log(`A sua idade em dias é ${idadeEmDias}`)

