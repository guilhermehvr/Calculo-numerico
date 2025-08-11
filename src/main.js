const prompt = require("prompt-sync")({ sigint: true });
const f = require("./functions/f");
const bisseccao = require("./methods/bisseccao");

// Função para ler número aceitando vírgula ou ponto
function lerNumero(mensagem) {
    return parseFloat(prompt(mensagem).replace(",", "."));
}

// Entrada de dados
let a = lerNumero("Digite o valor inicial de a: ");
let b = lerNumero("Digite o valor inicial de b: ");
let tolerancia = lerNumero("Digite a tolerância (ex: 0.0001): ");
let maxIter = parseInt(prompt("Digite o número máximo de iterações: "));

try {
    const { raiz, iteracoes } = bisseccao(f, a, b, tolerancia, maxIter);
    console.log("\n===== RESULTADO =====");
    console.log(`Raiz aproximada: ${raiz}`);
    console.log(`Iterações: ${iteracoes}`);
} catch (error) {
    console.error("Erro:", error.message);
}
