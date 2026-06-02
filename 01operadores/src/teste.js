import leia from 'readline-sync';

var valor1 = leia.questionFloat("Qual o seu numero favorito? ");


if (valor1 < 10) {
    console.log(`Se seu numero é ${valor1}, voce é beta.`);
} else if (valor1 >= 10) {
    
    console.log(`Se seu numero é ${valor1}, voce é sigmaboy farma aura 67.`);
}
