import type { DictionaryId } from '../src/lib/types'

/**
 * The hidden words of every level: eight areas of five levels, in the order they are played.
 * They are hand-picked everyday words, because hints reveal them and the stars are set by them.
 * All words of a level have to fit on 19 cells, where words may share letters.
 */
export const themes: Record<DictionaryId, string[][][]> = {
  cs: [
    // Zahrada
    [
      ['růže', 'list'],
      ['tráva', 'hrábě'],
      ['konev', 'plot', 'mrkev'],
      ['tulipán', 'lopata'],
      ['jahoda', 'záhon', 'motyka'],
    ],
    // Kuchyně
    [
      ['chléb', 'sůl', 'mouka'],
      ['hrnec', 'lžíce', 'talíř'],
      ['koláč', 'máslo', 'cukr'],
      ['knedlík', 'vařečka'],
      ['polévka', 'buchta', 'pánev'],
    ],
    // Zvířata
    [
      ['kočka', 'pes', 'myš'],
      ['kráva', 'husa', 'koza'],
      ['slepice', 'králík'],
      ['veverka', 'ježek', 'sova'],
      ['vlaštovka', 'motýl', 'čáp'],
    ],
    // Domov
    [
      ['stůl', 'židle', 'okno'],
      ['postel', 'peřina', 'lampa'],
      ['zrcadlo', 'skříň', 'dveře'],
      ['hodiny', 'koberec', 'krb'],
      ['pohovka', 'polštář', 'deka'],
    ],
    // Les
    [
      ['strom', 'houba', 'mech'],
      ['jelen', 'liška', 'srna'],
      ['borovice', 'šiška', 'pařez'],
      ['potok', 'borůvka', 'kámen'],
      ['studánka', 'kapradí', 'smrk'],
    ],
    // Počasí
    [
      ['slunce', 'déšť', 'vítr'],
      ['sníh', 'mráz', 'zima', 'led'],
      ['bouřka', 'mlha', 'duha'],
      ['podzim', 'jaro', 'léto'],
      ['sněhulák', 'rampouch'],
    ],
    // Rodina a svátky
    [
      ['máma', 'táta', 'děda'],
      ['babička', 'vnouče'],
      ['svatba', 'kytice', 'prsten'],
      ['vánoce', 'kapr', 'dárek'],
      ['narozeniny', 'svíčka'],
    ],
    // Cesty
    [
      ['vlak', 'most', 'loď'],
      ['letadlo', 'mapa', 'kufr'],
      ['nádraží', 'jízdenka'],
      ['moře', 'pláž', 'ostrov'],
      ['dovolená', 'výlet', 'batoh'],
    ],
  ],
  de: [
    [
      ['rose', 'blatt'],
      ['gras', 'harke'],
      ['baum', 'zaun', 'beet'],
      ['tulpe', 'karotte'],
      ['spaten', 'kirsche', 'biene'],
    ],
    [
      ['brot', 'salz', 'mehl'],
      ['topf', 'löffel', 'teller'],
      ['kuchen', 'butter', 'milch'],
      ['knödel', 'pfanne'],
      ['suppe', 'messer', 'zucker'],
    ],
    [
      ['katze', 'hund', 'maus'],
      ['kuh', 'gans', 'ziege'],
      ['henne', 'hase', 'igel'],
      ['eule', 'fuchs', 'vogel'],
      ['schwalbe', 'storch'],
    ],
    [
      ['tisch', 'stuhl', 'bett'],
      ['lampe', 'fenster', 'sofa'],
      ['spiegel', 'schrank'],
      ['teppich', 'kissen', 'uhr'],
      ['vorhang', 'decke', 'kerze'],
    ],
    [
      ['tanne', 'pilz', 'moos'],
      ['hirsch', 'reh', 'dachs'],
      ['eiche', 'zapfen', 'wurzel'],
      ['bach', 'stein', 'beere'],
      ['quelle', 'farn', 'specht'],
    ],
    [
      ['sonne', 'regen', 'wind'],
      ['schnee', 'eis', 'frost'],
      ['gewitter', 'nebel'],
      ['herbst', 'sommer', 'winter'],
      ['schneemann', 'wolke'],
    ],
    [
      ['oma', 'opa', 'enkel'],
      ['mutter', 'vater', 'kind'],
      ['hochzeit', 'ring', 'torte'],
      ['geschenk', 'kugel'],
      ['geburtstag', 'feier'],
    ],
    [
      ['zug', 'brücke', 'schiff'],
      ['koffer', 'karte', 'bus'],
      ['bahnhof', 'flugzeug'],
      ['meer', 'strand', 'insel'],
      ['urlaub', 'ausflug', 'berg'],
    ],
  ],
  en: [
    [
      ['rose', 'leaf'],
      ['grass', 'rake'],
      ['tree', 'fence', 'soil'],
      ['tulip', 'spade'],
      ['cherry', 'carrot', 'seeds'],
    ],
    [
      ['bread', 'salt', 'flour'],
      ['spoon', 'plate', 'fork'],
      ['cake', 'butter', 'milk'],
      ['dumpling', 'kettle'],
      ['soup', 'sugar', 'pancake'],
    ],
    [
      ['cat', 'dog', 'mouse'],
      ['cow', 'goose', 'goat'],
      ['rabbit', 'chicken'],
      ['squirrel', 'owl', 'fox'],
      ['swallow', 'butterfly'],
    ],
    [
      ['table', 'chair', 'bed'],
      ['window', 'lamp', 'door'],
      ['mirror', 'pillow'],
      ['carpet', 'clock', 'stove'],
      ['curtain', 'blanket', 'sofa'],
    ],
    [
      ['pine', 'moss', 'deer'],
      ['stream', 'stone', 'fern'],
      ['mushroom', 'berry'],
      ['acorn', 'badger', 'nest'],
      ['woodpecker', 'spring'],
    ],
    [
      ['sun', 'rain', 'wind'],
      ['snow', 'frost', 'ice'],
      ['storm', 'cloud', 'fog'],
      ['summer', 'autumn'],
      ['rainbow', 'thunder'],
    ],
    [
      ['mum', 'dad', 'baby'],
      ['grandma', 'uncle'],
      ['wedding', 'ring', 'dance'],
      ['present', 'candle'],
      ['birthday', 'family'],
    ],
    [
      ['train', 'ship', 'bus'],
      ['ticket', 'map', 'bridge'],
      ['station', 'luggage'],
      ['sea', 'beach', 'island'],
      ['holiday', 'mountain'],
    ],
  ],
}
