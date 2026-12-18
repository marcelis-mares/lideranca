// História 2 da série "histórias minhas": Tubarão mata gente, a origem do Poder dos Dados. E5.
// Fonte: fala da Marcelis na mentoria O Poder dos Dados, Turma Extraordinários, 14/09/2026 (transcrição Tactiq),
// registrada como H4 no plano-conteudo-falas-marcelis. Frases novas, que ela não disse, estão marcadas com NOVA.
const P = { mar: '#0b2a4a', fundo: '#071a33', roxo: '#3b2a6b', azul: '#0f2d4a', turquesa: '#15A5A8', areia: '#FEEAD4', laranja: '#E26220', carmim: '#b3234a' };
// papel fixo das cores: laranja = a Marcelis e a luz dela; cinza azulado = o tubarão; turquesa = dados
const MA = { pele: '#d99878', sombra: '#8e4566', cabelo: '#24121c', brilho: '#5a2c40', penteado: 'cacho', iris: '#4a2a1c', labio: '#b3234a', palpebra: '#7d3a5c', queixo: 40, mandibula: 118, testa: 168, sobrancelha: 20 };
const TUB = { corpo: '#62769a', sombra: '#2f3a68', barriga: '#e4e0ee' };
const pisca = (t, q) => t > q && t < q + .17 ? .05 : 1;

// cabelo cacheado: nuvem de cachos atrás e franja de cachos na frente
function cachos(frente) {
  let s = '';
  if (!frente) {
    for (let k = 0; k < 17; k++) {
      const a = Math.PI * (1.08 + k / 16 * .84) - Math.PI * .04, r = 250 + 30 * sorte(k);
      const x = Math.cos(a) * r * 1.05, y = Math.sin(a) * r * 1.15 + 10;
      s += bola(x, y, 82 + 14 * sorte(k + 9), 86, MA.cabelo, 10);
    }
    for (const k of [-1, 1]) for (let j = 0; j < 4; j++) s += bola(k * (205 + 18 * j), 90 + j * 70, 78, 82, MA.cabelo, 10);
    for (let k = 0; k < 14; k++) { const x = -260 + k * 40, y = -280 + 60 * sorte(k + 3) + Math.abs(x) * .3; s += pincel([[x - 20, y + 10], [x, y - 14], [x + 22, y + 6]], 9, MA.brilho); }
  } else {
    for (let k = 0; k < 7; k++) { const x = -170 + k * 57, y = -238 - 24 * Math.sin(k / 6 * Math.PI); s += bola(x, y, 52, 46, MA.cabelo, 9) + pincel([[x - 22, y + 4], [x, y - 18], [x + 20, y]], 8, MA.brilho); }
  }
  return s;
}
const marcelis = (o = {}) => cachos(false) + rosto({ ...MA, penteado: 'nenhum', ...o }) + cachos(true);
function blusa() {
  return forma('M-90,250 L-80,410 L80,410 L90,250Z', MA.pele, 10) + chapa('M-86,262 L84,262 L66,350 L-20,322Z', MA.sombra, .9) +
    forma('M-80,392 C-240,420 -390,470 -440,650 L-520,1300 L520,1300 L440,650 C390,470 240,420 80,392 C60,460 -60,460 -80,392Z', P.laranja, 12) +
    chapa('M-80,392 C-240,420 -390,470 -440,650 L-520,1300 L-230,1300 L-190,640 L-60,450Z', '#9c3418', .8) +
    pincel([[-60, 470], [0, 492], [60, 470]], 8) + pincel([[270, 560], [330, 760], [350, 1100]], 9) + pincel([[-300, 600], [-330, 900]], 8);
}
// tubarão de lado, olhando para a direita, centro em 0,0, uns 1100 de comprimento
function tubarao(t, { boca = 0, rabo = 1 } = {}) {
  const r = 14 * onda(t, 1.4) * rabo;
  const c = 'M-460,0 C-300,-140 150,-180 380,-70 C440,-40 478,-6 470,18 C410,72 200,112 -100,84 C-270,64 -390,40 -460,0Z';
  return forma(`M-430,4 L-${610},${-190 + r} L-560,${4 + r * .3} L-${600},${160 + r}Z`, TUB.corpo, 11) +
    forma('M-70,-142 C-30,-250 20,-320 60,-350 C60,-260 90,-180 130,-128Z', TUB.corpo, 11) + chapa('M-70,-142 C-30,-250 20,-320 60,-350 C40,-260 30,-180 20,-140Z', TUB.sombra, .8) +
    forma(c, TUB.corpo, 12) +
    recorte(c, chapa('M-470,30 C-250,60 150,100 480,10 L480,200 L-470,200Z', TUB.barriga) + chapa('M-470,-200 L480,-200 L480,-80 C200,-150 -200,-120 -470,-20Z', TUB.sombra, .7)) +
    `<path d="${c}" fill="none" stroke="${TINTA}" stroke-width="12"/>` +
    forma('M90,70 C60,140 30,200 -10,240 C80,210 170,140 210,80Z', TUB.corpo, 10) +
    [140, 172, 204].map(x => pincel([[x, -60], [x - 12, 0], [x - 4, 50]], 8)).join('') +
    bola(330, -46, 22, 22, TINTA, 0) + bola(336, -52, 7, 7, '#fff', 0) +
    (boca > .05 ? forma(`M300,36 Q400,${40 + 60 * boca} 466,${20 + 30 * boca} Q400,${36 + 10 * boca} 300,36Z`, '#3a0f22', 7) +
      [0, 1, 2, 3].map(k => forma(`M${320 + k * 36},${40 + 4 * k} l14,${18 * boca} l14,${-18 * boca}Z`, '#fff', 4)).join('') : pincel([[300, 36], [390, 44], [466, 20]], 10));
}
const peixe = (x, y, e, cor, g = 0, t = 0) => grupo(forma(`M-34,0 L-70,${-26 + 6 * onda(t, 3)} L-64,0 L-70,${26 + 6 * onda(t, 3)}Z`, cor, 6) + bola(0, 0, 46, 26, cor, 7) + bola(20, -6, 6, 6, TINTA, 0), { x, y, e, g });
const mar = t => fundo('#14507a', P.fundo) + [0, 1, 2, 3, 4].map(k => grupo(chapa('M-60,0 L60,0 L240,2200 L-240,2200Z', '#9fe3e0', .09), { x: 120 + k * 220 + 30 * onda(t, .2, k * .3), y: -200, g: -12 + k * 4 })).join('') +
  Array.from({ length: 16 }, (_, k) => bola((sorte(k) * 1080 + 10 * onda(t, .5, k)) % 1080, (1900 - ((sorte(k + 30) * 1900 + t * 140) % 2100)), 6 + 8 * sorte(k + 5), 6 + 8 * sorte(k + 5), 'none', 4)).join('');
const gente = (x, y, e, cor = '#1b1440') => grupo(forma('M-90,140 C-90,40 -50,10 0,10 C50,10 90,40 90,140Z', cor, 8) + bola(0, -40, 46, 52, cor, 8), { x, y, e });
const palco = t => fundo('#2a1650', '#120a30') + chapa('M380,-200 L700,-200 L1000,1300 L80,1300Z', '#ffcf8a', .14 + .02 * onda(t, 2)) + luz(540, 300, 700, '#ff8a3c', .35) +
  forma('M-100,1180 L1180,1180 L1180,2100 L-100,2100Z', '#3b2a6b', 12) + chapa('M80,1180 L1000,1180 L1100,1300 L-20,1300Z', '#ffcf8a', .25);
const papel = () => fundo('#4a2230', '#2a1226') + chapa('M150,320 L1030,270 L1120,1860 L230,1900Z', '#12061a', .6) + forma('M90,270 L970,220 L1040,1780 L150,1830Z', P.areia, 12) + chapa('M90,270 L420,250 L300,1822 L150,1830Z', '#c98fa0', .35);
const pena = (x, y, g = 0) => grupo(forma('M0,0 L34,-60 L52,-46Z', '#3a1d2a', 7) + forma('M40,-58 C120,-260 260,-460 430,-600 C420,-420 300,-200 60,-40Z', '#f3e4d8', 10) + pincel([[46, -52], [200, -260], [420, -580]], 9), { x, y, g });
const livro = (x, y, w, cor, g = 0) => grupo(forma(`M${-w / 2},-44 L${w / 2},-44 L${w / 2},44 L${-w / 2},44Z`, cor, 10) + chapa(`M${-w / 2 + 14},-30 L${w / 2 - 14},-30 L${w / 2 - 14},-20 L${-w / 2 + 14},-20Z`, P.areia, .8) + forma(`M${w / 2 - 6},-34 L${w / 2 + 20},-28 L${w / 2 + 20},40 L${w / 2 - 6},36Z`, P.areia, 7), { x, y, g });

window.HISTORIA = {
  titulo: 'Tubarão mata gente', legenda: '#F4C543', destaque: '#FF8A4C',
  som: { tom: 98, fortes: [3, 4, 9], risco: [[23.4, 2.4]] },
  planos: [
    { nome: 'close extremo', dur: 2.6, camera: { de: 1, ate: 1.1 }, legendas: [[0, 1.1, 'Eu queria'], [1.1, 2.6, '{liderar}.']], tremor: 15,
      desenha: t => fundo('#5c2a62', '#2a1650') + luz(1100, 600, 900, '#ff8a3c', .55) +
        grupo(marcelis({ abre: entra(t, .1, .3) * pisca(t, 1.9), bravo: .3 * entra(t, 1.1, .3), olhar: mix(-.7, 0, entra(t, 1, .25)) }), { x: 540, y: 600, e: 3.6 }) },

    { nome: 'plano aberto · palco', dur: 3.2, camera: { de: 1.12, ate: 1 }, legendas: [[0, 1.4, 'Engajar|pessoas.'], [1.4, 3.2, 'Inspirar um|{movimento}.']],
      desenha: t => {
        const b = 4 * onda(t, .45);
        let s = palco(t) + grupo(blusa(), { x: 540, y: 520 + b, e: .62 }) + grupo(marcelis({ sorriso: .5, bravo: -.3, abre: pisca(t, 2.4) }), { x: 540, y: 560 + b, e: .62 });
        for (let k = 0; k < 9; k++) s += gente(60 + k * 120 + 20 * sorte(k), 1330 + 50 * sorte(k + 4) - 10 * Math.abs(onda(t, 1.2, k * .2)) * entra(t, 1.4, .3), 1.05 + .2 * sorte(k + 8), k % 2 ? '#1b1440' : '#241a56');
        for (let k = 0; k < 7; k++) s += gente(110 + k * 150, 1560 + 40 * sorte(k + 20), 1.5, '#0e0a26');
        return s;
      } },

    { nome: 'detalhe · sombra', dur: 2.8, camera: { de: 1, ate: 1.12, y0: 0, y1: 40 }, legendas: [[0, 1.3, 'Só tinha'], [1.3, 2.8, 'um {problema}.']],
      desenha: t => {
        const u = entra(t, .9, 1.2);
        return fundo('#3a2a6e', '#1e1446') + luz(540, 1500, 1100, '#ff8a3c', .4) + [0, 1, 2, 3, 4, 5].map(k => pincel([[k * 220 - 40, -100], [k * 220 - 30, 2000]], 8, '#2a1d58')).join('') +
          grupo(chapa('M-300,1300 C-320,700 -200,420 0,400 C200,420 320,700 300,1300Z', '#140c30', .9) + chapa('M-140,420 C-220,200 -160,-40 0,-60 C160,-40 220,200 140,420Z', '#140c30', .9) +
            chapa(`M-60,${-40 - 380 * u} C-20,${-40 - 300 * u} 60,${-30 - 120 * u} 150,-20 L-150,-20Z`, '#140c30', .95), { x: 540, y: 860, e: 1.3 }) +
          grupo(blusa(), { x: 760, y: 1150, e: .9 }) + grupo(marcelis({ olhar: -1, abre: pisca(t, .6) * mix(1, 1.2, u), bravo: -.2 }), { x: 760, y: 1210, e: .9, ex: -.9 });
      } },

    { nome: 'close extremo · olho', dur: 2.6, flash: true, camera: { de: 1.25, ate: 1, x0: -40, x1: 0 }, legendas: [[0, 1.1, 'O meu perfil'], [1.1, 2.6, 'é {tubarão}.']], tremor: 15,
      desenha: t => mar(t) + grupo(tubarao(t, { rabo: .3 }), { x: -340, y: 1050, e: 2.6, g: -4 + 2 * onda(t, .5) }) },

    { nome: 'plano aberto · cardume', dur: 3.2, camera: { de: 1, ate: 1.06 }, legendas: [[0, 1.2, 'E tubarão'], [1.2, 3.2, '{mata gente}.']], tremor: 15,
      desenha: t => {
        const x = mix(-700, 1700, t / 3.2), fogem = k => entra(t, .6 + k * .05, .7);
        let s = mar(t);
        for (let k = 0; k < 14; k++) {
          const px = 200 + (k % 5) * 170 + 40 * sorte(k), py = 520 + Math.floor(k / 5) * 170 + 60 * sorte(k + 2), sobe = k % 2 ? -1 : 1;
          s += peixe(px + 260 * fogem(k), py + sobe * 420 * fogem(k), .95, k % 3 ? '#f4c543' : P.areia, sobe * -35 * fogem(k), t + k);
        }
        return s + grupo(tubarao(t, { boca: entra(t, 1, .4) }), { x, y: 880, e: .95 });
      } },

    { nome: 'close', dur: 3.2, camera: { de: 1.08, ate: 1, x0: 20, x1: -10 }, legendas: [[0, 1.3, 'Eu sou|{racional}.'], [1.3, 3.2, 'Fui estudar|o {comportamento}|humano.']],
      desenha: t => {
        const b = 4 * onda(t, .4);
        return fundo(P.azul, P.fundo) + luz(980, 700, 800, '#ff8a3c', .5) + grupo(blusa(), { x: 540, y: 560 + b, e: 1.45 }) +
          grupo(marcelis({ abre: pisca(t, 2.1), olhar: mix(0, .8, entra(t, 1.3, .25)), olharY: .3 * entra(t, 1.3, .25), bravo: .15 }), { x: 540, y: 620 + b, e: 1.45 });
      } },

    { nome: 'detalhe · livros', dur: 2.8, camera: { de: 1, ate: 1.1 }, legendas: [[0, 1.3, 'Mas faltava'], [1.3, 2.8, '{consistência}.']],
      desenha: t => {
        let s = fundo('#3b1f44', '#1c0f2c') + luz(540, 700, 800, '#ff8a3c', .45) + forma('M-100,1180 L1180,1180 L1180,2100 L-100,2100Z', '#5a3020', 12);
        const cores = [P.carmim, P.azul, P.laranja, P.roxo, '#7a4a2a', P.carmim, P.azul, P.laranja];
        cores.forEach((c, k) => {
          const cai = entra(t, k * .13, .22), y = 1120 - k * 92;
          s += livro(540 + 30 * sorte(k) - 15, mix(-200, y, cai), 360 + 80 * sorte(k + 1), c, (sorte(k + 3) - .5) * 8 + (1 - cai) * 20);
        });
        return s + Array.from({ length: 10 }, (_, k) => bola(200 + sorte(k) * 680, 1160 - ((t * 120 + sorte(k + 7) * 600) % 700), 5, 5, '#ffcf8a', 0)).join('');
      } },

    { nome: 'detalhe · gente vira dado', dur: 3.6, flash: true, camera: { de: 1.06, ate: 1 }, legendas: [[0, 1.6, 'Então fui estudar|pessoas'], [1.6, 3.6, 'com {métricas}|e {dados}.']],
      desenha: t => {
        const pts = [[250, 1220], [360, 1060], [470, 1120], [580, 900], [690, 960], [800, 720], [880, 620]];
        let s = papel() + pincel([[200, 1300], [200, 560]], 10) + pincel([[200, 1300], [940, 1300]], 10);
        pts.forEach(([x, y], k) => {
          const vira = entra(t, .5 + k * .16, .25);
          s += grupo(gente(0, 0, .55, '#3a1d2a'), { x, y: y - 40, op: 1 - vira }) + bola(x, y, 26 * vira, 26 * vira, P.turquesa, 8 * vira);
        });
        const n = Math.floor(lim((t - 1.4) / 1.6) * (pts.length - 1) * 10) / 10;
        const linha = []; for (let k = 0; k <= n; k += .1) { const i = Math.min(Math.floor(k), pts.length - 2), f = k - i; linha.push([mix(pts[i][0], pts[i + 1][0], f), mix(pts[i][1], pts[i + 1][1], f)]); }
        if (linha.length > 1) s += pincel(linha, 16, P.turquesa, 'inicio');
        const e = linha[linha.length - 1] || pts[0];
        return s + pena(e[0] + 10 + 8 * onda(t, 5), e[1] + 10 + 12 * onda(t, 4.2), 2 * onda(t, 3));
      } },

    { nome: 'plano aberto · junto', dur: 3.4, camera: { de: 1.1, ate: 1 }, legendas: [[0, 1.4, 'O tubarão'], [1.4, 3.4, 'aprendeu a {ler}|o cardume.']],
      desenha: t => {
        let s = mar(t);
        const x = mix(400, 640, t / 3.4);
        s += grupo(tubarao(t, { rabo: .6 }), { x, y: 820 + 10 * onda(t, .4), e: .8, g: -3 });
        for (let k = 0; k < 12; k++) s += peixe(x - 340 + (k % 4) * 170 + 20 * onda(t, .8, k * .2), 1120 + Math.floor(k / 4) * 90 + 14 * onda(t, .6, k * .3), .7, k % 3 ? '#f4c543' : P.areia, -3, t + k);
        for (let k = 0; k < 5; k++) s += peixe(x + 100 + k * 90, 560 + 20 * onda(t, .7, k * .4), .6, '#f4c543', 0, t + k);
        return s;
      } },

    { nome: 'plano médio · palco', dur: 3.2, flash: true, camera: { de: 1, ate: 1.08 }, legendas: [[0, 1.2, 'Assim nasceu'], [1.2, 3.2, '{O Poder}|{dos Dados}.']],
      desenha: t => {
        const b = 4 * onda(t, .45), cres = k => entra(t, .2 + k * .15, .4);
        let s = palco(t) + forma('M160,140 L920,140 L920,680 L160,680Z', '#140c30', 10);
        [180, 260, 230, 340, 420].forEach((h, k) => { s += forma(`M${230 + k * 140},640 L${320 + k * 140},640 L${320 + k * 140},${640 - h * cres(k)} L${230 + k * 140},${640 - h * cres(k)}Z`, k === 4 ? '#1fc4c0' : P.turquesa, 8); });
        s += grupo(blusa(), { x: 540, y: 820 + b, e: .72 }) + grupo(marcelis({ sorriso: .7, bravo: -.4, abre: pisca(t, 2.2) }), { x: 540, y: 865 + b, e: .72 });
        for (let k = 0; k < 7; k++) s += gente(110 + k * 150, 1560 + 40 * sorte(k + 20), 1.5, '#0e0a26');
        return s;
      } },

    { nome: 'close final', dur: 4, camera: { de: 1, ate: 1.08 }, legendas: [[0, 1.8, 'Liderar é ler|{pessoas}'], [1.8, 4, 'antes de {cobrar}.']], assinatura: '@oxigenio.empresarial',
      desenha: t => {
        const b = 4 * onda(t, .4);
        return fundo(P.azul, P.fundo) + grupo(chapa('M-70,-142 C-30,-250 20,-320 60,-350 C60,-260 90,-180 130,-128Z', '#1c4a70', .9), { x: mix(1300, -200, t / 4), y: 560, e: 1.6 }) +
          luz(1000, 900, 900, '#ff8a3c', .45) + grupo(blusa(), { x: 540, y: 700 + b, e: 1.45 }) +
          grupo(marcelis({ sorriso: .6, bravo: -.4, abre: pisca(t, 2.6), olhar: mix(-.6, 0, entra(t, .4, .2)) }), { x: 540, y: 760 + b, e: 1.45 });
      } },
  ],
  folha: () => {
    const card = (corpo, vb = '-330 -380 660 820') => `<svg viewBox="${vb}" width="300" height="372" style="background:${P.roxo};border:4px solid ${TINTA}">${corpo}</svg>`;
    const cena = k => `<svg viewBox="0 0 1080 1920" width="225" height="400" style="border:4px solid ${TINTA}">${HISTORIA.planos[k].desenha(2, .6, 24)}</svg>`;
    return `<div style="width:1560px;padding:36px;background:${P.areia};font:800 30px Brico;color:${TINTA}">Elenco
      <div style="display:flex;gap:18px;margin:12px 0 26px">${card(blusa() + marcelis({}))}${card(blusa() + marcelis({ sorriso: .7, bravo: -.4 }))}${card(blusa() + marcelis({ bravo: .4, olhar: .8 }))}${card(tubarao(1, { boca: .9 }), '-650 -420 1160 840')}</div>
      <div style="display:flex;gap:40px"><div>Cenários<div style="display:flex;gap:16px;margin-top:12px">${[1, 4, 7].map(cena).join('')}</div></div>
      <div>Paleta<div style="display:grid;grid-template-columns:repeat(4,155px);gap:14px;margin-top:12px;font-size:20px">${Object.values(P).map(c => `<div><div style="background:${c};height:140px;border:4px solid ${TINTA}"></div>${c}</div>`).join('')}</div></div></div></div>`;
  }
};
