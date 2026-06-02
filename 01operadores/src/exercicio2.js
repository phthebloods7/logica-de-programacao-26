import leia from 'readline-sync'
//entrada
var celcius = leia.questionFloat("digite a temperatura em Graus Celcius")

//processamento
var faranraint = (celcius * 1.8) + 32;
var kelvin = celcius + 273.15;
//saida
console.log(celcius+ " em graus celcius e igual a" + faranraint + " grau faranraint")
console.log(celcius+ " em graus celcius e igual a" + kelvin + "graus kelvin")

