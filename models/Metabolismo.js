class Metabolismo {
    constructor(peso) {
        this.peso = peso
    }

    // Fórmula: peso x 0.035
    calcularAguaDiaria() {
        return this.peso * 0.035
    }

    // Regras: M = 66 + (13.7 x peso) | F = 655 + (9.6 x peso)
    taxaBasal(sexo) {
        if (sexo.toUpperCase() === "M") {
            return 66 + (13.7 * this.peso)
        } else if (sexo.toUpperCase() === "F") {
            return 655 + (9.6 * this.peso)
        }else{
            return 0
        }
    }
}

module.exports = Metabolismo