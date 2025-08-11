function bisseccao(f, a, b, tolerancia, maxIter) {
    // ==============================
    // 1. Verificação pelo Teorema de Bolzano
    // ==============================
    const fa = f(a);
    const fb = f(b);
    if (fa * fb > 0) {
        throw new Error(
            "Pelo Teorema de Bolzano: f(a) e f(b) devem ter sinais opostos."
        );
    }

    let iter = 0;
    let m;
    let fm;

    // ==============================
    // 2. Laço de refinamento pela bissecção
    // ==============================
    while ((b - a)  > tolerancia && iter < maxIter) {
        m = (a + b) / 2;
        fm = f(m);

        // Mostra passo a passo (opcional, comentar se não quiser)
        console.log(
            `Iteração ${iter + 1}: a=${a}, b=${b}, m=${m}, f(m)=${fm}`
        );

        // Refinamento: se achou raiz exata ou suficientemente próxima
        if (Math.abs(fm) < tolerancia) {
            break;
        }

        // Decide qual lado continuar
        if (fa * fm < 0) {
            b = m;
            fb = fm; // atualiza para próxima verificação
        } else {
            a = m;
            fa = fm; // atualiza para próxima verificação
        }

        iter++;
    }

    return { raiz: m, iteracoes: iter };
}

module.exports = bisseccao;
