import { characters } from "./data/characters.js";
import { ask, closeCLI } from "./utils/cli.js";
import { escolherPersonagem, personagemAleatório } from "./utils/setPerson.js";
import { playRaceEngine, declareWinner } from "./core/engine.js";

(async function main() {
    console.log("=== MARIO KART SELECTION ===\n");

    try {
        let modo;
        let player1, player2;

        while(true){
            const input = await ask("Selecione o modo de jogo:\n1. Sozinho | 2. Com amigo\n");
            modo = Number(input);

            if (Number.isNaN(modo)) {
                console.log("Digite um número:\n");
                continue;
            };
            if (modo !== 1 && modo !== 2) {
                console.log("Digite apenas 1 ou 2\n");
                continue;
            };
            break;
        }

        const adversario = modo === 1 ? "bot" : "amigo";
        console.log(`Você escolheu jogar com ${adversario}.`);

        player1 = await escolherPersonagem(characters);

        if (modo === 1) {
            const oponentes = characters.filter(c => c.nome !== player1.nome);
            player2 = await personagemAleatório(oponentes);
        } else {
            const oponentes = characters.filter(c => c.nome !== player1.nome);
            player2 = await escolherPersonagem(oponentes);
        }

        console.log(`${player1.nome} vs ${player2.nome}\n`)

        await playRaceEngine(player1, player2);
        await declareWinner(player1, player2);

    } catch (error) {
        console.error("Ocorreu um erro: "+ error);
    } finally {
        closeCLI();
    } 
})()