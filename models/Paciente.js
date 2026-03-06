class Paciente {
    constructor(peso, altura) {
        this.peso = peso
        this.altura = altura
    }
    calcularIMC() {
        return this.peso / (this.altura * this.altura) // IMC = peso / altura²
    }
    classificarRisco() {
        const imc = this.calcularIMC()

        if (imc < 18.5) {
            return "Abaixo do peso (Risco: Baixo)"
        } else if (imc >= 18.5 && imc < 25) {
            return "Peso normal (Risco: Eutrofico)"
        } else if (imc >= 25.0 && imc < 30) {
            return "Sobrepeso (Risco: Aumentado)"
        } else if (imc >= 30.0 && imc < 35) {
            return "Obesidade Grau I (Risco: Moderado)"
        } else if (imc >= 35.0 && imc < 40) {
            return "Obesidade Grau II (Risco: Grave)"
        } else {
            return "Obesidade Grau III (Risco: Muito Grave)"
        } 
    }
}
module.exports = Paciente