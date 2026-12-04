// Catálogo consultado el 4-12-2026. Cada enlace: [texto, url]. Marcas del texto:
//   ✔ página abierta y comprobada · sin marca: vista en un buscador, sin abrir
//   (categoría) o (búsqueda): no es la ficha de un producto concreto.
const T = ['bambu', 'pvc', 'madera'];
const BM = ['bambu', 'madera'];
const LM = 'https://www.leroymerlin.es/productos/';
const BD = 'https://www.bricodepot.es/';
const AZ = 'https://www.amazon.es/';
const MJ = 'https://www.mejiro-japan.com/en/product/';
const DC = 'https://www.dictum.com/en/';
const commons = (f, autor, lic) => ({
  img: `https://commons.wikimedia.org/wiki/Special:FilePath/${f}?width=480`,
  pagina: `https://commons.wikimedia.org/wiki/File:${f}`, autor, lic,
});
const h = (nivel, oficios, dibujo, nombre, uso, precio, enlaces, extra = {}) => ({ nivel, oficios, dibujo, nombre, uso, precio, enlaces, ...extra });

export const HERRAMIENTAS = [
  h('barato', T, 'berbiqui', 'Berbiquí de 4 mordazas', 'Taladro de brazo: mucho par y giro lento. Para agujeros de digitación y para los nudos.', '≈ 12–13 €',
    [['Leroy Merlin', LM + 'berbiqui-manual-10-de-4-mordazas-86278007.html'], ['Amazon · Orework', AZ + 'BERBIQUI-MANUAL-OREWORK-10-Mordazas/dp/B01MXOKFUM']],
    { foto: commons('Brace-manual-drill.jpg', 'Johan~commonswiki', 'CC BY-SA 3.0') }),
  h('barato', T, 'taladro', 'Taladro de manivela', 'El «taladro de pecho» pequeño. El más cómodo para los cinco agujeros.', '',
    [['Amazon · Stanley 0-03-105', AZ + 'Stanley-0-03-105-Taladro-pi%C3%B1%C3%B3n-simple/dp/B00004UDKT'], ['ManoMano · Stanley', 'https://www.manomano.es/p/stanley-0-03-105-taladro-de-mano-pin-simple-33614419'], ['Leroy Merlin · con 5 brocas', LM + 'taladro-manual-de-acero-al-carbono-con-manivela-llave-de-mandril-y-5-brocas-para-plastico-madera-joyeria-resina-y-tuercas-76893102.html']],
    { foto: commons('Millers_Falls_Hand_Drill.jpg', 'Drewparen', 'CC BY-SA 4.0') }),
  h('barato', T, 'broca', 'Brocas de 3 puntas (3–10 mm)', 'La punta central evita que la broca patine sobre el tubo redondo.', '≈ 8 €',
    [['Brico Depôt · 8 brocas', BD + 'juego-8-brocas-para-madera-3-puntas-universal-fit-3663602809517'], ['Leroy Merlin · Diager', LM + 'juego-de-8-brocas-diager-de-3-puntas-para-madera-917b-84577754.html']]),
  h('barato', BM, 'brocalarga', 'Brocas largas de 300 mm', 'Para atravesar nudos de bambú y abrir el taco entero.', '≈ 32 €',
    [['Amazon · 7 brocas largas', AZ + 'brocas-madera-herramientas-carpinter%C3%ADa-puntos/dp/B0CYXNBMN5']]),
  h('barato', T, 'pinvise', 'Mini taladro de mano (pin vise)', 'Para el agujero guía de 2–3 mm antes de la broca grande.', '',
    [['Amazon · con brocas', AZ + 'Linkstyle-Tornillo-precisi%C3%B3n-giratorias-Herramientas/dp/B07PJ71YF2']]),
  h('barato', T, 'escariador', 'Escariador cónico manual', 'Agranda un agujero poco a poco girándolo a mano: ideal para afinar.', '',
    [['ManoMano · mango en T', 'https://www.manomano.es/p/escariador-conico-escariador-de-machos-hexagonal-en-forma-de-t-escariador-manual-de-acero-45-herramienta-de-perforacion-con-mango-de-6-flautas-para-madera-y-plastico-5-16-mm-3-13-mm-94280811']]),
  h('barato', T, 'escofina', 'Escofinas: plana, media caña y redonda', 'Dar forma al utaguchi, al chaflán de barbilla y limpiar nudos.', '',
    [['Amazon · Presch (3)', AZ + 'Presch-Escofinas-Madera-3pcs-bolsa/dp/B0BMQHQRFP'], ['Brico Depôt · juego de 9', 'https://bricodepot.es/juego-limas-y-escofinas-9-unidades-magnusson-207691'], ['Leroy Merlin · escofina redonda (categoría)', LM + 'herramientas/herramientas-de-mano/limas-y-escofinas/escofina-redonda-p.html']],
    { foto: commons('Wood_rasp.jpg', 'Luigi Zanasi', 'CC BY-SA 2.0 CA') }),
  h('barato', T, 'lima', 'Limas de aguja', 'Retocar el filo y ajustar la forma de cada agujero.', '',
    [['Amazon · Preciva (12)', AZ + 'Escofinas-Preciva-peque%C3%B1as-incluye-Pl%C3%A1stico/dp/B0BXGCW14G']]),
  h('barato', T, 'ingletadora', 'Serrucho de costilla y caja de ingletes', 'Cortes rectos y el ángulo del utaguchi sin torcerse.', '',
    [['Leroy Merlin · Dexter', LM + 'herramientas/herramientas-de-mano/sierras-y-serruchos-manuales/caja-de-ingletes/serrucho-de-costilla-y-caja-de-ingletes-dexter-con-base-sobreelevada-82711878.html'], ['Brico Depôt · ingletadora', BD + 'kit-ingletadora-manual-3700863690024']]),
  h('barato', T, 'cuchillo', 'Cuchillo de talla', 'Rebabas, filo del utaguchi y bordes de los agujeros.', '',
    [['Amazon (búsqueda)', AZ + 's?k=cuchillo+manualidades+precision']]),
  h('barato', T, 'punzon', 'Punzón o lezna', 'Marcar el centro de cada agujero para que la broca no resbale.', '',
    [['Amazon (búsqueda)', AZ + 's?k=punzon+marcar+lezna'], ['Brico Depôt (categoría)', 'https://bricodepot.es/herramientas-ferreteria/herramientas-manuales/herramientas-de-corte/formones-punzones']]),
  h('barato', T, 'calibre', 'Calibre y flexómetro', 'Medir diámetros, pared y la posición de los agujeros al milímetro.', '',
    [['Leroy Merlin · calibre 150 mm', LM + 'ks-tools-calibre-de-bolsillo-pie-de-rey-0-150-mm-300-0510-82694028.html'], ['Brico Depôt (categoría)', 'https://bricodepot.es/herramientas-ferreteria/herramientas-manuales/medicion-sujeccion']]),
  h('barato', T, 'sargento', 'Sargentos', 'Sujetar la pieza. Imprescindibles para encolar las dos mitades de madera.', '',
    [['Leroy Merlin (categoría)', LM + 'herramientas/herramientas-de-mano/herramientas-manuales-para-sujecion/pinzas-y-sargentos/']]),
  h('barato', T, 'lija', 'Lijas 80 a 2000', 'De desbastar a pulir. Las finas, al agua.', '', [['Amazon (búsqueda)', AZ + 's?k=juego+lijas+grano+80-2000']]),
  h('barato', ['madera'], 'gubia', 'Gubias', 'Vaciar el canal en las dos mitades del método de madera.', '≈ 20–50 € el juego',
    [['Amazon · juego de 12', AZ + 'Gubias-Herramientas-Profesional-Carpinter%C3%ADa-Principiantes/dp/B0933LDK43'], ['Leroy Merlin (categoría)', LM + 'herramientas/herramientas-de-mano/gubias-formones-y-cepillos-para-madera/gubias-p.html']]),
  h('barato', ['madera'], 'bastren', 'Cepillo y bastrén', 'Redondear el exterior del taco.', '',
    [['Amazon · bastrén Stanley 151', AZ + 'Stanley-1-12-151-Cepillo-bastrenes-151-55mm/dp/B0001IWDEM'], ['Leroy Merlin (categoría)', LM + 'herramientas/herramientas-de-mano/']]),
  h('barato', ['madera'], 'bote', 'Cola de madera D3 / D4', 'D3 aguanta humedad; D4 más. El soplo moja el interior.', '',
    [['Leroy Merlin · D3 750 g', LM + 'paracol-wood-d3-adhesivo-blanco-de-acetato-de-polivinilo-para-madera-dl-chemicals-750-g-83969888.html'], ['Amazon · D3 500 g', AZ + 'COLA-BLANCA-MADERA-RESISTENCIA-HUMEDAD/dp/B07H2LSYJM'], ['Amazon · D4 (búsqueda)', AZ + 's?k=cola+madera+D4']]),
  h('barato', BM, 'bote', 'Goma laca y aceites', 'Acabado sencillo: goma laca, aceite de tung o linaza cocido.', 'tung ≈ 25 € el litro',
    [['Leroy Merlin · goma laca', LM + 'barniz-de-madera-interior-promade-goma-laca-transparente-acabado-brillante-para-mobiliario-liquido-de-125-ml-base-disolvente-82052509.html'], ['Amazon · tung puro', AZ + 'ACEITE-DE-TUNG-1-LITRO/dp/B00OPU7HVQ'], ['Amazon · linaza', AZ + 'Nordicare-Aceite-linaza-1-litro/dp/B0874MC249']]),
  h('barato', T, 'hilo', 'Hilo encerado', 'Atados contra grietas y adorno.', '≈ 10 €', [['Amazon · Linhasita', AZ + 'Bobina-encerado-Linhasita-metros-poliester/dp/B0778W5RG1']]),
  h('barato', ['pvc'], 'tubo', 'Tubo PVC de presión Ø25 PN16', 'Debe ser de presión: el gris barato de electricidad no sirve. Mide el interior (≈ 21 mm).', '',
    [['Obramat · 25 mm 16 atm', 'https://www.obramat.es/tubo-pvc-presion-o-25-mm-16-atm-2-5-m-10108182.html']]),
  h('barato', ['bambu'], 'bambu', 'Bambú en caña (moso)', 'No es el madake tradicional. Pide diámetro exterior, interior y distancia entre nudos antes de pagar.', '',
    [['Bambusa · tienda ✔', 'https://bambusa.odoo.rgbconsulting.com/en/shop']]),
  h('barato', ['madera'], 'liston', 'Taco de madera dura', 'Se necesitan unos 600 mm de largo y 45 mm de sección, de veta recta y seco. Pregunta la medida exacta.', '',
    [['Maderas Barber', 'https://maderasbarber.com']]),

  h('japones', BM, 'japonesa', 'Sierra japonesa (nokogiri)', 'Corta al tirar: corte finísimo y sin astillar el bambú.', '≈ 30–105 €',
    [['Dictum · ryoba 270 ✔', DC + 'dictum-ryoba-arashi-270-traditional-grip/712680'], ['Fine Tools · dozuki ✔', 'https://www.fine-tools.com/Traditional-Japanese-Saw-Dozuki-Blade-180-mm-crosscut-Professional-Quality-HISHIKA/312060'], ['Mejiro · sierra de bambú ✔', MJ + 'bamboo-saw']],
    { jp: '鋸', foto: commons('Jap_saw_Dozuki_P2100025a.jpg', 'Joachim Müllerchen', 'CC BY-SA 3.0') }),
  h('japones', ['bambu'], 'garibo', 'Escofina interior (gari-bō)', 'Vara con dientes para quitar nudos y perfilar el interior.', '¥9.350–10.450',
    [['Mejiro · gari-bō A ✔', MJ + 'gariboua'], ['Mejiro · gari-bō B ✔', MJ + 'interior-rasp-bgari-bou-b'], ['Mejiro · vara 600 mm ✔', MJ + 'rasp-rod']], { jp: 'ガリ棒' }),
  h('japones', ['bambu'], 'barrena', 'Barrenas de mano para bambú', 'Barrena de anillo para los nudos y broca de mano para los agujeros.', '¥2.750–3.300',
    [['Mejiro · barrena de anillo ✔', MJ + 'ring-auger'], ['Mejiro · broca de mano 12 mm ✔', MJ + 'hand-held-bit']], { jp: '錐' }),
  h('japones', BM, 'barrena', 'Juego de barrenas de mano 2–5 mm', 'Para los agujeros guía, sin mandril.', '≈ 9 €', [['Dictum ✔', DC + 'auger-gimlet-7-piece-set/701884']], { jp: '手錐' }),
  h('japones', ['madera'], 'broca', 'Barrenas salomónicas', 'Para el método de taco perforado, con berbiquí.', '≈ 94 €', [['Dictum ✔', DC + 'auger-bits-6-piece-set/706023']]),
  h('japones', BM, 'berbiqui', 'Berbiquí de calidad', 'Mandril firme y sin holguras.', '≈ 94–135 €',
    [['Dictum ✔', DC + 'brace-four-jaw-chuck/707283'], ['Dictum premium ✔', DC + 'premium-brace-four-jaw-chuck/707729']]),
  h('japones', BM, 'escofina', 'Escofinas picadas a mano (yasuri)', 'Dejan una superficie mucho más limpia.', '≈ 57 €',
    [['Dictum · media caña ✔', DC + 'dictum-precision-rasp-half-round-with-handle-cut-3-cut-length-200-mm/314135'], ['Dictum (categoría)', DC + 'tools/woodworking-metalworking/rasps-files/hand-cut-rasps/']], { jp: '鑢' }),
  h('japones', ['madera'], 'gubia', 'Gubia japonesa', 'Para el canal interior.', '≈ 29 € (6 mm)', [['Dictum ✔', DC + 'gouge-blade-width-6-mm/715251']], { jp: '丸鑿' }),
  h('japones', ['madera'], 'bastren', 'Bastrén de hoja japonesa', 'Para el exterior.', '≈ 103 €', [['Dictum ✔', DC + 'dictum-spokeshave-stainless-steel-straight-sole-japanese-blade/703439']]),
  h('japones', BM, 'cuerno', 'Cuerno de búfalo o inserto acrílico', 'Para el inserto del utaguchi. El acrílico es la alternativa sin origen animal.', '≈ 17–20 € · ¥2.640',
    [['Mejiro · inserto acrílico Kinko ✔', MJ + 'acrylic-shakuhachi-utaguchi-kinko'], ['Dictum · placa de cuerno ✔', DC + 'buffalo-horn-plate-extra-long-thickness-3-4-mm/831031'], ['Dictum · cachas de 8 mm ✔', DC + 'buffalo-horn-handle-scales-pair-black-130-x-38-x-8-mm/832194']], { jp: '歌口' }),
  h('japones', BM, 'bote', 'Urushi y cashew', 'Laca japonesa. El urushi crudo da alergia: guantes siempre. El cashew es más fácil.', '≈ 42 € · ¥3.465',
    [['Mejiro · seshime ✔', MJ + 'seshime-raw-lacquer'], ['Dictum · ki urushi ✔', DC + 'ki-urushi/716240'], ['eBay.de · cashew (comprueba vendedor)', 'https://www.ebay.de/itm/316830388969']], { jp: '漆' }),
  h('japones', ['bambu'], 'bambu', 'Madake para shakuhachi', 'La especie tradicional, ya seca. Hay piezas con grieta, más baratas, para practicar.', '¥28.600 · ¥7.700',
    [['Mejiro · madake 1.8 ✔', MJ + 'madake-shakuhachi-bamboo-1shaku-8sun-d'], ['Mejiro · para practicar ✔', MJ + 'outlet-cracked-madake-16']], { jp: '真竹' }),
];
