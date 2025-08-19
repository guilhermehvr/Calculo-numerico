function bisseccao(f, a, b, tolerancia, maxIter) {
    const fa = f(a);
    const fb = f(b);
    
    if (fa * fb > 0) {
        throw new Error("Pelo Teorema de Bolzano: f(a) e f(b) devem ter sinais opostos.");
    }

    let iter = 0;
    let m;
    let fm;

    console.log("\n===== PROCESSO ITERATIVO =====");
    
    while (Math.abs(b - a) > tolerancia && iter < maxIter) {
        iter++;
        m = (a + b) / 2;
        fm = f(m);

        console.log(
            `Iteração ${iter}: a = ${a.toFixed(6)}, b = ${b.toFixed(6)}, ` +
            `m = ${m.toFixed(6)}, f(m) = ${fm.toFixed(6)}`
        );

        if (Math.abs(fm) < tolerancia) break;

        if (fa * fm < 0) {
            b = m;
        } else {
            a = m;
        }
    }

    return { 
        raiz: m, 
        iteracoes: iter 
    };
}

module.exports = bisseccao;