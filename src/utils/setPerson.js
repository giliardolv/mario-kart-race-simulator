import { characters } from "../data/characters.js";
import { ask, closeCLI } from "./cli.js";

export async function escolherPersonagem(personagens) {
    let player;
    console.log("Escolha seu personagem:");
    personagens.forEach((personagem, index) => {
        console.log(`${index + 1}. ${personagem.nome} [Velocidade: ${personagem.velocidade}, Manobrabilidade: ${personagem.manobrabilidade}, Poder: ${personagem.poder}]`);
    });
     
    while(true) {
        const input = await ask("Digite o número do personagem: ");
        player = Number(input);

        if (Number.isNaN(player)) {
            console.log("Digite um número: ");
            continue;
        }
        if (player <= 0 || player > personagens.length) {
            console.log("Digite um número correspondente ao seu personagem: ");
            continue;
        }

        player = personagens[player - 1];
        break;
    }

    return player;
    
}

export async function personagemAleatório(personagens) {
    return personagens[Math.floor(Math.random() * (personagens.length))];
}