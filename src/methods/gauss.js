function eliminacaoGauss(matriz) {
    const n = matriz.length;
    let A = matriz.map(row => [...row]);
    let multiplicadores = [];
    let etapas = [];
    let totalMultiplicadores = 0;

    // Função para formatar matriz para impressão
    function formatarMatriz(mat) {
        return mat.map(row => 
            row.map(val => val.toFixed(4)).join(' | ')
        ).join('\n');
    }

    // Matriz inicial
    etapas.push({
        etapa: 0,
        matriz: formatarMatriz(A),
        multiplicadores: []
    });

    for (let k = 0; k < n - 1; k++) {
        let etapaMultiplicadores = [];

        for (let i = k + 1; i < n; i++) {
            const m = A[i][k] / A[k][k];
            etapaMultiplicadores.push(`m${i}${k} = ${m.toFixed(4)}`);
            totalMultiplicadores++;
            
            for (let j = k; j < n + 1; j++) {
                A[i][j] -= m * A[k][j];
            }
        }

        etapas.push({
            etapa: k + 1,
            matriz: formatarMatriz(A),
            multiplicadores: [...etapaMultiplicadores]
        });
    }

    // Substituição regressiva
    const x = new Array(n);
    for (let i = n - 1; i >= 0; i--) {
        let soma = 0;
        for (let j = i + 1; j < n; j++) {
            soma += A[i][j] * x[j];
        }
        x[i] = (A[i][n] - soma) / A[i][i];
    }

    return {
        solucao: x,
        etapas,
        totalMultiplicadores
    };
}

module.exports = eliminacaoGauss;