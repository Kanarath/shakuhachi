// Digitaciones del 1.8. Agujeros en orden [5 (pulgar), 4, 3, 2, 1]: 0 tapado · 0.5 medio · 1 abierto.
// Cotejadas con las tablas de Nyokai-An (Kinko), European Shakuhachi Society y Neptune (Tozan): ver Fuentes.
const n = (id, midi, registro, romaji, kinko, tozan, agujeros, extra = {}) => ({
  id, midi, registro, romaji, kinko, tozan, agujeros,
  // marcas de altura: k = Kinko, t = Tozan; peque = en Tozan el signo se escribe pequeño
  marcaK: extra.k ?? '', marcaT: extra.t ?? '', peque: !!extra.peque,
  agujerosT: extra.agujerosT ?? null, cabeza: extra.cabeza ?? '', nota: extra.nota ?? '', alternativa: !!extra.alt,
});
const MERI = 'cabeza: meri';
const CHU = 'cabeza: chū-meri';

export const NOTAS_SHAKU = [
  // 乙 otsu
  n('C4', 60, 1, 'ro dai-meri', 'ロ', 'ロ', [0, 0, 0, 0, 0], { k: '大メ', t: 'メ', cabeza: 'cabeza: dai-meri' }),
  n('C#4', 61, 1, 'ro chū-meri', 'ロ', 'ロ', [0, 0, 0, 0, 0], { k: '中メ', peque: true, cabeza: MERI }),
  n('D4', 62, 1, 'ro', 'ロ', 'ロ', [0, 0, 0, 0, 0]),
  n('Eb4', 63, 1, 'tsu meri', 'ツ', 'ツ', [0, 0, 0, 0, 0.5], { k: 'メ', peque: true, cabeza: MERI }),
  n('E4', 64, 1, 'tsu chū-meri', 'ツ', 'ツ', [0, 0, 0, 0, 0.5], { k: '中メ', t: 'メ', cabeza: CHU }),
  n('F4', 65, 1, 'tsu', 'ツ', 'ツ', [0, 0, 0, 0, 1]),
  n('F#4', 66, 1, 're chū-meri', 'レ', 'レ', [0, 0, 0, 0.5, 1], { k: '中メ', peque: true, cabeza: CHU }),
  n('G4', 67, 1, 're', 'レ', 'レ', [0, 0, 0, 1, 1]),
  n('Ab4', 68, 1, 'u / chi meri', 'ウ', 'チ', [0, 0, 0.5, 0, 1], { peque: true, agujerosT: [0, 0, 0.5, 1, 1], cabeza: MERI, nota: 'las tablas no coinciden en ウ' }),
  n('A4', 69, 1, 'chi', 'チ', 'チ', [0, 0, 1, 1, 1]),
  n('Bb4', 70, 1, 'ri / ha meri', 'リ', 'ハ', [0, 0.5, 1, 0, 0], { k: 'メ', peque: true, cabeza: MERI }),
  n('B4', 71, 1, 'ri / ha chū-meri', 'リ', 'ハ', [0, 0.5, 1, 0, 0], { k: '中メ', t: 'メ', cabeza: CHU }),
  n('C5', 72, 1, 'ri / ha', 'リ', 'ハ', [0, 1, 1, 0, 0]),
  // 甲 kan
  n('C#5', 73, 2, 'ro chū-meri', 'ロ', 'ロ', [0, 0, 0, 0, 0], { k: '中メ', peque: true, cabeza: MERI }),
  n('D5', 74, 2, 'ro kan', 'ロ', 'ロ', [0, 0, 0, 0, 0]),
  n('D5i', 74, 2, 'i (go no hi)', 'イ', 'ヒ', [1, 1, 1, 0, 0], { alt: true, nota: 'alternativa' }),
  n('Eb5', 75, 2, 'tsu meri', 'ツ', 'ツ', [0, 0, 0, 0, 0.5], { k: 'メ', peque: true, cabeza: MERI }),
  n('Eb5k', 75, 2, 'ro kari', 'ロ', 'ロ', [1, 1, 0, 0, 0], { k: 'カ', t: 'カ', alt: true, cabeza: 'cabeza: kari', nota: 'alternativa potente' }),
  n('E5', 76, 2, 'tsu chū-meri', 'ツ', 'ツ', [0, 0, 0, 0, 0.5], { k: '中メ', t: 'メ', cabeza: CHU }),
  n('F5', 77, 2, 'tsu', 'ツ', 'ツ', [0, 0, 0, 0, 1]),
  n('F#5', 78, 2, 're chū-meri', 'レ', 'レ', [0, 0, 0, 0.5, 1], { k: '中メ', peque: true, cabeza: CHU }),
  n('G5', 79, 2, 're', 'レ', 'レ', [0, 0, 0, 1, 1]),
  n('Ab5', 80, 2, 'chi meri', 'チ', 'チ', [0, 0, 0.5, 1, 1], { k: 'メ', peque: true, cabeza: MERI }),
  n('A5', 81, 2, 'chi', 'チ', 'チ', [0, 0, 1, 1, 1]),
  n('Bb5', 82, 2, 'hi / ha meri', 'ヒ', 'ハ', [0, 0.5, 1, 0, 0], { k: 'メ', peque: true, cabeza: MERI }),
  n('B5', 83, 2, 'hi / ha chū-meri', 'ヒ', 'ハ', [0, 0.5, 1, 0, 0], { k: '中メ', t: 'メ', cabeza: CHU }),
  n('C6', 84, 2, 'hi / ha', 'ヒ', 'ハ', [0, 1, 1, 0, 0]),
  // 大甲 daikan
  n('D6', 86, 3, 'go no ha / pi', 'ハ', 'ピ', [1, 0, 0, 0, 0], { k: '五', agujerosT: [0.5, 0, 0, 0, 0], nota: 'varía según la flauta' }),
  n('Eb6', 87, 3, 'ha / ta', 'ハ', 'タ', [1, 1, 0, 1, 0], { k: '二四五', agujerosT: [0.5, 0, 0, 1, 1], nota: 'varía según la flauta' }),
  n('E6', 88, 3, 'shi no ha', 'ハ', '四', [1, 0, 1, 1, 0], { k: '四', agujerosT: [0.5, 0, 1, 1, 1], nota: 'las tablas discrepan: prueba' }),
];

const indice = new Map(NOTAS_SHAKU.map((x) => [x.id, x]));
export const porId = (id) => indice.get(id);
