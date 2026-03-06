const Metabolismo = require('../models/Metabolismo')

describe('Teste unitário da Classe Metabolismo (BioFit)', () => {
    
    test('Deve calcular a ingestão de água diária corretamente', () => {
        const pesoExemplo = 80
        const metabolismo = new Metabolismo(pesoExemplo)
        
        // Cálculo: 80 * 0.035 = 2.8
        const resultadoEsperado = 2.8
        
        expect(metabolismo.calcularAguaDiaria()).toBeCloseTo(resultadoEsperado, 2)
    })

    test('Deve calcular a Taxa Metabólica Basal para o sexo Masculino (M)', () => {
        const pesoExemplo = 80
        const metabolismo = new Metabolismo(pesoExemplo)
        
        // Cálculo: 66 + (13.7 * 80) = 1162
        const resultadoEsperado = 1162
        
        expect(metabolismo.taxaBasal("M")).toBeCloseTo(resultadoEsperado, 2)
    })

    test('Deve calcular a Taxa Metabólica Basal para o sexo Feminino (F)', () => {
        const pesoExemplo = 60
        const metabolismo = new Metabolismo(pesoExemplo)
        
        // Cálculo: 655 + (9.6 * 60) = 1231
        const resultadoEsperado = 1231
        
        expect(metabolismo.taxaBasal("f")).toBeCloseTo(resultadoEsperado, 2)
    })

    test('Deve retornar 0 para sexo inválido ou não informado', () => {
        const metabolismo = new Metabolismo(70)
        
        // Caso o sexo não seja M ou F, a função deve retornar 0 conforme o else
        expect(metabolismo.taxaBasal("X")).toBe(0)
    })
})