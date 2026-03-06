const Paciente = require('../models/Paciente')

describe('Teste unitário da Classe Paciente (BioFit)', () => {
    
    test('Deve calcular o IMC corretamente', () => {
        const p = new Paciente(80, 1.80)
        // 80 / (1.8 * 1.8) = 24.6913... 
        expect(p.calcularIMC()).toBeCloseTo(24.69, 2)
    })

    test('Deve retornar "Peso normal" para IMC 24.69', () => {
        const p = new Paciente(80, 1.80)
        expect(p.classificarRisco()).toBe("Peso normal (Risco: Eutrofico)")
    })

    test('Deve retornar "Obesidade Grau I" para IMC acima de 30', () => {
        const p = new Paciente(100, 1.80) 
        // IMC aprox 30.86 
        expect(p.classificarRisco()).toBe("Obesidade Grau I (Risco: Moderado)")
    })

    test('Deve retornar "Abaixo do peso" para IMC menor que 18.5', () => {
        const p = new Paciente(50, 1.80)
        // IMC aprox 15.43 
        expect(p.classificarRisco()).toBe("Abaixo do peso (Risco: Baixo)")
    })
})