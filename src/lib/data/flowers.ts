import type { SupportedLocale } from '#lib/locales/index.ts'

export type FlowerForm =
  | 'daisy'
  | 'round'
  | 'tulip'
  | 'rose'
  | 'bells'
  | 'spike'
  | 'cluster'
  | 'star'
  | 'trumpet'
  | 'pompon'
  | 'pansy'
  | 'twig'

interface FlowerText {
  name: string
  /** What the flower says in full bloom */
  message: string
}

export interface FlowerKind {
  form: FlowerForm
  petal: string
  /** The middle, or the second colour of forms that have none */
  center: string
  text: Record<SupportedLocale, FlowerText>
}

type Row = [
  FlowerForm,
  petal: string,
  center: string,
  cs: [string, string],
  de: [string, string],
  en: [string, string],
]

// The flower of level 1, 2, ... in order; new ones go to the end. The messages follow the
// traditional language of flowers where it has a kind one, and are our own where it does not.
const rows: Row[] = [
  // Zahrada
  [
    'daisy',
    '#ffffff',
    '#f2b705',
    ['Sedmikráska', 'Raduj se z maličkostí'],
    ['Gänseblümchen', 'Freu dich an kleinen Dingen'],
    ['Daisy', 'Take joy in small things'],
  ],
  [
    'tulip',
    '#e23d3d',
    '#f47c6a',
    ['Tulipán', 'Mám tě ráda'],
    ['Tulpe', 'Ich hab dich lieb'],
    ['Tulip', 'I love you'],
  ],
  [
    'rose',
    '#c81e4a',
    '#e8557a',
    ['Růže', 'Láska nikdy neuvadne'],
    ['Rose', 'Liebe verwelkt nie'],
    ['Rose', 'Love never fades'],
  ],
  [
    'trumpet',
    '#ffd83d',
    '#f59a1b',
    ['Narcis', 'Začíná něco nového'],
    ['Narzisse', 'Etwas Neues beginnt'],
    ['Daffodil', 'Something new begins'],
  ],
  [
    'pansy',
    '#7b4bc4',
    '#ffd23f',
    ['Maceška', 'Myslím na tebe'],
    ['Stiefmütterchen', 'Ich denke an dich'],
    ['Pansy', 'I am thinking of you'],
  ],
  // Kuchyně
  [
    'round',
    '#f59a23',
    '#c45a11',
    ['Lichořeřišnice', 'Odvaha se vyplácí'],
    ['Kapuzinerkresse', 'Mut lohnt sich'],
    ['Nasturtium', 'Courage pays off'],
  ],
  [
    'pompon',
    '#f5a11d',
    '#ffc857',
    ['Měsíček', 'Tvé ruce hojí'],
    ['Ringelblume', 'Deine Hände heilen'],
    ['Marigold', 'Your hands can heal'],
  ],
  [
    'cluster',
    '#b98be0',
    '#d9bdf2',
    ['Pažitka', 'Dům plný vůně je domov'],
    ['Schnittlauch', 'Wo es duftet, ist Zuhause'],
    ['Chives', 'Good smells make a home'],
  ],
  [
    'daisy',
    '#f7b500',
    '#6b3f1d',
    ['Slunečnice', 'Otáčej se za sluncem'],
    ['Sonnenblume', 'Dreh dich zur Sonne'],
    ['Sunflower', 'Turn towards the sun'],
  ],
  [
    'star',
    '#4f7fe0',
    '#1f3f8f',
    ['Brutnák', 'S dobrou náladou jde všechno'],
    ['Borretsch', 'Mit guter Laune geht alles'],
    ['Borage', 'Good cheer makes all things easy'],
  ],
  // Zvířata
  [
    'pansy',
    '#ff9fb8',
    '#c2375f',
    ['Hledík', 'Usměj se'],
    ['Löwenmäulchen', 'Lächle mal'],
    ['Snapdragon', 'Give us a smile'],
  ],
  [
    'cluster',
    '#e5679c',
    '#f6a8c7',
    ['Jetel', 'Štěstí je blízko'],
    ['Klee', 'Das Glück ist nah'],
    ['Clover', 'Luck is close by'],
  ],
  [
    'spike',
    '#5b6fd6',
    '#8f9ff0',
    ['Ostrožka', 'S lehkým srdcem do dne'],
    ['Rittersporn', 'Mit leichtem Herzen in den Tag'],
    ['Larkspur', 'Start the day with a light heart'],
  ],
  [
    'bells',
    '#d8619f',
    '#f4a9cc',
    ['Náprstník', 'Každý má své tajemství'],
    ['Fingerhut', 'Jeder hat sein Geheimnis'],
    ['Foxglove', 'Everyone has a secret'],
  ],
  [
    'spike',
    '#9a62cf',
    '#c49be8',
    ['Motýlí keř', 'Dveře jsou otevřené'],
    ['Schmetterlingsflieder', 'Die Tür steht offen'],
    ['Butterfly bush', 'The door is always open'],
  ],
  // Domov
  [
    'round',
    '#e8364f',
    '#ffd9de',
    ['Muškát', 'Tady je dobře'],
    ['Geranie', 'Hier ist es schön'],
    ['Geranium', 'It is good to be here'],
  ],
  [
    'round',
    '#8e5bd0',
    '#ffd23f',
    ['Fialka africká', 'Trocha péče stačí'],
    ['Usambaraveilchen', 'Ein wenig Pflege genügt'],
    ['African violet', 'A little care is enough'],
  ],
  [
    'bells',
    '#d6306f',
    '#7a3fb0',
    ['Fuchsie', 'Máš dobrý vkus'],
    ['Fuchsie', 'Du hast Geschmack'],
    ['Fuchsia', 'You have good taste'],
  ],
  [
    'star',
    '#ffffff',
    '#f3a712',
    ['Lilie', 'Tvé srdce je čisté'],
    ['Lilie', 'Dein Herz ist rein'],
    ['Lily', 'Your heart is pure'],
  ],
  [
    'trumpet',
    '#e23b2e',
    '#ffb199',
    ['Amarylis', 'Můžeš být na sebe hrdá'],
    ['Amaryllis', 'Du kannst stolz auf dich sein'],
    ['Amaryllis', 'You can be proud of yourself'],
  ],
  // Les
  [
    'bells',
    '#ffffff',
    '#dfeedd',
    ['Konvalinka', 'Štěstí se vrací'],
    ['Maiglöckchen', 'Das Glück kehrt zurück'],
    ['Lily of the valley', 'Happiness returns'],
  ],
  [
    'round',
    '#5a4fcf',
    '#9d95f0',
    ['Fialka', 'Skromnost sluší'],
    ['Veilchen', 'Bescheidenheit steht gut'],
    ['Violet', 'Modesty is becoming'],
  ],
  [
    'daisy',
    '#f4f6ff',
    '#e8c53a',
    ['Sasanka', 'Jaro na tebe nezapomnělo'],
    ['Buschwindröschen', 'Der Frühling hat dich nicht vergessen'],
    ['Wood anemone', 'Spring has not forgotten you'],
  ],
  [
    'cluster',
    '#6f7fe0',
    '#e07fb0',
    ['Plicník', 'Zhluboka se nadechni'],
    ['Lungenkraut', 'Atme tief durch'],
    ['Lungwort', 'Take a deep breath'],
  ],
  [
    'spike',
    '#c879c9',
    '#e6b1e6',
    ['Vřes', 'Přání se plní'],
    ['Heidekraut', 'Wünsche gehen in Erfüllung'],
    ['Heather', 'Wishes come true'],
  ],
  // Počasí
  [
    'bells',
    '#ffffff',
    '#8fc98a',
    ['Sněženka', 'Po každé zimě přijde jaro'],
    ['Schneeglöckchen', 'Nach jedem Winter kommt der Frühling'],
    ['Snowdrop', 'Spring follows every winter'],
  ],
  [
    'tulip',
    '#a06bd8',
    '#c9a4ee',
    ['Krokus', 'Těš se na zítřek'],
    ['Krokus', 'Freu dich auf morgen'],
    ['Crocus', 'Look forward to tomorrow'],
  ],
  [
    'pompon',
    '#ffd21f',
    '#ffe573',
    ['Pampeliška', 'Sfoukni a něco si přej'],
    ['Löwenzahn', 'Puste und wünsch dir was'],
    ['Dandelion', 'Blow and make a wish'],
  ],
  [
    'star',
    '#8fa8f0',
    '#ffd23f',
    ['Astra', 'I podzim má svou krásu'],
    ['Aster', 'Auch der Herbst ist schön'],
    ['Aster', 'Autumn has its beauty too'],
  ],
  [
    'daisy',
    '#fff6e8',
    '#d9a514',
    ['Čemeřice', 'I v zimě něco kvete'],
    ['Christrose', 'Auch im Winter blüht etwas'],
    ['Christmas rose', 'Something blooms even in winter'],
  ],
  // Rodina a svátky
  [
    'pompon',
    '#ff8fb0',
    '#ffc2d3',
    ['Karafiát', 'Na maminku se nezapomíná'],
    ['Nelke', 'Eine Mutter vergisst man nie'],
    ['Carnation', 'A mother is never forgotten'],
  ],
  [
    'rose',
    '#f48fb1',
    '#fbc8d8',
    ['Pivoňka', 'Ať máš štěstí v rodině'],
    ['Pfingstrose', 'Glück für deine Familie'],
    ['Peony', 'May your family be happy'],
  ],
  [
    'cluster',
    '#ffffff',
    '#f3efe2',
    ['Nevěstin závoj', 'Láska na celý život'],
    ['Schleierkraut', 'Liebe für das ganze Leben'],
    ['Baby’s breath', 'Love for a lifetime'],
  ],
  [
    'star',
    '#d7263d',
    '#ffd23f',
    ['Vánoční hvězda', 'U nás je vždycky místo'],
    ['Weihnachtsstern', 'Bei uns ist immer Platz'],
    ['Poinsettia', 'There is always room at our table'],
  ],
  [
    'round',
    '#6fa8f5',
    '#ffe15a',
    ['Pomněnka', 'Nezapomeň na mě'],
    ['Vergissmeinnicht', 'Vergiss mich nicht'],
    ['Forget-me-not', 'Do not forget me'],
  ],
  // Cesty
  [
    'round',
    '#e8352b',
    '#2b1a1a',
    ['Vlčí mák', 'Odpočiň si'],
    ['Klatschmohn', 'Ruh dich aus'],
    ['Poppy', 'Have a good rest'],
  ],
  [
    'daisy',
    '#3f6fe0',
    '#26398f',
    ['Chrpa', 'Zůstaň sama sebou'],
    ['Kornblume', 'Bleib, wie du bist'],
    ['Cornflower', 'Stay just as you are'],
  ],
  [
    'round',
    '#6fb2f2',
    '#ffffff',
    ['Čekanka', 'Trpělivost přináší radost'],
    ['Wegwarte', 'Geduld bringt Freude'],
    ['Chicory', 'Patience brings joy'],
  ],
  [
    'star',
    '#f4f4ee',
    '#e0c44a',
    ['Protěž', 'Dojdeš, kam chceš'],
    ['Edelweiß', 'Du kommst ans Ziel'],
    ['Edelweiss', 'You will get where you are going'],
  ],
  [
    'round',
    '#ff6fa3',
    '#ffd23f',
    ['Ibišek', 'Každý den je malá dovolená'],
    ['Hibiskus', 'Jeder Tag ist ein kleiner Urlaub'],
    ['Hibiscus', 'Every day is a little holiday'],
  ],
  // Bylinky
  [
    'daisy',
    '#ffffff',
    '#ffc400',
    ['Heřmánek', 'Klid je nejlepší lék'],
    ['Kamille', 'Ruhe ist die beste Medizin'],
    ['Camomile', 'Calm is the best medicine'],
  ],
  [
    'spike',
    '#8f74d9',
    '#b7a3ec',
    ['Levandule', 'Dobře se vyspi'],
    ['Lavendel', 'Schlaf gut'],
    ['Lavender', 'Sleep well'],
  ],
  [
    'spike',
    '#6d5bd0',
    '#a598ea',
    ['Šalvěj', 'Moudrost přichází s léty'],
    ['Salbei', 'Weisheit kommt mit den Jahren'],
    ['Sage', 'Wisdom comes with the years'],
  ],
  [
    'cluster',
    '#fdfdf5',
    '#efe9c9',
    ['Řebříček', 'Máš v sobě sílu'],
    ['Schafgarbe', 'In dir steckt Kraft'],
    ['Yarrow', 'You have strength in you'],
  ],
  [
    'daisy',
    '#d977b8',
    '#a8501f',
    ['Třapatka', 'Drž se, bude líp'],
    ['Sonnenhut', 'Halte durch, es wird besser'],
    ['Coneflower', 'Hold on, it gets better'],
  ],
  // Ovoce a zelenina
  [
    'twig',
    '#ffffff',
    '#f2b8c6',
    ['Třešňový květ', 'Krásné chvíle si užij'],
    ['Kirschblüte', 'Genieße schöne Momente'],
    ['Cherry blossom', 'Enjoy the lovely moments'],
  ],
  [
    'twig',
    '#ffd3df',
    '#e4607f',
    ['Jabloňový květ', 'Dobré věci dozrají'],
    ['Apfelblüte', 'Gute Dinge reifen'],
    ['Apple blossom', 'Good things ripen'],
  ],
  [
    'round',
    '#ffffff',
    '#ffd000',
    ['Jahodový květ', 'Sladké přijde brzy'],
    ['Erdbeerblüte', 'Süßes kommt bald'],
    ['Strawberry blossom', 'Something sweet is coming'],
  ],
  [
    'trumpet',
    '#ffb300',
    '#f28500',
    ['Dýňový květ', 'Je z čeho rozdávat'],
    ['Kürbisblüte', 'Es reicht für alle'],
    ['Pumpkin blossom', 'There is plenty to share'],
  ],
  [
    'twig',
    '#ff9ebb',
    '#d43c6a',
    ['Broskvový květ', 'Srdce zůstává mladé'],
    ['Pfirsichblüte', 'Das Herz bleibt jung'],
    ['Peach blossom', 'The heart stays young'],
  ],
  // Pohádky
  [
    'bells',
    '#6f8df0',
    '#a9bcfa',
    ['Zvonek', 'Poslouchej, zvoní štěstí'],
    ['Glockenblume', 'Hör, das Glück läutet'],
    ['Bellflower', 'Listen, luck is ringing'],
  ],
  [
    'bells',
    '#e83e6b',
    '#ffffff',
    ['Srdcovka', 'Mé srdce patří tobě'],
    ['Tränendes Herz', 'Mein Herz gehört dir'],
    ['Bleeding heart', 'My heart belongs to you'],
  ],
  [
    'pansy',
    '#5468d8',
    '#ffffff',
    ['Orlíček', 'Kouzla opravdu existují'],
    ['Akelei', 'Zauber gibt es wirklich'],
    ['Columbine', 'Magic is real'],
  ],
  [
    'star',
    '#ffffff',
    '#ffd23f',
    ['Leknín', 'V klidu je krása'],
    ['Seerose', 'In der Ruhe liegt Schönheit'],
    ['Water lily', 'There is beauty in stillness'],
  ],
  [
    'twig',
    '#f7a1b9',
    '#ffd23f',
    ['Šípková růže', 'I dlouhý sen má dobrý konec'],
    ['Heckenrose', 'Auch langer Schlaf endet gut'],
    ['Dog rose', 'Even a long sleep ends well'],
  ],
  // Hudba a tanec
  [
    'pompon',
    '#c2264b',
    '#ef6f8d',
    ['Jiřina', 'Zatanči si'],
    ['Dahlie', 'Tanz mal wieder'],
    ['Dahlia', 'Have a dance'],
  ],
  [
    'bells',
    '#ffd84a',
    '#f59a1b',
    ['Prvosenka', 'Mládí je v písničce'],
    ['Schlüsselblume', 'Jugend steckt im Lied'],
    ['Cowslip', 'A song keeps you young'],
  ],
  [
    'spike',
    '#ff8a5c',
    '#ffc2a3',
    ['Mečík', 'Potlesk patří tobě'],
    ['Gladiole', 'Der Applaus gehört dir'],
    ['Gladiolus', 'The applause is for you'],
  ],
  [
    'trumpet',
    '#6d5fe0',
    '#ffffff',
    ['Svlačec', 'Zazpívej si hned po ránu'],
    ['Prunkwinde', 'Sing gleich am Morgen'],
    ['Morning glory', 'Sing first thing in the morning'],
  ],
  [
    'pansy',
    '#ff9ccf',
    '#a03fc0',
    ['Hrachor', 'Děkuji za krásné chvíle'],
    ['Duftwicke', 'Danke für die schöne Zeit'],
    ['Sweet pea', 'Thank you for a lovely time'],
  ],
  // Řemesla
  [
    'spike',
    '#f0567a',
    '#ffb3c4',
    ['Vlčí bob', 'Fantazie dokáže hodně'],
    ['Lupine', 'Fantasie kann viel'],
    ['Lupin', 'Imagination goes a long way'],
  ],
  [
    'cluster',
    '#ee4035',
    '#ff8f70',
    ['Plaménka', 'Společně to půjde'],
    ['Phlox', 'Gemeinsam geht es'],
    ['Phlox', 'Together we can do it'],
  ],
  [
    'pompon',
    '#8d6bd6',
    '#c3b0f0',
    ['Bodlák', 'Pevná vůle vydrží'],
    ['Distel', 'Ein fester Wille hält'],
    ['Thistle', 'A strong will lasts'],
  ],
  [
    'round',
    '#5f93ec',
    '#ffffff',
    ['Len', 'Poctivá práce těší'],
    ['Lein', 'Ehrliche Arbeit macht Freude'],
    ['Flax', 'Honest work is a joy'],
  ],
  [
    'daisy',
    '#ffffff',
    '#f5b400',
    ['Kopretina', 'Má tě rád, má tě rád'],
    ['Margerite', 'Er liebt mich, er liebt mich'],
    ['Oxeye daisy', 'He loves me, he loves me'],
  ],
  // Šití a oblečení
  [
    'pompon',
    '#f6a5c0',
    '#d9487d',
    ['Chudobka', 'Krása je v jednoduchosti'],
    ['Tausendschön', 'Schönheit ist einfach'],
    ['Double daisy', 'Beauty is simple'],
  ],
  [
    'cluster',
    '#7fa6f0',
    '#b9cffa',
    ['Hortenzie', 'Děkuji za pochopení'],
    ['Hortensie', 'Danke für dein Verständnis'],
    ['Hydrangea', 'Thank you for understanding'],
  ],
  [
    'rose',
    '#ffb86b',
    '#ffdca8',
    ['Čajová růže', 'Vždycky tě ráda vidím'],
    ['Teerose', 'Ich freue mich immer, dich zu sehen'],
    ['Tea rose', 'Always happy to see you'],
  ],
  [
    'pansy',
    '#8a4fd0',
    '#ffe15a',
    ['Kosatec', 'Mám pro tebe dobrou zprávu'],
    ['Schwertlilie', 'Ich habe gute Nachrichten'],
    ['Iris', 'I have good news for you'],
  ],
  [
    'pansy',
    '#f3c7ec',
    '#c93f8f',
    ['Orchidej', 'Jsi výjimečná'],
    ['Orchidee', 'Du bist etwas Besonderes'],
    ['Orchid', 'You are one of a kind'],
  ],
  // Na statku
  [
    'round',
    '#ffd400',
    '#e0a800',
    ['Pryskyřník', 'Bohatství je ve zdraví'],
    ['Butterblume', 'Gesundheit ist Reichtum'],
    ['Buttercup', 'Health is wealth'],
  ],
  [
    'round',
    '#ffc21a',
    '#f08c00',
    ['Blatouch', 'Zase svítí slunce'],
    ['Sumpfdotterblume', 'Die Sonne scheint wieder'],
    ['Marsh marigold', 'The sun is out again'],
  ],
  [
    'round',
    '#f58ac0',
    '#8a2f63',
    ['Sléz', 'Laskavost nic nestojí'],
    ['Malve', 'Freundlichkeit kostet nichts'],
    ['Mallow', 'Kindness costs nothing'],
  ],
  [
    'spike',
    '#ffd44d',
    '#ffe99a',
    ['Divizna', 'Drž hlavu vzhůru'],
    ['Königskerze', 'Kopf hoch'],
    ['Mullein', 'Hold your head high'],
  ],
  [
    'round',
    '#d95fa6',
    '#f7b3d6',
    ['Koukol', 'Všechno má svůj čas'],
    ['Kornrade', 'Alles hat seine Zeit'],
    ['Corncockle', 'Everything has its time'],
  ],
  // Za starých časů
  [
    'spike',
    '#a884e0',
    '#d3bdf3',
    ['Šeřík', 'První láska se nezapomíná'],
    ['Flieder', 'Die erste Liebe vergisst man nie'],
    ['Lilac', 'First love is never forgotten'],
  ],
  [
    'round',
    '#e5538f',
    '#ffd9e8',
    ['Topolovka', 'Z malého semínka velká věc'],
    ['Stockrose', 'Aus kleinem Samen wird Großes'],
    ['Hollyhock', 'Great things from a small seed'],
  ],
  [
    'cluster',
    '#a63f6f',
    '#f3b7cd',
    ['Hvozdík', 'Zůstaň tak milá'],
    ['Bartnelke', 'Bleib so lieb'],
    ['Sweet William', 'Stay as kind as you are'],
  ],
  [
    'spike',
    '#8ac05a',
    '#f0a35a',
    ['Rezeda', 'Pod povrchem je poklad'],
    ['Reseda', 'Der Schatz liegt innen'],
    ['Mignonette', 'The treasure is within'],
  ],
  [
    'pompon',
    '#fff0c2',
    '#f3c04b',
    ['Chryzantéma', 'Přeji ti dlouhý a krásný život'],
    ['Chrysantheme', 'Ein langes, schönes Leben'],
    ['Chrysanthemum', 'May your life be long and lovely'],
  ],
]

const text = ([name, message]: [string, string]): FlowerText => ({ name, message })

export const flowers: FlowerKind[] = rows.map(([form, petal, center, cs, de, en]) => ({
  form,
  petal,
  center,
  text: { cs: text(cs), de: text(de), en: text(en) },
}))

/** The flower that level (from 1) grows */
export function flowerOf(level: number): FlowerKind {
  return flowers[(level - 1) % flowers.length]
}
