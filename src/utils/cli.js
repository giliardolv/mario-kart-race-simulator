import readline from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

export const ask = (pergunta) => {
    return new Promise((resolve) => {
        rl.question(pergunta, (res) => {
            resolve(res);
        });
    });
};

export const closeCLI = () => rl.close();