import type { DictionaryId } from '../src/lib/types'

/**
 * The hidden words of every level: areas of five levels, in the order they are played.
 * They are hand-picked everyday words, because hints reveal them and the stars are set by them.
 * New areas go to the end: progress is saved under the number of the level.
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
    // Bylinky
    [
      ['máta', 'lípa', 'čaj'],
      ['kopřiva', 'šípek'],
      ['heřmánek', 'bylina'],
      ['meduňka', 'šalvěj'],
      ['levandule', 'tymián'],
    ],
    // Ovoce a zelenina
    [
      ['hruška', 'meloun'],
      ['okurka', 'rajče', 'hrách'],
      ['švestka', 'malina'],
      ['meruňka', 'brambora'],
      ['třešně', 'jablko', 'česnek'],
    ],
    // Pohádky
    [
      ['drak', 'čert', 'víla'],
      ['princ', 'král', 'kouzlo'],
      ['princezna', 'hrad'],
      ['popelka', 'vodník', 'meč'],
      ['ježibaba', 'perník', 'vlk'],
    ],
    // Hudba a tanec
    [
      ['píseň', 'buben', 'tón'],
      ['housle', 'polka'],
      ['valčík', 'kytara', 'zpěv'],
      ['klavír', 'tanec', 'flétna'],
      ['harmonika', 'kapela'],
    ],
    // Řemesla
    [
      ['kovář', 'pekař'],
      ['švec', 'kladivo', 'pila'],
      ['truhlář', 'hřebík'],
      ['řezník', 'krejčí', 'mlýn'],
      ['hodinář', 'zedník', 'komín'],
    ],
    // Šití a oblečení
    [
      ['jehla', 'nit', 'šaty'],
      ['knoflík', 'sukně'],
      ['zástěra', 'nůžky'],
      ['čepice', 'kabát', 'šála'],
      ['svetr', 'látka', 'rukavice'],
    ],
    // Na statku
    [
      ['seno', 'kůň', 'vůz'],
      ['stodola', 'traktor'],
      ['prase', 'telátko', 'ovce'],
      ['pšenice', 'kachna', 'pole'],
      ['žebřiňák', 'kohout'],
    ],
    // Za starých časů
    [
      ['truhla', 'pero', 'dopis'],
      ['kolovrat', 'svíce'],
      ['petrolejka', 'kočár'],
      ['kalamář', 'almara', 'kamna'],
      ['fotografie', 'kronika'],
    ],
    // U vody
    [
      ['ryba', 'rak', 'síť'],
      ['rybník', 'žába'],
      ['labuť', 'vrba', 'člun'],
      ['jezero', 'udice', 'vlna'],
      ['rákosí', 'vážka', 'pstruh'],
    ],
    // Ve škole
    [
      ['škola', 'sešit'],
      ['tužka', 'žák', 'kniha'],
      ['učitel', 'tabule'],
      ['pravítko', 'guma', 'křída'],
      ['vysvědčení', 'lavice'],
    ],
    // Hry a hračky
    [
      ['míč', 'hra', 'panenka'],
      ['kostka', 'šachy'],
      ['houpačka', 'loutka'],
      ['kolotoč', 'medvídek'],
      ['stavebnice', 'kuličky'],
    ],
    // Ve městě
    [
      ['dům', 'ulice', 'park'],
      ['náměstí', 'věž', 'trh'],
      ['kostel', 'radnice'],
      ['kavárna', 'obchod', 'zvon'],
      ['tramvaj', 'knihovna'],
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
    [
      ['minze', 'salbei'],
      ['kamille', 'tee'],
      ['lavendel', 'dill'],
      ['thymian', 'basilikum'],
      ['petersilie', 'kümmel'],
    ],
    [
      ['birne', 'apfel'],
      ['gurke', 'pflaume'],
      ['tomate', 'erbse', 'kohl'],
      ['himbeere', 'melone'],
      ['erdbeere', 'zwiebel'],
    ],
    [
      ['fee', 'hexe', 'prinz'],
      ['drache', 'könig'],
      ['schloss', 'krone', 'wolf'],
      ['prinzessin', 'zwerg'],
      ['zauberer', 'frosch', 'turm'],
    ],
    [
      ['lied', 'geige', 'tanz'],
      ['trommel', 'flöte'],
      ['walzer', 'gitarre'],
      ['klavier', 'polka', 'chor'],
      ['trompete', 'kapelle'],
    ],
    [
      ['säge', 'hammer'],
      ['schmied', 'bäcker'],
      ['tischler', 'zange'],
      ['müller', 'nagel', 'leiter'],
      ['schneider', 'maurer'],
    ],
    [
      ['nadel', 'faden', 'hut'],
      ['knopf', 'schere', 'rock'],
      ['schürze', 'kleid'],
      ['mütze', 'mantel', 'schal'],
      ['pullover', 'handschuh'],
    ],
    [
      ['heu', 'pferd', 'stall'],
      ['traktor', 'scheune'],
      ['schwein', 'kalb', 'schaf'],
      ['weizen', 'ente', 'feld'],
      ['hahn', 'wagen', 'bauer'],
    ],
    [
      ['truhe', 'feder', 'brief'],
      ['spinnrad', 'laterne'],
      ['kutsche', 'ofen', 'tinte'],
      ['fotografie', 'chronik'],
      ['taschenuhr', 'spitze'],
    ],
    [
      ['fisch', 'teich', 'netz'],
      ['schwan', 'see', 'boot'],
      ['krebs', 'weide', 'welle'],
      ['libelle', 'angel', 'ufer'],
      ['forelle', 'schilf', 'kahn'],
    ],
    [
      ['schule', 'heft'],
      ['lehrer', 'tafel', 'buch'],
      ['bleistift', 'kreide'],
      ['schüler', 'lineal'],
      ['zeugnis', 'alphabet'],
    ],
    [
      ['ball', 'puppe', 'spiel'],
      ['würfel', 'schach'],
      ['schaukel', 'murmel'],
      ['karussell', 'teddy'],
      ['baukasten', 'kreisel'],
    ],
    [
      ['haus', 'gasse', 'park'],
      ['markt', 'brunnen'],
      ['kirche', 'rathaus'],
      ['laden', 'glocke', 'post'],
      ['bibliothek', 'museum'],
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
    [
      ['mint', 'sage', 'tea'],
      ['thyme', 'parsley'],
      ['lavender', 'dill'],
      ['camomile', 'basil'],
      ['rosemary', 'nettle'],
    ],
    [
      ['pear', 'apple', 'plum'],
      ['potato', 'lemon'],
      ['cucumber', 'onion'],
      ['raspberry', 'peas'],
      ['tomato', 'cabbage'],
    ],
    [
      ['witch', 'king', 'elf'],
      ['dragon', 'castle'],
      ['princess', 'crown'],
      ['wizard', 'giant', 'sword'],
      ['mermaid', 'unicorn'],
    ],
    [
      ['song', 'drum', 'harp'],
      ['violin', 'melody'],
      ['piano', 'waltz', 'flute'],
      ['guitar', 'choir', 'polka'],
      ['trumpet', 'accordion'],
    ],
    [
      ['baker', 'nail', 'saw'],
      ['hammer', 'miller'],
      ['cobbler', 'anvil'],
      ['tailor', 'potter', 'mason'],
      ['carpenter', 'ladder'],
    ],
    [
      ['needle', 'hat'],
      ['button', 'skirt'],
      ['scissors', 'wool'],
      ['apron', 'jacket', 'scarf'],
      ['sweater', 'thimble'],
    ],
    [
      ['hay', 'horse', 'barn'],
      ['tractor', 'lamb'],
      ['piglet', 'wheat', 'duck'],
      ['farmer', 'stable', 'field'],
      ['scarecrow', 'rooster'],
    ],
    [
      ['letter', 'quill'],
      ['lantern', 'chest'],
      ['carriage', 'ink'],
      ['typewriter', 'lace'],
      ['photograph', 'diary'],
    ],
    [
      ['fish', 'pond', 'net'],
      ['swan', 'lake', 'boat'],
      ['frog', 'river', 'reed'],
      ['willow', 'otter', 'wave'],
      ['dragonfly', 'trout'],
    ],
    [
      ['school', 'book'],
      ['pencil', 'chalk'],
      ['teacher', 'desk'],
      ['ruler', 'lesson', 'bell'],
      ['alphabet', 'crayon'],
    ],
    [
      ['ball', 'doll', 'kite'],
      ['chess', 'puzzle'],
      ['swing', 'marbles'],
      ['teddy', 'puppet', 'dice'],
      ['carousel', 'balloon'],
    ],
    [
      ['house', 'street', 'park'],
      ['market', 'tower'],
      ['church', 'fountain'],
      ['bakery', 'shop', 'tram'],
      ['library', 'museum', 'post'],
    ],
  ],
}
