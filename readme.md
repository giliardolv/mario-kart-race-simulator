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


## 🛠️ Tecnologias Utilizadas
- **Node.js**: Ambiente de execução JavaScript no lado do servidor.
- **JavaScript (ES6+)**: Utilização de recursos modernos como:
    - **Async/Await**: Para gerenciamento de processos assíncronos.
    - **Arrow Functions**: Para declaração de funções de forma concisa.
    - **Template Literals**: Para concatenação de strings com variáveis de forma legível.
    - **Objetos Literais**: Para estruturação dos personagens e seus atributos.


## ▶️ Como executar

1. Clone o repositório:
   `git clone https://github.com/giliardolv/mario-kart-race-simulator.git`
2. Entre na pasta:
   `cd mario-kart-race-simulator`
3. Execute o jogo:
   `node src/index.js`

## 🧪 Conceitos Praticados
- **Async/Await**: Gerenciamento de fluxo assíncrono para simular as rodadas.
- **Self-Invoking Functions (IIFE)**: Para iniciar o motor do jogo automaticamente.
- **Math Control**: Manipulação de aleatoriedade e arredondamentos.
- **Lógica de Predicados**: Condicionais complexas para regras de pontuação e confronto.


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
