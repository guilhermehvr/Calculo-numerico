const prompt = require("prompt-sync")({ sigint: true });
const f = require("./functions/f");
const bisseccao = require("./methods/bisseccao");
const gauss = require("./methods/gauss");

function lerNumero(mensagem) {
    return parseFloat(prompt(mensagem).replace(",", "."));
}

function lerSistemaLinear() {
    const n = parseInt(prompt("Digite o número de incógnitas: "));
    let matriz = [];
    console.log("\nDigite os coeficientes da matriz aumentada:");
    
    for (let i = 0; i < n; i++) {
        let linha = [];
        for (let j = 0; j <= n; j++) {
            let val = lerNumero(`Linha ${i+1}, Coluna ${j+1}: `);
            linha.push(val);
        }
        matriz.push(linha);
    }
    return matriz;
}

function mostrarMenu() {
    console.log("\n===== AULAS PRÁTICAS DE CÁLCULO NUMÉRICO =====");
    console.log("1. Método da Bissecção (Zeros de Funções)");
    console.log("2. Eliminação de Gauss (Sistemas Lineares)");
    console.log("3. Sair");
}

// Programa principal
while (true) {
    mostrarMenu();
    const opcao = prompt("Escolha uma opção: ");

    if (opcao === "1") {
        console.log("\n===== MÉTODO DA BISSECÇÃO =====");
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

    } else if (opcao === "2") {
        console.log("\n===== ELIMINAÇÃO DE GAUSS =====");
        const matriz = lerSistemaLinear();
        
        try {
            const resultado = gauss(matriz);
            
            console.log("\n===== ETAPAS DO PROCESSO =====");
            resultado.etapas.forEach(etapa => {
                console.log(`\n--- Etapa ${etapa.etapa} ---`);
                console.log("Multiplicadores: " + (etapa.multiplicadores.join(', ') || 'Nenhum'));
                console.log("Matriz:\n" + etapa.matriz);
            });
            
            console.log("\n===== RESULTADO FINAL =====");
            console.log(`Total de multiplicadores utilizados: ${resultado.totalMultiplicadores}`);
            console.log("\nSolução do sistema:");
            resultado.solucao.forEach((sol, i) => {
                console.log(`x${i} = ${sol.toFixed(6)}`);
            });
            
        } catch (error) {
            console.error("Erro:", error.message);
        }
        
    } else if (opcao === "3") {
        console.log("Saindo do programa...");
        break;
    } else {
        console.log("Opção inválida! Tente novamente.");
    }
}