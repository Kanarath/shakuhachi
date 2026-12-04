// Melodías de dominio público. Notación compacta: nota + duración, «|» separa compases, «,» = respiración sugerida.
// Duraciones: b blanca(2) · n negra(1) · c corchea(½) · s semicorchea(¼) · «.» puntillo. «-» = silencio.
const DUR = { b: 2, n: 1, c: 0.5, s: 0.25 };

export function leer(texto) {
  return texto.split('|').map((compas) => compas.trim().split(/\s+/).map((t) => {
    const m = t.match(/^(-|[A-G][#b]?\d)([bncs])(\.)?(,)?$/);
    if (!m) throw new Error(`nota mal escrita: ${t}`);
    return [m[1] === '-' ? null : m[1], DUR[m[2]] * (m[3] ? 1.5 : 1), m[4] ? 'respira' : ''];
  }));
}

const pieza = (id, nivel, titulo, jp, compas, bpm, info, fuente, texto) => {
  const compases = leer(texto);
  return { id, nivel, titulo, jp, compas, bpm, info, fuente, compases, notas: compases.flat() };
};
const wiki = (t, url) => `Melodía de <a href="${url}" target="_blank" rel="noopener noreferrer">${t}</a> (CC BY-SA). Transposición y respiraciones de esta guía.`;

export const PIEZAS = [
  pieza('kagome', 1, 'Kagome Kagome', 'かごめかごめ', 2, 66, 'Canción infantil tradicional. Solo ロ ツ レ チ, sin meri: ideal para la primera pieza.',
    wiki('ja.wikipedia', 'https://ja.wikipedia.org/wiki/かごめかごめ'),
    'G4n G4c A4c | G4c G4c G4c -c, | G4c G4s G4s G4c F4s F4s | G4c G4s F4s D4c -c, | G4c F4c G4c F4c | G4c G4s F4s D4c -c, | G4c G4c G4c A4c | G4c G4c G4c -c, | G4c F4s F4s G4c F4s F4s | G4c G4s F4s D4c -c, | G4s G4s G4s G4s G4c A4c | G4c. F4s G4c -c'),
  pieza('soran', 2, 'Sōran Bushi', 'ソーラン節', 2, 76, 'Canción de pescadores de Hokkaidō (min’yō). Enérgica, entra en la octava kan.',
    wiki('ja.wikipedia', 'https://ja.wikipedia.org/wiki/ソーラン節'),
    'C5n D5c F5c | A5n G5c F5c | A5n G5c F5c | G5n F5c C5c, | D5n F5c C5c | D5n D5n | D5n D5n, | -c G5c A5c A5c | G5c A5c A5c A5c | G5c A5c A5c A5c | G5c G5c F5c D5c, | -c A4c C5c A4c | C5c D5c G5c F5c | F5n G5c A5c | F5c G5s F5s D5c C5c | D5n C5c C5c, | D5c F5c A5n | A5n. C6c | G5c F5n C5c | D5n D5n | D5n D5n, | D5c D5c D5c. D5s | D5c D5c D5n'),
  pieza('haru', 2, 'Haru no Ogawa', '春の小川', 4, 80, '«El arroyo de primavera» (1912), melodía atribuida a Okano Teiichi. Todo en negras.',
    wiki('ja.wikipedia', 'https://ja.wikipedia.org/wiki/春の小川'),
    'A4n C5n D5n C5n | A4n C5n F5n F5n, | D5n D5n C5n A4n | F4n G4n A4n -n, | A4n C5n D5n C5n | A4n C5n F5n F5n, | D5n D5n C5n A4n | G4n A4n F4n -n, | G4n A4n G4n C5n | D5n D5n C5n D5n, | F5n F5n E5n D5n | C5n C5n A4n -n, | A4n C5n D5n C5n | A4n C5n F5n F5n, | D5n D5n C5n A4n | G4n A4n F4n -n'),
  pieza('sakura', 3, 'Sakura Sakura', 'さくらさくら', 4, 66, 'Anónima de finales de Edo. Estrena los meri: ツメ y ウ.',
    wiki('ja.wikisource', 'https://ja.wikisource.org/wiki/さくらさくら'),
    'C5n C5n D5b, | C5n C5n D5b, | C5n D5n Eb5n D5n | C5n D5c C5c Ab4b, | G4n Eb4n G4n Ab4n | G4n G4c Eb4c D4b, | C5n D5n Eb5n D5n | C5n D5c C5c Ab4b, | G4n Eb4n G4n Ab4n | G4n G4c Eb4c D4b, | C5n C5n D5b, | C5n C5n D5b, | G4n Ab4n D5c C5c Ab4n | G4b -b'),
  pieza('edo', 3, 'Edo Komoriuta', '江戸子守唄', 4, 60, 'Nana de Edo. Mucho リメ: trabaja el meri despacio.',
    wiki('ja.wikipedia', 'https://ja.wikipedia.org/wiki/江戸子守唄'),
    'Bb4n. Bb4c Bb4n A4n | Bb4c Bb4c D5c Bb4c A4b, | -c F4c A4c Bb4c D5c Bb4c D5n | A4b. -n, | D4n. D4c E4n D4c E4c | -c F4c A4n Bb4n A4n, | -c D4c E4n F4n D4n | E4b. -n'),
  pieza('kojo', 4, 'Kōjō no Tsuki', '荒城の月', 4, 66, '«La luna sobre el castillo en ruinas», melodía original de Taki Rentarō (1901).',
    wiki('ja.wikisource', 'https://ja.wikisource.org/wiki/荒城の月'),
    'A4c A4c D5c E5c F5c E5c D5n | Bb4c Bb4c A4c Ab4c A4n -n, | A4c A4c D5c E5c F5c E5c D5n | Bb4c G4c A4c. A4s D4n -n, | F4c F4c E4c D4c Bb4c. Bb4s A4n | G4c A4c Bb4c. Bb4s A4n -n, | A4c A4c D5c E5c F5c E5c D5n | Bb4c G4c A4c. A4s D4n -n'),
  pieza('furusato', 4, 'Furusato', '故郷', 3, 80, '«Mi pueblo» (1914), de Okano Teiichi. Compás de tres y saltos entre registros.',
    wiki('ja.wikipedia', 'https://ja.wikipedia.org/wiki/故郷_(唱歌)'),
    'G4n G4n G4n | A4n. B4c A4n | B4n B4n C5n | D5b -n, | C5n D5n E5n | B4n. C5c B4n | A4n A4n F#4n | G4b -n, | A4c G4c A4n D4n | G4c A4c B4n B4n | C5c B4c C5n. E5c | D5c C5c B4n -n, | D5n D5n D5n | G4n. A4c B4n | C5n C5n A4n | G4b -n'),
];
