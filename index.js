// Definindo a classe Heroi
class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    // Método atacar
    atacar() {
        let ataque;

        // Estrutura de decisão para definir o ataque com base no tipo
        switch (this.tipo.toLowerCase()) {
            case 'mago':
                ataque = 'magia';
                break;
            case 'guerreiro':
                ataque = 'espada';
                break;
            case 'monge':
                ataque = 'artes marciais';
                break;
            case 'ninja':
                ataque = 'shuriken';
                break;
            default:
                ataque = 'um ataque genérico';
        }

        // Exibindo a mensagem de saída
        console.log(`o ${this.tipo} atacou usando ${ataque}`);
    }
}

// Criando instâncias (objetos) da classe Heroi e testando
const heroi1 = new Heroi('Gandalf', 1000, 'mago');
const heroi2 = new Heroi('Aragorn', 87, 'guerreiro');
const heroi3 = new Heroi('Lee', 30, 'monge');
const heroi4 = new Heroi('Hanzo', 25, 'ninja');

// Chamando o método atacar para cada herói
heroi1.atacar();
heroi2.atacar();
heroi3.atacar();
heroi4.atacar();