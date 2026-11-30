const CATEGORIES = [
  { id: 'all', label: 'Alle' },
  { id: 'live', label: 'Sanntid og jorden' },
  { id: 'maps', label: 'Kart og steder' },
  { id: 'space', label: 'Verdensrommet og vitenskap' },
  { id: 'data', label: 'Data og statistikk' },
  { id: 'archives', label: 'Bøker og arkiver' },
  { id: 'culture', label: 'Kunst, musikk og lek' },
  { id: 'security', label: 'Sikkerhet og personvern' },
  { id: 'learning', label: 'Læring og ferdigheter' },
  { id: 'tools', label: 'Verktøy og produktivitet' },
  { id: 'norway', label: 'Norske skatter' },
  { id: 'favorites', label: 'Favoritter' }
];

const SITES = [
  { id: 1, name: 'Zoom Earth', domain: 'zoom.earth', url: 'https://zoom.earth', category: 'live', desc: 'Se verden gjennom direkte satellittbilder og værhendelser.' },
  { id: 2, name: 'Flightradar24', domain: 'flightradar24.com', url: 'https://www.flightradar24.com', category: 'live', desc: 'Se hvert eneste fly i luften over hele verden akkurat nå.' },
  { id: 3, name: 'MarineTraffic', domain: 'marinetraffic.com', url: 'https://www.marinetraffic.com', category: 'live', desc: 'Spor alle skip og fartøy på havet i sanntid.' },
  { id: 4, name: 'Windy', domain: 'windy.com', url: 'https://www.windy.com', category: 'live', desc: 'Interaktivt sanntidskart over vind, bølger, regn og stormer.' },
  { id: 5, name: 'LightningMaps', domain: 'lightningmaps.org', url: 'https://www.lightningmaps.org', category: 'live', desc: 'Følg lynnedslag på jorden i sanntid med lyd og tordenbølger.' },
  { id: 6, name: 'USGS Earthquakes', domain: 'earthquake.usgs.gov', url: 'https://earthquake.usgs.gov', category: 'live', desc: 'Direkte oversikt og kart over nylige jordskjelv globalt.' },
  { id: 7, name: 'Submarine Cable Map', domain: 'submarinecablemap.com', url: 'https://www.submarinecablemap.com', category: 'live', desc: 'Utforsk de undersjøiske fiberkablene som bærer hele internett.' },
  { id: 8, name: 'Global Forest Watch', domain: 'globalforestwatch.org', url: 'https://www.globalforestwatch.org', category: 'live', desc: 'Overvåk verdens skoger og avskoging fra verdensrommet.' },
  { id: 9, name: 'Worldometers', domain: 'worldometers.info', url: 'https://www.worldometers.info', category: 'data', desc: 'Verdensstatistikk om befolkning, helse og miljø, sekund for sekund.' },
  { id: 10, name: 'Internet Live Stats', domain: 'internetlivestats.com', url: 'https://www.internetlivestats.com', category: 'data', desc: 'Se antall søk, e-poster og innlegg på nett akkurat nå.' },
  { id: 11, name: 'The True Size Of', domain: 'thetruesize.com', url: 'https://www.thetruesize.com', category: 'maps', desc: 'Sammenlign lands faktiske størrelse uten kartprojeksjonens forvrengning.' },
  { id: 12, name: 'Old Maps Online', domain: 'oldmapsonline.org', url: 'https://www.oldmapsonline.org', category: 'maps', desc: 'Oppdag historiske kart fra flere århundrer tilbake.' },
  { id: 13, name: 'David Rumsey Map Collection', domain: 'davidrumsey.com', url: 'https://www.davidrumsey.com', category: 'maps', desc: 'Enormt arkiv med over 150 000 digitaliserte historiske kart.' },
  { id: 14, name: 'OpenStreetMap', domain: 'openstreetmap.org', url: 'https://www.openstreetmap.org', category: 'maps', desc: 'Detaljert verdenskart tegnet og vedlikeholdt av frivillige.' },
  { id: 15, name: 'WindowSwap', domain: 'window-swap.com', url: 'https://www.window-swap.com', category: 'maps', desc: 'Se ut gjennom vinduet til en tilfeldig person et sted i verden.' },
  { id: 16, name: 'Virtual Vacation', domain: 'virtualvacation.us', url: 'https://virtualvacation.us', category: 'maps', desc: 'Ta virtuelle gåturer, kjøreturer og flyturer gjennom verdens byer.' },
  { id: 17, name: 'MapCrunch', domain: 'mapcrunch.com', url: 'https://www.mapcrunch.com', category: 'maps', desc: 'Teleporter deg til et helt tilfeldig sted på jorden via Street View.' },
  { id: 18, name: 'Atlas Obscura', domain: 'atlasobscura.com', url: 'https://www.atlasobscura.com', category: 'maps', desc: 'Verdens største katalog over skjulte, merkelige og unike steder.' },
  { id: 19, name: 'Neal.fun', domain: 'neal.fun', url: 'https://neal.fun', category: 'culture', desc: 'Interaktive kunnskapsopplevelser, visualiseringer og små nettleker.' },
  { id: 20, name: 'The Scale of the Universe 2', domain: 'htwins.net/scale2', url: 'https://htwins.net/scale2/', category: 'space', desc: 'En interaktiv reise gjennom skala, fra de minste atomer til universet.' },
  { id: 21, name: 'NASA Eyes', domain: 'eyes.nasa.gov', url: 'https://eyes.nasa.gov', category: 'space', desc: 'Utforsk solsystemet, romsonder og eksoplaneter i 3D.' },
  { id: 22, name: 'Stellarium Web', domain: 'stellarium-web.org', url: 'https://stellarium-web.org', category: 'space', desc: 'Et komplett planetarium og stjernekart i sanntid rett i nettleseren.' },
  { id: 23, name: 'NASA APOD', domain: 'apod.nasa.gov', url: 'https://apod.nasa.gov', category: 'space', desc: 'NASAs astronomibilde for dagen, med forklaringer fra astronomer.' },
  { id: 24, name: 'NASA Image & Video Library', domain: 'images.nasa.gov', url: 'https://images.nasa.gov', category: 'space', desc: 'Søk gratis i NASAs enorme arkiv av bilder, lyd og video.' },
  { id: 25, name: 'The Pudding', domain: 'pudding.cool', url: 'https://pudding.cool', category: 'data', desc: 'Visuelle essays som forteller fascinerende historier med data.' },
  { id: 26, name: 'Our World in Data', domain: 'ourworldindata.org', url: 'https://ourworldindata.org', category: 'data', desc: 'Forskning og interaktive grafer om hvordan verden faktisk utvikler seg.' },
  { id: 27, name: 'Gapminder', domain: 'gapminder.org', url: 'https://www.gapminder.org', category: 'data', desc: 'Avslør myter og se hva vi ofte tar feil om når det gjelder verden.' },
  { id: 28, name: 'Information is Beautiful', domain: 'informationisbeautiful.net', url: 'https://informationisbeautiful.net', category: 'data', desc: 'Komplekse data og sammenhenger gjort forståelig gjennom design.' },
  { id: 29, name: 'World Bank Open Data', domain: 'data.worldbank.org', url: 'https://data.worldbank.org', category: 'data', desc: 'Gratis og åpen tilgang til globale utviklingsdata fra Verdensbanken.' },
  { id: 30, name: 'TÜİK Data Portal', domain: 'data.tuik.gov.tr', url: 'https://data.tuik.gov.tr', category: 'data', desc: 'Tyrkias offisielle statistikkdatabase med åpne datasett.' },
  { id: 31, name: 'Internet Archive', domain: 'archive.org', url: 'https://archive.org', category: 'archives', desc: 'Digitalt bibliotek med millioner av bøker, filmer, musikk og programvare.' },
  { id: 32, name: 'Project Gutenberg', domain: 'gutenberg.org', url: 'https://www.gutenberg.org', category: 'archives', desc: 'Over 70 000 gratis e-bøker som har falt i det fri.' },
  { id: 33, name: 'Open Library', domain: 'openlibrary.org', url: 'https://openlibrary.org', category: 'archives', desc: 'En åpen katalog med mål om én nettside for hver bok som er utgitt.' },
  { id: 34, name: 'Library of Congress', domain: 'loc.gov', url: 'https://www.loc.gov', category: 'archives', desc: 'USAs nasjonalbiblioteks enorme samling av historiske dokumenter og foto.' },
  { id: 35, name: 'Europeana', domain: 'europeana.eu', url: 'https://www.europeana.eu', category: 'archives', desc: 'Utforsk millioner av gjenstander fra Europas kulturarv på nett.' },
  { id: 36, name: 'Digital Public Library of America', domain: 'dp.la', url: 'https://dp.la', category: 'archives', desc: 'Samler digitale skatter fra biblioteker, arkiver og museer i USA.' },
  { id: 37, name: 'Google Arts & Culture', domain: 'artsandculture.google.com', url: 'https://artsandculture.google.com', category: 'culture', desc: 'Gå på virtuelle museumsbesøk og zoom inn på kjente mesterverk.' },
  { id: 38, name: 'Rijksmuseum', domain: 'rijksmuseum.nl', url: 'https://www.rijksmuseum.nl', category: 'culture', desc: 'Se og last ned kunstverk av Rembrandt, Vermeer og andre i høy oppløsning.' },
  { id: 39, name: 'WikiArt', domain: 'wikiart.org', url: 'https://www.wikiart.org', category: 'culture', desc: 'Visuelt kunstleksikon med over 250 000 verk fra hele verden.' },
  { id: 40, name: 'The Public Domain Review', domain: 'publicdomainreview.org', url: 'https://publicdomainreview.org', category: 'archives', desc: 'Kuraterte essays og glemte visuelle skatter fra historien.' },
  { id: 41, name: 'Open Culture', domain: 'openculture.com', url: 'https://www.openculture.com', category: 'archives', desc: 'Gratis nettkurs, klassiske filmer, lydbøker og kulturressurser.' },
  { id: 42, name: 'The Met Museum Collection', domain: 'metmuseum.org', url: 'https://www.metmuseum.org', category: 'culture', desc: 'Utforsk Metropolitan Museum of Arts åpne samling av verdenskunst.' },
  { id: 43, name: 'Musicmap', domain: 'musicmap.info', url: 'https://musicmap.info', category: 'culture', desc: 'Det komplette interaktive slektstreet over moderne musikksjangre.' },
  { id: 44, name: 'Radiooooo', domain: 'radiooooo.com', url: 'https://radiooooo.com', category: 'culture', desc: 'Velg et land og et tiår på verdenskartet, og lytt til tidstypisk musikk.' },
  { id: 45, name: 'Listen to Wikipedia', domain: 'listen.hatnote.com', url: 'https://listen.hatnote.com', category: 'culture', desc: 'Gjør sanntidsredigeringer på Wikipedia om til beroligende musikk.' },
  { id: 46, name: 'Wikipedia Random', domain: 'en.wikipedia.org', url: 'https://en.wikipedia.org/wiki/Special:Random', category: 'culture', desc: 'Hopp rett inn i en tilfeldig Wikipedia-artikkel og følg lenkene videre.' },
  { id: 47, name: 'Time and Date', domain: 'timeanddate.com', url: 'https://www.timeanddate.com', category: 'live', desc: 'Tidssoner, soloppgang, månefaser, formørkelser og himmelbegivenheter.' },
  { id: 48, name: 'ScienceDaily', domain: 'sciencedaily.com', url: 'https://www.sciencedaily.com', category: 'space', desc: 'Kontinuerlig nyhetsstrøm med ferske forskningsresultater og vitenskap.' },
  { id: 49, name: 'arXiv', domain: 'arxiv.org', url: 'https://arxiv.org', category: 'space', desc: 'Åpent arkiv med gratis forhåndspubliseringer av vitenskapelige artikler.' },
  { id: 50, name: 'Observable', domain: 'observablehq.com', url: 'https://observablehq.com', category: 'data', desc: 'Utforsk og visualiser data med levende, interaktiv kode i nettleseren.' },
  { id: 51, name: 'earth :: nullschool', domain: 'earth.nullschool.net', url: 'https://earth.nullschool.net/', category: 'live', desc: 'Sanntidskart i 3D over globale vinder, vær, havstrømmer og luftkvalitet.' },
  { id: 52, name: 'Radio Garden', domain: 'radio.garden', url: 'https://radio.garden/', category: 'live', desc: 'Snurr en interaktiv 3D-globus og lytt til direkte, lokale radiostasjoner fra hele verden.' },
  { id: 53, name: 'Satellite Map', domain: 'satellitemap.space', url: 'https://satellitemap.space/', category: 'live', desc: 'Spor over 30 000 aktive satellitter, Starlink-tog og romstasjoner rundt jorden i sanntid.' },
  { id: 54, name: 'Explore.org Live Cams', domain: 'explore.org/livecams', url: 'https://explore.org/livecams', category: 'live', desc: 'Direkte natur- og dyrelivskameraer døgnet rundt fra bjørneelver, vannhull og korallrev.' },
  { id: 55, name: 'Ancient Earth', domain: 'dinosaurpictures.org/ancient-earth', url: 'https://dinosaurpictures.org/ancient-earth', category: 'maps', desc: 'Reis opptil 750 millioner år tilbake i tid og se kontinentene drive over jordkloden.' },
  { id: 56, name: 'Chronas', domain: 'chronas.org', url: 'https://chronas.org/', category: 'maps', desc: 'Interaktivt historisk verdenskart med skiftende riker, grenser og koblede Wikipedia-artikler.' },
  { id: 57, name: 'PastVu', domain: 'pastvu.com', url: 'https://pastvu.com/', category: 'maps', desc: 'Kartbasert arkiv med historiske fotografier som viser hvordan gater og steder så ut før.' },
  { id: 58, name: 'OneZoom Tree of Life', domain: 'onezoom.org', url: 'https://www.onezoom.org', category: 'space', desc: 'Fraktalt livets tre med over 2 millioner arter du kan zoome gjennom fra rot til art.' },
  { id: 59, name: 'If the Moon Were Only 1 Pixel', domain: 'joshworth.com', url: 'https://joshworth.com/dev/pixelspace/pixelspace_solarsystem.html', category: 'space', desc: 'En nøyaktig skalamodell av solsystemet der månen er én piksel bred.' },
  { id: 60, name: 'Explorable Explanations', domain: 'explorabl.es', url: 'https://explorabl.es', category: 'data', desc: 'Katalog med interaktive essays og spillbare simuleringer innen matematikk, fysikk og samfunn.' },
  { id: 61, name: 'Seeing Theory', domain: 'seeing-theory.brown.edu', url: 'https://seeing-theory.brown.edu', category: 'data', desc: 'Visuell og interaktiv innføring i sannsynlighet og statistikk fra Brown University.' },
  { id: 62, name: 'Complexity Explorables', domain: 'complexity-explorables.org', url: 'https://www.complexity-explorables.org', category: 'data', desc: 'Nettlesersimuleringer av komplekse systemer som fugleflokker, skogbranner og køer.' },
  { id: 63, name: 'Biodiversity Heritage Library', domain: 'biodiversitylibrary.org', url: 'https://www.biodiversitylibrary.org', category: 'archives', desc: 'Verdens største åpne arkiv for naturhistorisk litteratur og klassiske illustrasjoner.' },
  { id: 64, name: 'Wellcome Collection', domain: 'wellcomecollection.org', url: 'https://wellcomecollection.org/collections', category: 'archives', desc: 'Stort digitalt arkiv i skjæringspunktet mellom kunst, medisin, alkymi og historiske manuskripter.' },
  { id: 65, name: 'Nicky Case', domain: 'ncase.me', url: 'https://ncase.me/', category: 'culture', desc: 'Interaktive, historiedrevne simuleringer som The Evolution of Trust og Parable of the Polygons.' },
  { id: 66, name: 'Cities and Memory', domain: 'citiesandmemory.com', url: 'https://citiesandmemory.com/', category: 'culture', desc: 'Globalt lydkart med tusenvis av feltopptak fra over 140 land og kunstneriske remikser.' },
  { id: 67, name: 'Norgeskart', domain: 'norgeskart.no', url: 'https://www.norgeskart.no', category: 'norway', desc: 'Kartverkets detaljerte kart over Norge med turkart, sjøkart, eiendomsgrenser og høydedata.' },
  { id: 68, name: 'Norge i bilder', domain: 'norgeibilder.no', url: 'https://www.norgeibilder.no', category: 'norway', desc: 'Sammenlign historiske og nyere flyfoto over hele Norge for å se hvordan steder har endret seg.' },
  { id: 69, name: 'Kulturminnesøk', domain: 'kulturminnesok.no', url: 'https://www.kulturminnesok.no', category: 'norway', desc: 'Riksantikvarens kart over mer enn 220 000 fredede bygg, gravhauger, ruiner og kulturminner.' },
  { id: 70, name: 'DigitaltMuseum', domain: 'digitaltmuseum.no', url: 'https://digitaltmuseum.no', category: 'norway', desc: 'Søk i hundretusenvis av historiske fotografier, gjenstander og kunstverk fra norske museer.' },
  { id: 71, name: 'Nettbiblioteket (NB)', domain: 'nb.no', url: 'https://www.nb.no', category: 'norway', desc: 'Nasjonalbibliotekets digitale arkiv med millioner av norske bøker, aviser, plakater og kart.' },
  { id: 72, name: 'Lokalhistoriewiki', domain: 'lokalhistoriewiki.no', url: 'https://lokalhistoriewiki.no', category: 'norway', desc: 'Dugnadsleksikon med dype artikler om norsk lokalhistorie, gårder, gater og historiske hendelser.' },
  { id: 73, name: 'Nasjonalmuseet Samlingen', domain: 'nasjonalmuseet.no/samlingen', url: 'https://www.nasjonalmuseet.no/samlingen', category: 'norway', desc: 'Utforsk tusenvis av verk fra Norges største samling av kunst, design og arkitektur.' },
  { id: 74, name: 'BarentsWatch', domain: 'barentswatch.no', url: 'https://www.barentswatch.no', category: 'norway', desc: 'Åpne kart og sanntidsdata om norske kyst- og havområder, skipstrafikk og bølgevarsler.' },
  { id: 75, name: 'Artskart', domain: 'artskart.artsdatabanken.no', url: 'https://artskart.artsdatabanken.no', category: 'norway', desc: 'Se hvor ville planter, dyr og sopp er observert over hele Norge og Svalbard på kartet.' },
  { id: 76, name: 'seNorge', domain: 'senorge.no', url: 'https://www.senorge.no', category: 'norway', desc: 'Daglig oppdaterte kart over snødybde, temperatur, nedbør og vannforhold i hele Norge.' },
  { id: 77, name: 'JustDeleteMe', domain: 'justdeleteme.xyz', url: 'https://justdeleteme.xyz', category: 'security', desc: 'Direkte lenker for å slette kontoen din på hundrevis av nettsteder.' },
  { id: 78, name: 'VirusTotal', domain: 'virustotal.com', url: 'https://www.virustotal.com', category: 'security', desc: 'Skann filer eller lenker for skadelig programvare før du åpner dem.' },
  { id: 79, name: '2FA Directory', domain: '2fa.directory', url: 'https://2fa.directory', category: 'security', desc: 'Sjekk hvilke av kontoene dine som støtter tofaktorautentisering.' },
  { id: 80, name: 'Bitwarden', domain: 'bitwarden.com', url: 'https://bitwarden.com', category: 'security', desc: 'Gratis passordbehandler med åpen kildekode for alle enheter.' },
  { id: 81, name: 'Privnote', domain: 'privnote.com', url: 'https://privnote.com', category: 'security', desc: 'Send notater som sletter seg selv automatisk etter at de er lest.' },
  { id: 82, name: 'WolframAlpha', domain: 'wolframalpha.com', url: 'https://www.wolframalpha.com', category: 'tools', desc: 'Still spørsmål om matte, vitenskap eller enheter og få beregnede svar.' },
  { id: 83, name: 'Desmos', domain: 'desmos.com', url: 'https://www.desmos.com', category: 'tools', desc: 'Gratis og kraftig grafkalkulator rett i nettleseren.' },
  { id: 84, name: 'Calculator.net', domain: 'calculator.net', url: 'https://www.calculator.net', category: 'tools', desc: 'Kalkulatorer for alt fra lån og BMI til datoer og prosenter.' },
  { id: 85, name: 'Numbeo', domain: 'numbeo.com', url: 'https://www.numbeo.com', category: 'data', desc: 'Sammenlign levekostnader, boligpriser og livskvalitet mellom to byer.' },
  { id: 86, name: 'FlightConnections', domain: 'flightconnections.com', url: 'https://www.flightconnections.com', category: 'maps', desc: 'Se alle direkteruter fra hvilken som helst flyplass på et interaktivt kart.' },
  { id: 87, name: 'ITA Matrix', domain: 'matrix.itasoftware.com', url: 'https://matrix.itasoftware.com', category: 'maps', desc: 'Avansert flysøkemotor som reiseeksperter bruker for å finne ruter og priser.' },
  { id: 88, name: 'Libby', domain: 'libbyapp.com', url: 'https://libbyapp.com', category: 'archives', desc: 'Lån gratis e-bøker og lydbøker med lånekort fra biblioteket.' },
  { id: 89, name: 'Unpaywall', domain: 'unpaywall.org', url: 'https://unpaywall.org', category: 'archives', desc: 'Finn gratis og lovlige versjoner av forskningsartikler bak betalingsmur.' },
  { id: 90, name: 'Khan Academy', domain: 'khanacademy.org', url: 'https://www.khanacademy.org', category: 'learning', desc: 'Gratis kurs i alt fra grunnleggende matematikk til økonomi og fysikk.' },
  { id: 91, name: 'CS50 (Harvard)', domain: 'cs50.harvard.edu', url: 'https://cs50.harvard.edu', category: 'learning', desc: 'Harvards berømte introduksjonskurs i informatikk, helt gratis på nett.' },
  { id: 92, name: 'freeCodeCamp', domain: 'freecodecamp.org', url: 'https://www.freecodecamp.org', category: 'learning', desc: 'Lær programmering og webutvikling gratis med praktiske prosjekter.' },
  { id: 93, name: 'roadmap.sh', domain: 'roadmap.sh', url: 'https://roadmap.sh', category: 'learning', desc: 'Steg-for-steg læringsstier og veikart for ulike roller innen teknologi.' },
  { id: 94, name: 'keybr.com', domain: 'keybr.com', url: 'https://www.keybr.com', category: 'learning', desc: 'Lær touch-metoden og skriv raskere på tastaturet med smart trening.' },
  { id: 95, name: 'MuscleWiki', domain: 'musclewiki.com', url: 'https://musclewiki.com', category: 'learning', desc: 'Klikk på en muskel på kroppen og få øvelser og videoer for den.' },
  { id: 96, name: 'Sleepytime', domain: 'sleepyti.me', url: 'https://sleepyti.me', category: 'tools', desc: 'Finn det beste tidspunktet å legge seg eller våkne på basert på søvnsykluser.' },
  { id: 97, name: 'Unsplash', domain: 'unsplash.com', url: 'https://unsplash.com', category: 'tools', desc: 'Gratis fotografier i høy oppløsning til fritt bruk.' },
  { id: 98, name: 'Coolors', domain: 'coolors.co', url: 'https://coolors.co', category: 'tools', desc: 'Generer og tilpass harmoniske fargepaletter på sekunder.' },
  { id: 99, name: 'OCR.space', domain: 'ocr.space', url: 'https://ocr.space', category: 'tools', desc: 'Trekk ut redigerbar tekst fra bilder eller skannede PDF-dokumenter.' },
  { id: 100, name: 'Every Time Zone', domain: 'everytimezone.com', url: 'https://everytimezone.com', category: 'tools', desc: 'Se alle verdens tidssoner samtidig og sammenlign møtetidspunkter.' }
];

const STORAGE_KEYS = {
  visited: 'kaninhull_visited_v1',
  favorites: 'kaninhull_favorites_v1',
  theme: 'kaninhull_theme_v1'
};

const savedFavorites = localStorage.getItem(STORAGE_KEYS.favorites);

const state = {
  category: 'all',
  query: '',
  visited: new Set(JSON.parse(localStorage.getItem(STORAGE_KEYS.visited) || '[]')),
  favorites: new Set(savedFavorites !== null ? JSON.parse(savedFavorites) : [51])
};

const els = {
  topbar: document.getElementById('topbar'),
  progressSummary: document.getElementById('progress-summary'),
  themeToggle: document.getElementById('theme-toggle'),
  searchInput: document.getElementById('search-input'),
  tabs: document.getElementById('category-tabs'),
  container: document.getElementById('sites-container'),
  emptyState: document.getElementById('empty-state'),
  emptyReset: document.getElementById('empty-reset'),
  resetFilters: document.getElementById('reset-filters'),
  resultsCount: document.getElementById('results-count'),
  randomBtn: document.getElementById('random-btn'),
  spotlight: document.getElementById('spotlight'),
  clearProgress: document.getElementById('clear-progress')
};

function saveStorage() {
  localStorage.setItem(STORAGE_KEYS.visited, JSON.stringify([...state.visited]));
  localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify([...state.favorites]));
}

function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.theme);
  const theme = saved || 'light';
  applyTheme(theme);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const isDark = theme === 'dark';
  els.themeToggle.setAttribute('aria-checked', String(isDark));
  els.themeToggle.setAttribute('aria-label', isDark ? 'Bytt til lyst tema' : 'Bytt til mørkt tema');
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem(STORAGE_KEYS.theme, next);
}

function getCategoryCount(catId) {
  if (catId === 'all') return SITES.length;
  if (catId === 'favorites') return state.favorites.size;
  return SITES.filter((s) => s.category === catId).length;
}

function getFilteredSites() {
  const q = state.query.trim().toLowerCase();
  return SITES.filter((site) => {
    const matchesCat =
      state.category === 'all' ||
      (state.category === 'favorites' ? state.favorites.has(site.id) : site.category === state.category);

    if (!matchesCat) return false;
    if (!q) return true;

    const catObj = CATEGORIES.find((c) => c.id === site.category);
    const haystack = `${site.name} ${site.domain} ${site.desc} ${catObj ? catObj.label : ''}`.toLowerCase();
    return haystack.includes(q);
  });
}

function renderTabs() {
  els.tabs.innerHTML = '';
  for (const cat of CATEGORIES) {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = `category-tab${state.category === cat.id ? ' active' : ''}`;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', String(state.category === cat.id));

    const count = getCategoryCount(cat.id);
    tab.innerHTML = `${cat.label}<span class="tab-count">(${count})</span>`;
    tab.addEventListener('click', () => {
      state.category = cat.id;
      renderAll();
    });
    els.tabs.appendChild(tab);
  }
}

function createSiteCard(site) {
  const card = document.createElement('article');
  const isVisited = state.visited.has(site.id);
  const isFav = state.favorites.has(site.id);
  card.className = `site-card${isVisited ? ' is-visited' : ''}`;

  const faviconHost = site.domain.split('/')[0];
  const faviconUrl = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(faviconHost)}&sz=64`;

  card.innerHTML = `
    <div>
      <div class="card-header">
        <div class="card-identity">
          <img class="site-icon" src="${faviconUrl}" alt="" loading="lazy">
          <span class="site-icon-fallback hidden">${site.name.charAt(0)}</span>
          <div class="card-titles">
            <a class="card-title-link" href="${site.url}" target="_blank" rel="noopener noreferrer">${site.name}</a>
            <span class="card-domain">${site.domain}</span>
          </div>
        </div>
        <button class="fav-btn${isFav ? ' is-fav' : ''}" type="button" aria-label="Merk ${site.name} som favoritt" aria-pressed="${isFav}">
          ${isFav ? '★' : '☆'}
        </button>
      </div>
      <p class="card-desc" style="margin-top: 12px;">${site.desc}</p>
    </div>
    <div class="card-footer">
      <span class="visited-status">${isVisited ? 'Besøkt' : 'Ikke besøkt'}</span>
      <a class="visit-link" href="${site.url}" target="_blank" rel="noopener noreferrer">Åpne side ↗</a>
    </div>
  `;

  const img = card.querySelector('.site-icon');
  const fallback = card.querySelector('.site-icon-fallback');
  img.addEventListener('error', () => {
    img.classList.add('hidden');
    fallback.classList.remove('hidden');
  });

  const favBtn = card.querySelector('.fav-btn');
  favBtn.addEventListener('click', () => {
    if (state.favorites.has(site.id)) {
      state.favorites.delete(site.id);
    } else {
      state.favorites.add(site.id);
    }
    saveStorage();
    renderAll();
  });

  for (const link of card.querySelectorAll('a')) {
    link.addEventListener('click', () => markVisited(site.id));
  }

  return card;
}

function markVisited(siteId) {
  if (!state.visited.has(siteId)) {
    state.visited.add(siteId);
    saveStorage();
    updateProgress();
    renderSites();
  }
}

function renderSites() {
  const filtered = getFilteredSites();
  els.container.innerHTML = '';

  const hasFilter = state.category !== 'all' || state.query.trim() !== '';
  els.resetFilters.classList.toggle('hidden', !hasFilter);
  els.resultsCount.textContent = `Viser ${filtered.length} av ${SITES.length} nettsider`;

  if (filtered.length === 0) {
    els.emptyState.classList.remove('hidden');
    return;
  }
  els.emptyState.classList.add('hidden');

  const categoriesToRender =
    state.category === 'all' || state.category === 'favorites'
      ? CATEGORIES.filter((c) => c.id !== 'all' && c.id !== 'favorites')
      : CATEGORIES.filter((c) => c.id === state.category);

  for (const cat of categoriesToRender) {
    const groupSites = filtered.filter((s) => s.category === cat.id);
    if (groupSites.length === 0) continue;

    const section = document.createElement('section');
    section.className = 'category-section';

    const header = document.createElement('div');
    header.className = 'category-header';
    header.innerHTML = `
      <h2>${cat.label}</h2>
      <span class="category-count">${groupSites.length} ${groupSites.length === 1 ? 'side' : 'sider'}</span>
    `;

    const grid = document.createElement('div');
    grid.className = 'sites-grid';
    for (const site of groupSites) {
      grid.appendChild(createSiteCard(site));
    }

    section.appendChild(header);
    section.appendChild(grid);
    els.container.appendChild(section);
  }
}

function updateProgress() {
  const favPart = state.favorites.size > 0 ? `, ${state.favorites.size} favoritter` : '';
  els.progressSummary.textContent = `${state.visited.size} av ${SITES.length} besøkt${favPart}`;
}

function showRandomSpotlight() {
  const pool = getFilteredSites();
  const list = pool.length > 0 ? pool : SITES;
  const pick = list[Math.floor(Math.random() * list.length)];
  const cat = CATEGORIES.find((c) => c.id === pick.category);

  els.spotlight.classList.remove('hidden');
  els.spotlight.innerHTML = `
    <div class="spotlight-body">
      <span class="spotlight-meta">Tilfeldig forslag: ${cat ? cat.label : ''}</span>
      <h2 class="spotlight-title">${pick.name} (${pick.domain})</h2>
      <p class="spotlight-desc">${pick.desc}</p>
    </div>
    <div class="spotlight-actions">
      <a class="spotlight-link" href="${pick.url}" target="_blank" rel="noopener noreferrer">Åpne ${pick.name} ↗</a>
      <button class="inline-action spotlight-close" type="button">Lukk</button>
    </div>
  `;

  els.spotlight.querySelector('.spotlight-link').addEventListener('click', () => {
    markVisited(pick.id);
  });
  els.spotlight.querySelector('.spotlight-close').addEventListener('click', () => {
    els.spotlight.classList.add('hidden');
  });
}

function resetAllFilters() {
  state.category = 'all';
  state.query = '';
  els.searchInput.value = '';
  renderAll();
}

function renderAll() {
  updateProgress();
  renderTabs();
  renderSites();
}

// Event listeners
els.searchInput.addEventListener('input', (e) => {
  state.query = e.target.value;
  renderSites();
});

els.resetFilters.addEventListener('click', resetAllFilters);
els.emptyReset.addEventListener('click', resetAllFilters);
els.randomBtn.addEventListener('click', showRandomSpotlight);
els.themeToggle.addEventListener('click', toggleTheme);

els.clearProgress.addEventListener('click', () => {
  state.visited.clear();
  state.favorites.clear();
  saveStorage();
  renderAll();
});

window.addEventListener('scroll', () => {
  els.topbar.classList.toggle('is-scrolled', window.scrollY > 8);
}, { passive: true });

document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement !== els.searchInput) {
    e.preventDefault();
    els.searchInput.focus();
  } else if (e.key === 'Escape' && document.activeElement === els.searchInput) {
    els.searchInput.blur();
  }
});

initTheme();
renderAll();
