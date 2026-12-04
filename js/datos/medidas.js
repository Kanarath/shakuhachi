// Medidas de un 1.8 (Re). Distancias en mm desde el PIE al centro de cada agujero.
// Orden: [1, 2, 3, 4, 5 (pulgar, detrás)].
export const BAMBU = { largo: 545, agujeros: [121, 175.5, 227.5, 283.5, 319.5], diametros: [11, 11, 10, 11, 11] };
export const PVC = { largo: 542, agujeros: [117.5, 169.6, 216.1, 278.2, 311.2], diametros: [9.5, 9.5, 9.5, 9.5, 9.5] };
export const desdeArriba = (m) => m.agujeros.map((d) => Math.round((m.largo - d) * 10) / 10);
