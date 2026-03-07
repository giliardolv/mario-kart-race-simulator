# 🏁 Mario Kart Race Simulator (Node.js)

Simulador de corrida inspirado no universo de Mario Kart, desenvolvido em Node.js com foco em **arquitetura modular**, **programação assíncrona** e **interatividade via CLI**.

Este projeto foi evoluído de um script linear para uma aplicação organizada em camadas, utilizando conceitos modernos de JavaScript para criar uma experiência interativa no terminal.



## 🎮 Funcionalidades e Modos de Jogo

- **Interatividade Real:** Seleção de modos e personagens via input do usuário.
- **Modos de Jogo:**
    - **Solo:** O jogador escolhe seu personagem e o sistema sorteia um bot aleatório (com lógica para evitar duplicidade).
    - **Duo:** Dois jogadores podem competir escolhendo seus próprios personagens no mesmo terminal.
- **Dinâmica de Corrida:** 5 rodadas com sorteio de blocos dinâmicos:
    - **RETA** → Dado (1–6) + Velocidade
    - **CURVA** → Dado (1–6) + Manobrabilidade
    - **CONFRONTO** → Dado (1–6) + Poder (vencedores retiram pontos dos oponentes).



## 🛠️ Tecnologias utilizadas

- Node.js
- JavaScript (ES6+)
- Node.js Readline API (CLI Interaction)

## 💡 Conceitos aplicados neste projeto

Este projeto serviu como prática e consolidação de diversos conceitos de JavaScript e Node.js:

- Uso de async/await em aplicações CLI
- Organização de código em módulos
- Manipulação de entrada de usuário no Node.js (readline)
- Validação de dados em loops interativos
- Separação de responsabilidades na arquitetura


## 🧠 Arquitetura do Projeto

Para seguir padrões de mercado e facilitar a manutenção, o projeto foi refatorado em uma estrutura modular:

```bash
mario_kart/
├── src/
│   ├── core/
│   │   └── engine.js      # Motor da corrida (regras, cálculos e confrontos).
│   ├── data/
│   │   └── characters.js  # Dados dos personagens (Velocidade, Manobrabilidade, Poder).
│   ├── utils/
│   │   ├── cli.js         # Promisificação do 'readline' para inputs assíncronos.
│   │   └── setPerson.js   # Lógica de seleção, validação e sorteio de pilotos.
│   └── index.js           # Ponto de entrada (Orquestrador do Jogo).
└── package.json           # Configuração do projeto (ESM habilitado).
```

**Destaques Técnicos**

- **ES Modules (ESM)**: Organização profissional com *import/export*.

- **Promises "na raça**": Implementação de uma interface CLI assíncrona para capturar inputs sem interromper o fluxo do Node.js.

- **Validação de Dados**: Uso de laços *while* e verificações *NaN* para garantir que a aplicação não quebre com entradas inválidas.



## 🛠️ Tecnologias Utilizadas
- **Node.js**: Ambiente de execução JavaScript no lado do servidor.
- **JavaScript (ES6+)**: Utilização de recursos modernos como:
    - **Async/Await**: Para gerenciamento de processos assíncronos.
    - **Arrow Functions**: Para declaração de funções de forma concisa.
    - **Template Literals**: Para concatenação de strings com variáveis de forma legível.
    - **Objetos Literais**: Para estruturação dos personagens e seus atributos.


## ▶️ Como executar

<<<<<<< HEAD
1. Clone o repositório

```bash
git clone https://github.com/giliardolv/mario-kart-race-simulator
```

2. Entre na pasta

```bash
cd mario-kart-race-simulator
```

3. Execute o jogo

```bash
node src/index.js
```
=======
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
>>>>>>> 079adb6ed8a72d547b52aef6b9a9ca7eac6f1536



## 🚀 Features

- [x] **Modularização**: Separação total da lógica de motor, dados e interface.

- [x] **Input Assíncrono**: Criação de função *ask* baseada em Promises para interação no terminal.

- [x] **Sistema de Validação**: Implementação de filtros para impedir personagens duplicados e escolhas inexistentes.

- [x] **Tratamento de Fluxo**: Uso de *try/catch/finally* para gerenciar o encerramento seguro do processo.



## 🙏 Créditos

Este projeto foi desenvolvido como prática de estudo a partir de uma aula do bootcamp de Node.js da **DIO (Digital Innovation One)**.

A proposta original e a ideia base da lógica pertencem ao instrutor **Felipe Aguiar**. A versão atual reflete melhorias autorais focadas em organização de código, experiência do usuário (UX) e arquitetura modular.

Repositório original utilizado como referência:
<<<<<<< HEAD
[formacao-nodejs](https://github.com/digitalinnovationone/formacao-nodejs/tree/main/03-projeto-mario-kart)
=======
[formacao-nodejs](https://github.com/digitalinnovationone/formacao-nodejs/tree/main/03-projeto-mario-kart)

Instrutor: Felipe Aguiar
>>>>>>> 079adb6ed8a72d547b52aef6b9a9ca7eac6f1536
