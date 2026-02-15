# 🏁 Mario Kart Race Simulator (Node.js)

Simulador de corrida inspirado no universo de Mario Kart, desenvolvido em Node.js com foco em lógica de jogo e manipulação de regras baseadas em atributos.

O projeto executa uma corrida automática entre personagens, utilizando sistema de rodadas, sorteio de blocos e cálculo de pontuação com base em atributos individuais.



## 🎮 Como o jogo funciona

- A corrida possui 5 rodadas.

- A cada rodada é sorteado aleatoriamente um tipo de bloco:

    - **RETA** → dado (1–6) + Velocidade

    - **CURVA** → dado (1–6) + Manobrabilidade

    - **CONFRONTO** → dado (1–6) + Poder

- No confronto, o jogador com menor resultado perde 1 ponto.

- A pontuação nunca pode ser negativa.

- Ao final das rodadas, vence quem tiver mais pontos.


## 🧠 Estrutura do Código

O projeto foi iniciado com npm init e possui a seguinte organização:

```bash
mario_kart/
│
├── package.json
└── src/
    └── index.js
```

O arquivo index.js contém:

- Definição dos personagens e seus atributos

- Função de rolagem de dado

- Função de sorteio de bloco

- Lógica principal da corrida

- Sistema de pontuação e declaração de vencedor


## ▶️ Como executar

```bash
npm install
node src/index.js
```


## 🚀 Planejamento de melhorias futuras

- Implementar escolha de personagem via input do usuário

- Separar lógica do jogo em módulos

- Criar modo interativo no terminal

- Adicionar testes automatizados



## 🙏 Créditos

Este projeto foi desenvolvido como prática de estudo a partir de uma aula do bootcamp de Node.js da DIO (Digital Innovation One).

A proposta original e a ideia base da lógica do jogo pertencem ao instrutor responsável pela aula.

Repositório original utilizado como referência:
[formacao-nodejs](https://github.com/digitalinnovationone/formacao-nodejs/tree/main/03-projeto-mario-kart)

Instrutor: Felipe Aguiar