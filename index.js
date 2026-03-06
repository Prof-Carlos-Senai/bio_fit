const rl = require('readline-sync')
const Paciente = require('./models/Paciente')
const Metabolismo = require('./models/Metabolismo')

console.log("=== Portal de Saude BioFit ===")

const peso = Number(rl.question("Informe o seu peso (kg): "))
const altura = Number(rl.question("Informe a sua altura (m): "))
const sexo = rl.question("Informe o sexo (M/F): ")

const paciente = new Paciente(peso, altura)
const metabolismo = new Metabolismo(peso)

console.log("\n--- Resultados da Avaliacao ---")
console.log(`IMC: ${paciente.calcularIMC().toFixed(2)}`)
console.log(`Classificacao de Risco: ${paciente.classificarRisco()}`)
console.log(`Meta de Agua Diaria: ${metabolismo.calcularAguaDiaria().toFixed(2)} Litros`)
console.log(`Taxa Metabolica Basal Estimada: ${metabolismo.taxaBasal(sexo).toFixed(2)} kcal`)