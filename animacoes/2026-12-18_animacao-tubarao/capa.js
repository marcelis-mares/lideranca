// Capa 9:16 no formato da "No caixa, aos 13 anos": título amarelo de contorno grosso em cima, personagem no meio.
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

const titulo = (txt, y, tam) => `<text x="540" y="${y}" text-anchor="middle" font-family="Brico" font-weight="800" font-size="${tam}" fill="#F4C543" stroke="#140d14" stroke-width="${tam * .2}" stroke-linejoin="round" paint-order="stroke" letter-spacing="-2">${txt}</text>`;
window.HISTORIA = { titulo: 'capa', planos: [{ nome: 'capa', dur: 1, tremor: 6, desenha: t =>
  fundo('#b3234a', '#4a1240') + Array.from({ length: 14 }, (_, k) => grupo(chapa('M0,0 L-110,-1800 L110,-1800Z', '#d8405e', .35), { x: 540, y: 1150, g: k * 26 })).join('') +
  luz(540, 1000, 600, '#ff8a3c', .35) +
  grupo(blusa(), { x: 540, y: 900, e: .72 }) + grupo(marcelis({ bravo: .45, olhar: .9, olharY: .6 }), { x: 540, y: 950, e: .72 }) +
  forma('M-100,1290 C200,1240 400,1330 600,1290 C800,1250 1000,1320 1200,1280 L1200,2100 L-100,2100Z', '#0f4a6e', 12) +
  chapa('M-100,1330 C200,1290 400,1370 600,1330 C800,1290 1000,1360 1200,1320 L1200,1360 C1000,1400 800,1330 600,1370 C400,1410 200,1330 -100,1370Z', '#15A5A8', .8) +
  grupo(tubarao(.4, { boca: .9 }), { x: 520, y: 1520, e: .82, g: -3 }) +
  titulo('TUBARÃO', 455, 190) + titulo('MATA GENTE', 615, 150)
}] };
