/* ══ Generadores de retos de la 8260. ══ */
const PLANTILLAS = {svd: ['area', 'norma', 'columnas', 'dichos'], pca: ['explica', 'cuantas', 'sombra', 'dichos'], comp: ['guarda', 'pierde', 'tope', 'dichos'], lu: ['multi', 'nuevo', 'pivote', 'coste'], ajuste: ['recta', 'cuadrado', 'residuo', 'dichos'], condic: ['cifras', 'cota', 'diago', 'dichos'], disp: ['memoria', 'vacia', 'bloques', 'dichos'], rank: ['propio', 'elevada', 'pasos', 'reparte']};
const TEMA_PL = {svd: _tm('A1', PLANTILLAS.svd), pca: _tm('A2', PLANTILLAS.pca), comp: _tm('A3', PLANTILLAS.comp), lu: _tm('B1', PLANTILLAS.lu), ajuste: _tm('B2', PLANTILLAS.ajuste), condic: _tm('C1', PLANTILLAS.condic), disp: _tm('C2', PLANTILLAS.disp), rank: _tm('C3', PLANTILLAS.rank)};
const ABC = 'ABCDEFGH';
const vfDe = (r, L) => { const k = entre(r, 0, L.length - 1), [q, b, z] = L[k]; return {tipo: 'vf', ok: !!b, a: [q], solA: [z], data: {k, z: r()}}; };
const numr = (v, tol, a, solA, data) => ({tipo: 'num', ok: v, tolAbs: tol, a, solA, numeros: [v], data});
const pone = M => M.map(f => '[' + f.map(v => String(v).padStart(5)).join(' ') + ' ]').join('\n');
const GEN = {
  svd: {
    pre: r => { const O = LABS.svd.op, k = entre(r, 2, 9); return {tipo: 'om', ...om(r, O.segmento, [O.circulo, O.elipse, O.punto]), a: [k], solA: [k], clave: [O.segmento], data: {k, z: r(), cod: pone([[1, 2], [k, 2 * k]])}}; },
    area: r => { const s2 = entre(r, 1, 20) / 10, s1 = s2 + entre(r, 1, 40) / 10, d = redondea(s1 * s2, 2); return numr(s2, 0.02, [num2(d), num2(s1)], [num2(d), num2(s1), num2(s2)], {s1, s2}); },
    norma: r => { const M = Array.from({length: 4}, () => entre(r, -6, 6)), q = suma(M.map(v => v * v)); if (!q) return GEN.svd.norma(r); return numr(q, 0.01, [], [M.map(v => `(${v})²`).join(' + '), q], {M, cod: pone([M.slice(0, 2), M.slice(2)])}); },
    columnas: r => { const [a, b, h] = elige(r, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10]]), k = entre(r, 1, 4); return numr(h * Math.max(1, k), 0.01, [], [a, b, h, h * k], {a, b, k, cod: pone([[a, -b * k], [b, a * k]])}); },
    dichos: r => vfDe(r, LABS.svd.op.dichos)
  },
  pca: {
    pre: r => { const O = LABS.pca.op, n = entre(r, 50, 400, 10); return {tipo: 'om', ...om(r, O.manda, [O.igual, O.ninguna, O.otra]), a: [n], solA: [n], clave: [O.manda], data: {n}}; },
    explica: r => { const L = Array.from({length: 4}, () => entre(r, 1, 60) / 10).sort((a, b) => b - a), v = 100 * (L[0] + L[1]) / suma(L); return numr(v, 0.6, [une(L.map(num2), '; ')], [num2(L[0]), num2(L[1]), num2(R2(suma(L))), fx(v, 1)], {L}); },
    cuantas: r => { const L = Array.from({length: 6}, () => entre(r, 1, 40)).sort((a, b) => b - a), t = suma(L), q = elige(r, [70, 80, 90]); let s = 0, k = 0; while (s < q * t / 100) s += L[k++]; if (Math.abs(100 * s / t - q) < 0.3) return GEN.pca.cuantas(r); return numr(k, 0.01, [q, L.join('; ')], [k, s, t, fx(100 * s / t, 1)], {L, q}); },
    sombra: r => { const x = entre(r, -9, 9), y = entre(r, -9, 9), v = redondea(0.6 * x + 0.8 * y, 2); return numr(v, 0.02, [x, y, num2(0.6), num2(0.8)], [num2(0.6), x, num2(0.8), y, num2(v)], {x, y}); },
    dichos: r => vfDe(r, LABS.pca.op.dichos)
  },
  comp: {
    pre: r => { const O = LABS.comp.op, n = entre(r, 100, 900, 50); return {tipo: 'om', ...om(r, O.una, [O.mitad, O.todas, O.diez]), a: [n], solA: [n], clave: [O.una], data: {n}}; },
    guarda: r => { const m = entre(r, 10, 90) * 10, n = entre(r, 10, 90) * 10, k = entre(r, 2, 40), v = k * (m + n + 1); return numr(v, 0.01, [m, n, k], [k, m, n, v], {m, n, k}); },
    pierde: r => { const S0 = Array.from({length: 4}, () => entre(r, 1, 12)).sort((a, b) => b - a), k = entre(r, 1, 3), t = suma(S0.map(v => v * v)), e = suma(S0.slice(k).map(v => v * v)), v = 100 * Math.sqrt(e / t); return numr(v, 0.6, [S0.join('; '), k], [e, t, fx(v, 1)], {S0, k}); },
    tope: r => { const m = entre(r, 5, 60) * 10, n = entre(r, 5, 60) * 10, v = Math.ceil(m * n / (m + n + 1)) - 1; return numr(v, 0.01, [m, n], [m, n, fx(m * n / (m + n + 1), 1), v], {m, n}); },
    dichos: r => vfDe(r, LABS.comp.op.dichos)
  },
  lu: {
    pre: r => { const O = LABS.lu.op, d = entre(r, 3, 5); return {tipo: 'om', ...om(r, O.orden, [O.nada, O.siempre, O.cifras]), a: [d], solA: [d], clave: [O.orden], data: {d, z: r()}}; },
    multi: r => { const p = entre(r, 2, 9) * elige(r, [-1, 1]), a = entre(r, -30, 30), v = a / p; if (!a) return GEN.lu.multi(r); return numr(v, 0.01, [p, a], [a, p, num2(R2(v))], {p, a}); },
    nuevo: r => { const p = entre(r, 1, 5), m = entre(r, -4, 4) || 2, a = entre(r, -9, 9), b = entre(r, -9, 9), v = b - m * a; return numr(v, 0.01, [], [m * p, p, m, b, m, a, v], {p, m, a, b, cod: pone([[p, a], [m * p, b]])}); },
    pivote: r => { const L = eligeN(r, [0.001, 0.2, 1, 2, -3, 4, -5, 6, -7, 8, -9], 4), k = L.map(Math.abs).indexOf(Math.max(...L.map(Math.abs))), q = i => cad`${i + 1} (${num2(L[i])})`; return {tipo: 'om', ...om(r, q(k), [0, 1, 2, 3].filter(i => i !== k).map(q)), a: [une(L.map(num2), '; ')], solA: [num2(L[k])], data: {L}}; },
    coste: r => { const n = entre(r, 2, 40) * 1000, g = elige(r, [10, 50, 100, 200]), v = 2 * n ** 3 / 3 / (g * 1e9); return numr(v, 0.02 + 0.01 * v, [n, g], [n, g, num2(R2(v))], {n, g}); }
  },
  ajuste: {
    pre: r => { const O = LABS.ajuste.op, k = entre(r, 2, 4); return {tipo: 'om', ...om(r, O.doble, [O.igual, O.mitad, O.ninguna]), a: [e10(k)], solA: [e10(k), e10(2 * k)], clave: [O.doble], data: {k, z: r()}}; },
    recta: r => { const X = Array.from({length: 3}, () => entre(r, 1, 6)), Y = Array.from({length: 3}, () => entre(r, 1, 12)), a = suma(X.map((x, i) => x * Y[i])), b = suma(X.map(x => x * x)); return numr(a / b, 0.01, [X.map((x, i) => `(${x}, ${Y[i]})`).join('; ')], [a, b, num2(R2(a / b))], {X, Y}); },
    cuadrado: r => { const a = entre(r, 1, 9), b = entre(r, 1, 4), v = a * a * 10 ** (2 * b); return numr(v, 0.5, [a * 10 ** b], [a * 10 ** b, v], {a, b}); },
    residuo: r => { const q = [entre(r, 1, 12), entre(r, 1, 12)], e = entre(r, 1, 9), t = q[0] ** 2 + q[1] ** 2 + e * e; return numr(e, 0.02, [t, q[0], q[1]], [t, q[0], q[1], e], {q, e}); },
    dichos: r => vfDe(r, LABS.ajuste.op.dichos)
  },
  condic: {
    pre: r => { const O = LABS.condic.op, k = elige(r, [500, 1000, 2000, 5000]); return {tipo: 'om', ...om(r, O.mucho, [O.uno, O.nada, O.error]), a: [k], solA: [k], clave: [O.mucho], data: {k, z: r()}}; },
    cifras: r => { const s = elige(r, [[16, _('doble precisión', 'double precision', 'dupla precisão')], [7, _('simple precisión', 'single precision', 'precisão simples')]]), k = entre(r, 1, s[0] - 2); return numr(s[0] - k, 0.01, [s[1], s[0], e10(k)], [s[0], k, s[0] - k], {s: s[0], k}); },
    cota: r => { const k = entre(r, 2, 80), e = entre(r, 1, 20) / 10; return numr(k * e, 0.02, [k, num2(e)], [k, num2(e), num2(R2(k * e))], {k, e}); },
    diago: r => { const L = eligeN(r, [0.1, 0.2, 0.5, 1, 2, 4, 5, 8, 10, 20, 50], 3), A = L.map(v => v * elige(r, [-1, 1])), a = Math.max(...L), b = Math.min(...L); return numr(a / b, 0.02, [une(A.map(num2), '; ')], [num2(a), num2(b), num2(R2(a / b))], {A}); },
    dichos: r => vfDe(r, LABS.condic.op.dichos)
  },
  disp: {
    pre: r => { const O = LABS.disp.op, n = entre(r, 100, 900, 100); return {tipo: 'om', ...om(r, O.llena, [O.ceros, O.menos, O.diag]), a: [n], solA: [n], clave: [O.llena], data: {n}}; },
    memoria: r => { const n = entre(r, 5, 200) * 1000, v = 8 * n * n / 1e9; return numr(v, 0.01 + 0.002 * v, [n], [n, num2(R2(v))], {n}); },
    vacia: r => { const n = entre(r, 1, 50) * 1000, k = entre(r, 2, 20), v = 100 * k / n; return numr(v, 0.0006 + 0.02 * v, [n, k], [k, n, fx(v, 3)], {n, k}); },
    bloques: r => { const [a, b, c, d, e, f] = eligeN(r, [2, 3, 4, 5, 6, 7, 8, 9], 6), O = LABS.disp.op, q = (x, y) => `${x} × ${y}`; return {tipo: 'om', ...om(r, q(a, f), [q(b, e), q(c, f), q(a, d)]), a: [q(a, c), q(a, d), q(b, c), q(b, d), q(c, e), q(c, f), q(d, e), q(d, f)], solA: [q(a, c), q(c, f), q(a, d), q(d, f), q(a, f)], data: {a, b, c, d, e, f}}; },
    dichos: r => vfDe(r, LABS.disp.op.dichos)
  },
  rank: {
    pre: r => { const O = LABS.rank.op, n = entre(r, 50, 300, 10); return {tipo: 'om', ...om(r, O.fija, [O.crece, O.cero, O.salta]), a: [n], solA: [n], clave: [O.fija], data: {n}}; },
    propio: r => { const a = entre(r, -4, 6), b = entre(r, 1, 6), c = entre(r, 1, 4), l1 = a + b, l2 = a - c; /* (x−l1)(x−l2) con la primera entrada a */ return numr(l1, 0.01, [], [l1 + l2, l1 * l2, l1, l2], {a, l1, l2, cod: pone([[a, b], [c, a + b - c]])}); },
    elevada: r => { const a = entre(r, 2, 3), b = elige(r, [-1, 1, 2]), k = entre(r, 3, 6), c = entre(r, 1, 3), d = entre(r, 1, 3), v = c * a ** k + d * b ** k; return numr(v, 0.01, [a, b, c, d, k], [c, a, k, d, b, v], {a, b, c, d, k}); },
    pasos: r => { const q = elige(r, [0.5, 0.6, 0.7, 0.8, 0.85, 0.9, 0.95]), e = entre(r, 2, 6), x = -e / Math.log10(q); if (Math.abs(x - Math.round(x)) < 1e-6) return GEN.rank.pasos(r); return numr(Math.ceil(x), 0.01, [num2(q), e10(-e)], [e, num2(q), fx(x, 1), Math.ceil(x)], {q, e}); },
    reparte: r => { const n = entre(r, 4, 10), k = entre(r, 1, 5), p = entre(r, 5, 40) / 100, a = 0.85, v = a * p / k + (1 - a) / n; return numr(v, 0.0011, [n, num2(a), num2(p), k], [num2(a), num2(p), k, num2(0.15), n, fx(v, 4)], {n, k, p}); }
  }
};
