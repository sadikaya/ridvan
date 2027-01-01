/* Builds the readable pages that search engines and AI assistants use.
   Change the text below, then run: npm run pages */
import fs from 'node:fs';
import vm from 'node:vm';
const SITE = 'https://ridvan.dk', OUT = new URL('../public/', import.meta.url).pathname;

/* Borrow the drawings from the game itself */
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
for (const f of ['i18n', 'art', 'art2']) { vm.runInContext(fs.readFileSync(`${OUT}js/${f}.js`, 'utf8'), ctx); }
const R = ctx.R;

const GAMES = [
  { id: 'monster',
    da: { slug: 'fodr-gumle', h: 'Fodr Gumle: øv plus med et sultent monster', topic: 'Plus', skills: ['plus', 'hovedregning', 'tiervenner'],
      lead: 'Fodr Gumle er et gratis plusspil for børn. Monsteret Gumle vil have præcis et bestemt tal, og barnet vælger mad, så tallene tilsammen rammer det.',
      how: ['Se, hvilket tal Gumle ønsker sig.', 'Tryk på maden. Hvert stykke mad har et tal, som lægges til.', 'Rammer du tallet præcist, danser Gumle. Får han for meget, bøvser han det ud, og du prøver igen.'],
      levels: ['To tal fra 1 til 10', 'Tre tal fra 2 til 12', 'To tal fra 11 til 50', 'Tre tal fra 8 til 60', 'Tre tal fra 25 til 250'],
      why: 'Her skal barnet ikke bare regne et stykke ud, men selv finde de tal, der passer sammen. Det træner overslag og talforståelse. Fra niveau 3 skjules den løbende sum, så den skal holdes i hovedet.' },
    en: { slug: 'feed-gumle', h: 'Feed Gumle: practice addition with a hungry monster', topic: 'Addition', skills: ['addition', 'mental math', 'number bonds'],
      lead: 'Feed Gumle is a free addition game for kids. Gumle the monster wants exactly one number, and the child picks foods that add up to it.',
      how: ['See which number Gumle wants.', 'Tap the foods. Each one has a number that is added on.', 'Hit the number exactly and Gumle dances. Give him too much and he burps it out, and you try again.'],
      levels: ['Two numbers from 1 to 10', 'Three numbers from 2 to 12', 'Two numbers from 11 to 50', 'Three numbers from 8 to 60', 'Three numbers from 25 to 250'],
      why: 'Instead of just working out a sum, the child has to find the numbers that fit together. That trains estimation and number sense. From level 3 the running total is hidden, so it has to be kept in mind.' } },
  { id: 'frog',
    da: { slug: 'froehop', h: 'Frøhop: lær gangetabellerne på en tallinje', topic: 'Gange', skills: ['gange', 'gangetabeller', 'division'],
      lead: 'Frøhop er et gratis gangespil for børn. Frøen hopper et bestemt antal gange, og barnet finder ud af, hvor langt hvert hop skal være for at nå fluen.',
      how: ['Læs, hvor mange gange frøen hopper, og hvilket tal fluen sidder på.', 'Vælg længden på hoppet blandt fire tal.', 'Se frøen hoppe. Hvert landingssted viser et tal i tabellen, for eksempel 7, 14, 21, 28.'],
      levels: ['2-, 5- og 10-tabellen', 'Tabellerne fra 2 til 5', 'Tabellerne op til 8', 'Tabellerne op til 10', 'De svære: 6 til 12'],
      why: 'Gange bliver synligt som lige lange hop på en tallinje. Vælger barnet forkert, ser det præcis, hvor langt frøen nåede, og kan rette sit gæt.' },
    en: { slug: 'frog-hop', h: 'Frog Hop: learn times tables on a number line', topic: 'Multiplication', skills: ['multiplication', 'times tables', 'division'],
      lead: 'Frog Hop is a free times tables game for kids. The frog hops a set number of times, and the child works out how long each hop must be to reach the fly.',
      how: ['Read how many times the frog hops and which number the fly is on.', 'Choose the length of the hop from four numbers.', 'Watch the frog go. Every landing spot shows a number in the table, such as 7, 14, 21, 28.'],
      levels: ['The 2, 5 and 10 times tables', 'Tables from 2 to 5', 'Tables up to 8', 'Tables up to 10', 'The hard ones: 6 to 12'],
      why: 'Multiplication becomes visible as equal hops on a number line. After a wrong choice the child sees exactly how far the frog got, and can adjust the guess.' } },
  { id: 'pizza',
    da: { slug: 'pizzabageren', h: 'Pizzabageren: forstå brøker med pizza', topic: 'Brøker', skills: ['brøker', 'ligeværdige brøker', 'plus med brøker'],
      lead: 'Pizzabageren er et gratis brøkspil for børn. Kunderne bestiller for eksempel 3/4 pizza, og barnet skærer pizzaen og serverer det rigtige antal stykker.',
      how: ['Læs kundens bestilling.', 'Vælg, hvor mange stykker pizzaen skal skæres i.', 'Tryk på de stykker, kunden skal have, og servér.'],
      levels: ['Enkle brøker som 1/2, 1/4 og 2/3', 'Flere brøker som 2/5 og 5/8', 'Ligeværdige brøker: 1/2 af en pizza i 8 stykker', 'Læg brøker sammen med samme nævner', 'Læg brøker sammen med forskellige nævnere, som 1/2 + 1/3'],
      why: 'Barnet ser selv, at 4/8 og 1/2 er lige meget pizza. Nævneren er antallet af stykker, pizzaen er skåret i, og tælleren er dem, kunden får.' },
    en: { slug: 'pizza-shop', h: 'Pizza Shop: understand fractions with pizza', topic: 'Fractions', skills: ['fractions', 'equivalent fractions', 'adding fractions'],
      lead: 'Pizza Shop is a free fractions game for kids. Customers order, say, 3/4 of a pizza, and the child cuts it and serves the right number of slices.',
      how: ["Read the customer's order.", 'Choose how many slices to cut the pizza into.', 'Tap the slices the customer should get, and serve.'],
      levels: ['Simple fractions such as 1/2, 1/4 and 2/3', 'More fractions such as 2/5 and 5/8', 'Equivalent fractions: 1/2 of a pizza cut in 8', 'Adding fractions with the same denominator', 'Adding fractions with different denominators, such as 1/2 + 1/3'],
      why: 'The child sees that 4/8 and 1/2 are the same amount of pizza. The denominator is how many slices the pizza is cut into, and the numerator is how many the customer gets.' } },
  { id: 'meteor',
    da: { slug: 'meteorregn', h: 'Meteorregn: hovedregning med plus, minus, gange og division', topic: 'Hovedregning', skills: ['plus', 'minus', 'gange', 'division', 'hovedregning'],
      lead: 'Meteorregn er et gratis spil i hovedregning for børn. En meteor med et regnestykke falder ned, og barnet skriver svaret for at skyde den i stykker.',
      how: ['Læs regnestykket på meteoren.', 'Skriv svaret på skærmens taltastatur eller på computerens tastatur.', 'Når svaret er rigtigt, skyder raketten af sig selv. Lander meteoren, viser spillet svaret.'],
      levels: ['Plus og minus med små tal', 'Plus og minus op til 90 samt 2-, 5- og 10-tabellen', 'Tabellerne fra 2 til 5 og større plusstykker', 'Tabellerne fra 3 til 10 og division', 'Gange op til 12 × 12 og division'],
      why: 'Et stille tidspres træner at huske svarene hurtigt, men man kan ikke tabe. Stykker, som barnet rammer forkert, kommer oftere igen, til de sidder fast.' },
    en: { slug: 'meteor-shower', h: 'Meteor Shower: mental math with all four operations', topic: 'Mental math', skills: ['addition', 'subtraction', 'multiplication', 'division', 'mental math'],
      lead: 'Meteor Shower is a free mental math game for kids. A meteor carrying a problem falls from the sky, and the child types the answer to blast it.',
      how: ['Read the problem on the meteor.', 'Type the answer on the on-screen number pad or the keyboard.', 'When the answer is right, the rocket fires by itself. If the meteor lands, the game shows the answer.'],
      levels: ['Addition and subtraction with small numbers', 'Addition and subtraction up to 90, plus the 2, 5 and 10 tables', 'Tables from 2 to 5 and bigger additions', 'Tables from 3 to 10 and division', 'Multiplication up to 12 × 12 and division'],
      why: 'Gentle time pressure trains quick recall, but there is no way to lose. Problems the child misses come back more often until they stick.' } },
  { id: 'clock',
    da: { slug: 'kukuret', h: 'Kukuret: lær klokken på dansk', topic: 'Klokken', skills: ['klokken', 'analogt ur', 'digital tid', 'tidsregning'],
      lead: 'Kukuret er et gratis spil, hvor børn lærer klokken. Barnet stiller viserne på et kukur efter danske udtryk som "halv fire" og "fem minutter i halv seks".',
      how: ['Læs, hvad klokken skal være.', 'Træk i viserne, eller brug knapperne. Den røde viser er timer, den blå er minutter.', 'Tryk Klar. Er det rigtigt, springer kukkeren ud.'],
      levels: ['Hele og halve timer', 'Kvart over og kvart i', 'Alle fem minutter, også "i halv" og "over halv"', 'Digital tid, for eksempel 15:40', 'Tidsregning: hvornår slutter filmen?'],
      why: 'På dansk betyder "halv fire" 3:30, og det driller mange børn. Timeviseren flytter sig rigtigt med minutterne, så barnet ser, at den står midt mellem 3 og 4.' },
    en: { slug: 'cuckoo-clock', h: 'Cuckoo Clock: learn to tell the time', topic: 'Telling time', skills: ['telling time', 'analog clock', 'digital time', 'elapsed time'],
      lead: 'Cuckoo Clock is a free game where kids learn to tell the time. The child sets the hands of a cuckoo clock to times such as "quarter past five".',
      how: ['Read what time it should be.', 'Drag the hands, or use the buttons. The red hand is hours, the blue hand is minutes.', 'Press Done. If it is right, the cuckoo pops out.'],
      levels: ['Whole and half hours', 'Quarter past and quarter to', 'Every five minutes', 'Digital 24-hour time, such as 15:40', 'Elapsed time: when does the film end?'],
      why: 'The hour hand moves correctly with the minutes, so the child can see that at half past three it stands midway between 3 and 4.' } },
  { id: 'shop',
    da: { slug: 'koebmanden', h: 'Købmanden: regn med penge og byttepenge', topic: 'Penge', skills: ['penge', 'kroner', 'byttepenge', 'plus og minus'],
      lead: 'Købmanden er et gratis pengespil for børn. Barnet betaler med danske mønter og sedler og giver kunderne de rigtige byttepenge tilbage.',
      how: ['Se, hvad varen koster, eller hvad kunden betaler med.', 'Læg mønter og sedler på disken. Tryk på dem igen for at tage dem tilbage.', 'Giv pengene, når beløbet passer.'],
      levels: ['Betal op til 20 kr.', 'Betal op til 99 kr.', 'Køb to ting på én gang', 'Giv byttepenge tilbage på 50 eller 100 kr.', 'To varer og byttepenge på 200 kr.'],
      why: 'Penge gør plus og minus til noget, barnet kender fra hverdagen. Der er mange måder at lægge det samme beløb på, og de er alle rigtige.' },
    en: { slug: 'corner-shop', h: 'Corner Shop: count money and give change', topic: 'Money', skills: ['money', 'giving change', 'addition', 'subtraction'],
      lead: 'Corner Shop is a free money game for kids. The child pays with Danish coins and notes and gives customers the right change.',
      how: ['See what the item costs, or what the customer pays with.', 'Put coins and notes on the counter. Tap them again to take them back.', 'Hand over the money when the amount is right.'],
      levels: ['Pay up to 20 kr.', 'Pay up to 99 kr.', 'Buy two things at once', 'Give change from 50 or 100 kr.', 'Two items and change from 200 kr.'],
      why: 'Money turns addition and subtraction into something familiar. There are many ways to make the same amount, and all of them are right.' } },
  { id: 'garden',
    da: { slug: 'kaninhaven', h: 'Kaninhaven: areal og omkreds for børn', topic: 'Areal og omkreds', skills: ['areal', 'omkreds', 'gange', 'geometri'],
      lead: 'Kaninhaven er et gratis spil om areal og omkreds. Barnet tegner en have på et gitter, så den får det rigtige antal felter eller meter hegn.',
      how: ['Læs, hvor stor haven skal være.', 'Træk hen over jorden for at tegne et rektangel, eller brug knapperne.', 'Tryk Klar. Passer haven, gror der gulerødder i alle felter.'],
      levels: ['Små arealer', 'Arealer op til 60 felter', 'Omkreds: et hegn med en bestemt længde', 'Areal, hvor den ene side er givet', 'Areal og omkreds på samme tid'],
      why: 'Areal er felterne indeni, og omkreds er hegnet udenom. Ofte passer flere haver, for eksempel 3 × 4 og 2 × 6, og det viser, at forskellige former kan være lige store.' },
    en: { slug: 'bunny-garden', h: 'Bunny Garden: area and perimeter for kids', topic: 'Area and perimeter', skills: ['area', 'perimeter', 'multiplication', 'geometry'],
      lead: 'Bunny Garden is a free game about area and perimeter. The child draws a garden on a grid with the right number of squares or metres of fence.',
      how: ['Read how big the garden should be.', 'Drag across the soil to draw a rectangle, or use the buttons.', 'Press Done. If the garden fits, carrots grow in every square.'],
      levels: ['Small areas', 'Areas up to 60 squares', 'Perimeter: a fence of a given length', 'Area with one side given', 'Area and perimeter at the same time'],
      why: 'Area is the squares inside, and perimeter is the fence around. Often several gardens work, such as 3 × 4 and 2 × 6, which shows that different shapes can be the same size.' } },
  { id: 'duel',
    da: { slug: 'duel', h: 'Duel for to: matematikspil for to spillere på én skærm', topic: 'For to spillere', skills: ['plus', 'minus', 'gange', 'division'],
      lead: 'Duel for to er et gratis matematikspil for to spillere på samme tablet eller computer. Hvert rigtigt svar trækker Gumle over mod din side.',
      how: ['Vælg hvert jeres niveau, og tryk Klar.', 'Svar på jeres egne regnestykker ved at vælge mellem fire svar.', 'Først til 8 rigtige vinder. Et forkert svar giver en kort pause.'],
      levels: ['Plus og minus med små tal', 'Plus og minus op til 90 samt 2-, 5- og 10-tabellen', 'Tabellerne fra 2 til 5', 'Tabellerne fra 3 til 10 og division', 'Gange op til 12 × 12 og division'],
      why: 'Fordi I har hver jeres niveau, kan et barn og en voksen eller to søskende spille lige op. Ligger tabletten fladt på bordet i højformat, vender den ene side om, så I kan sidde over for hinanden.' },
    en: { slug: 'duel-for-two', h: 'Duel for Two: a two-player math game on one screen', topic: 'Two players', skills: ['addition', 'subtraction', 'multiplication', 'division'],
      lead: 'Duel for Two is a free math game for two players on the same tablet or computer. Every right answer pulls Gumle towards your side.',
      how: ['Pick a level each and press Done.', 'Answer your own problems by choosing between four answers.', 'First to 8 right answers wins. A wrong answer costs a short break.'],
      levels: ['Addition and subtraction with small numbers', 'Addition and subtraction up to 90, plus the 2, 5 and 10 tables', 'Tables from 2 to 5', 'Tables from 3 to 10 and division', 'Multiplication up to 12 × 12 and division'],
      why: 'Because each player has a separate level, a child and an adult, or two siblings, can play on even terms. With a tablet flat on the table in portrait, one side turns around so you can sit facing each other.' } },
  { id: 'boss',
    da: { slug: 'boss-slottet', h: 'Boss-slottet: alle fire regnearter i én kamp', topic: 'Blandet regning', skills: ['plus', 'minus', 'gange', 'division', 'hovedregning'],
      lead: 'Boss-slottet er et gratis matematikspil, hvor børn blander plus, minus, gange og division for at slå tre bosser. De låses op med stjerner fra de andre spil.',
      how: ['Saml stjerner i de andre spil. Bosserne vågner ved 15, 30 og 45 stjerner.', 'Regn stykket ud, og skriv svaret for at kaste mad på bossen.', 'Er du for langsom, mister Gumle et hjerte. Løber hjerterne tør, får han ny energi, og kampen fortsætter.'],
      levelsTitle: 'De tre bosser', levels: ['Slimkongen: plus og minus op til 60 samt 2-, 5- og 10-tabellen', 'Istrolden: plus og minus op til 120 samt tabellerne fra 2 til 6', 'Dragen Drøn: større tal og tabellerne fra 3 til 10'],
      why: 'Når regnearterne blandes, skal barnet selv holde øje med, om der står plus, minus, gange eller division. Man kan ikke tabe, og hver boss giver en særlig hat til Gumle.' },
    en: { slug: 'boss-castle', h: 'Boss Castle: all four operations in one battle', topic: 'Mixed practice', skills: ['addition', 'subtraction', 'multiplication', 'division', 'mental math'],
      lead: 'Boss Castle is a free math game where kids mix addition, subtraction, multiplication and division to beat three bosses, unlocked with stars from the other games.',
      how: ['Collect stars in the other games. The bosses wake up at 15, 30 and 45 stars.', 'Solve the problem and type the answer to throw food at the boss.', 'If you are too slow, Gumle loses a heart. When the hearts run out he gets new energy and the fight goes on.'],
      levelsTitle: 'The three bosses', levels: ['The Slime King: addition and subtraction up to 60, plus the 2, 5 and 10 tables', 'The Ice Troll: addition and subtraction up to 120, plus tables from 2 to 6', 'Boom the Dragon: bigger numbers and tables from 3 to 10'],
      why: 'When the operations are mixed, the child has to notice whether it says plus, minus, times or divide. There is no way to lose, and each boss gives Gumle a special hat.' } }
];

const UI = {
  da: { base: '/spil/', home: '/', all: 'Alle spil', play: 'Spil nu', playBoss: 'Saml stjerner, og find slottet', how: 'Sådan spiller man', levels: 'De fem niveauer', why: 'Derfor virker det', good: 'Godt at vide', more: 'Flere spil', other: 'English', practise: 'Træner',
    facts: ['Gratis, uden reklamer eller konto', 'Virker i browseren på tablet, telefon og computer', 'Spillet går selv op i niveau efter tre rigtige i træk og ned efter to svære', 'Virker uden internet, når siden har været åbnet én gang'],
    bossFacts: 'Sværhedsgraden følger bossen og ikke et niveau',
    title: 'Gratis matematikspil for børn', desc: 'Se alle ni matematikspil på ridvan.dk, og læs, hvad hvert spil træner: plus, gange, division, brøker, klokken, penge og areal. Gratis og uden reklamer.',
    lead: 'ridvan.dk er ni gratis matematikspil i tegneseriestil, på dansk og engelsk. Spillene passer bedst til børn på cirka 7 til 11 år og kører direkte i browseren.',
    who: 'Hvem er det til?', whoText: ['Spillene passer til børn, der er ved at lære plus og minus, gangetabeller, division, brøker, klokken eller at regne med penge. Hvert spil har fem niveauer, så det både kan bruges af den, der lige er begyndt, og den, der vil udfordres. I Boss-slottet bliver bosserne sværere i stedet.', 'Man kan ikke tabe. Svarer barnet forkert, viser spillet, hvad der skete, og man prøver igen. Opgaver, der driller, kommer oftere igen i de fleste spil.'],
    safe: 'Er det trygt?', safeText: ['Ja. Der er ingen reklamer, ingen konto og ingen chat. Stjerner og resultater gemmes kun i den browser, barnet spiller i. Siden "Til de voksne" viser, hvad der er øvet, og hvad der driller.'],
    privacy: { path: '/privatliv/', name: 'Privatliv', desc: 'Sådan passer ridvan.dk på privatlivet: ingen konto, reklamer eller cookies. Spilresultater bliver i browseren.',
      lead: 'Man kan spille uden at fortælle, hvem man er. Der er ingen konto, reklamer, chat eller cookies.',
      parts: [['Det bliver på jeres enhed', 'Stjerner, hatte, niveauer, sprog og lyd, og hvilke opgaver der er øvet, gemmes i browseren. Spillene gemmes også, så de virker uden internet. Intet af det sendes til os.'],
        ['Besøgstal', 'Vi tæller, hvor mange gange siderne bliver åbnet, så vi kan se, om de bliver brugt. Browseren sender en kort besked til vores egen tæller, Scalable Analytics, på collect.analytics.tools.scalable.dk. Beskeden siger kun, at en side på ridvan.dk blev åbnet, ikke hvilken side eller hvilket spil. Vi gemmer ét samlet tal pr. dag i en database i EU i 90 dage. Tallet viser ikke land, enhed, svar eller resultater.'],
        ['Slå tælleren fra', 'Slå Global Privacy Control eller Do Not Track til i browseren, så bliver besøget ikke talt med. Spillene virker også, hvis tælleren er blokeret.'],
        ['Når siden hentes', 'Siden og tælleren ligger hos Cloudflare. Som på alle hjemmesider får serveren enhedens IP-adresse og oplysninger om browseren for at kunne svare. Det kan ske uden for EU. Vi gemmer dem ikke sammen med besøgstallet. <a href="https://www.cloudflare.com/privacypolicy/">Læs Cloudflares privatlivspolitik</a>.'],
        ['Slet det igen', 'Tryk på "Slet alt" under <a href="/?lang=da#grown">Til de voksne</a> for at slette stjerner og resultater. Ryd browserens data for ridvan.dk for at slette det hele.'],
        ['Kontakt', 'Siden drives af ridvan.dk. Har du spørgsmål om siden eller privatliv, så skriv til <!--email_off--><a href="mailto:kontakt@ridvan.dk">kontakt@ridvan.dk</a><!--/email_off-->. Vi bruger kun din mail til at svare dig.']] } },
  en: { base: '/en/', home: '/?lang=en', all: 'All games', play: 'Play now', playBoss: 'Collect stars and find the castle', how: 'How to play', levels: 'The five levels', why: 'Why it works', good: 'Good to know', more: 'More games', other: 'Dansk', practise: 'Practices',
    facts: ['Free, with no ads or account', 'Runs in the browser on tablets, phones and computers', 'Moves up a level after three right in a row, and down after two tricky ones', 'Works offline once the site has been opened'],
    bossFacts: 'The difficulty follows the boss instead of a level',
    title: 'Free math games for kids', desc: 'Nine free math games for kids: addition, subtraction, times tables, division, fractions, telling time, money and area. No ads or accounts.',
    lead: 'ridvan.dk is nine free cartoon math games in English and Danish. They suit children of roughly 7 to 11 best and run right in the browser.',
    who: 'Who is it for?', whoText: ['The games suit children who are learning addition and subtraction, times tables, division, fractions, telling time or counting money. Each game has five levels, so it works both for beginners and for those who want a challenge. In Boss Castle, the bosses get harder instead.', 'There is no way to lose. After a wrong answer the game shows what happened, and you try again. In most of the games, tricky problems come back more often.'],
    safe: 'Is it safe?', safeText: ['Yes. There are no ads, no account and no chat. Stars and results are saved only in the browser the child plays in. The "For grown-ups" page shows what has been practiced and what is tricky.'],
    privacy: { path: '/en/privacy/', name: 'Privacy', desc: 'How ridvan.dk protects privacy: no accounts, ads or cookies. Game results stay in the browser.',
      lead: 'You can play without telling us who you are. There are no accounts, ads, chat or cookies.',
      parts: [['What stays on your device', 'Stars, hats, levels, language and sound settings, and which problems have been practiced are saved in the browser. The games are saved too, so they work offline. None of it is sent to us.'],
        ['Visitor statistics', 'We count how many times the pages are opened, to see whether they are used. The browser sends a short message to our own counter, Scalable Analytics, at collect.analytics.tools.scalable.dk. It only says that a page on ridvan.dk was opened, not which page or game. We keep one total per day in a database in the EU for 90 days. The total does not show country, device, answers or results.'],
        ['Turning the counter off', 'Turn on Global Privacy Control or Do Not Track in the browser, and the visit is not counted. The games also work if the counter is blocked.'],
        ['When the site loads', 'The site and the counter are hosted by Cloudflare. As with every website, the server receives the IP address of the device and details about the browser so it can answer. This can happen outside the EU. We do not store them with the visitor count. <a href="https://www.cloudflare.com/privacypolicy/">Read the Cloudflare privacy policy</a>.'],
        ['Deleting it', 'Press "Delete everything" under <a href="/?lang=en#grown">For grown-ups</a> to delete stars and results. To remove everything, clear the browser data for ridvan.dk.'],
        ['Contact', 'This site is run by ridvan.dk. Questions about the site or privacy? Write to <!--email_off--><a href="mailto:kontakt@ridvan.dk">kontakt@ridvan.dk</a><!--/email_off-->. We only use your email to reply to you.']] } }
};

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const url = (g, l) => UI[l].base + g[l].slug + '/';
const name = (g, l) => R.text[l][g.id];
const playUrl = (g, l) => `/?lang=${l}${g.id === 'boss' ? '' : '#' + g.id}`;
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const list = (a, tag = 'ul') => `<${tag}>${a.map(x => `<li>${esc(x)}</li>`).join('')}</${tag}>`;
const tiles = (l, skip) => `<nav class="tiles" aria-label="${UI[l].all}">${GAMES.filter(g => g !== skip).map(g => `<a href="${url(g, l)}">${g.id === 'boss' ? R.castle : R.place[g.id]}<b>${esc(name(g, l))}</b><span>${esc(g[l].topic)}</span></a>`).join('')}</nav>`;

const page = ({ l, path, alt, title, desc, body, data }) => {
  const u = UI[l], da = l === 'da' ? path : alt, en = l === 'en' ? path : alt;
  const html = `<!DOCTYPE html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${path}">
<link rel="alternate" hreflang="da" href="${SITE}${da}">
<link rel="alternate" hreflang="en" href="${SITE}${en}">
<link rel="alternate" hreflang="x-default" href="${SITE}${en}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="ridvan.dk">
<meta property="og:locale" content="${l === 'da' ? 'da_DK' : 'en_US'}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}/images/share-${l}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#5ec8f2">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/css/pages.css">
<script defer src="/flags.js"></script>
<script defer src="/js/count.js"></script>
${data.map(ld).join('\n')}
</head>
<body>
<header><a class="logo" href="${u.home}">Ridvan</a><a href="${u.base}">${u.all}</a><a href="${alt}" lang="${l === 'da' ? 'en' : 'da'}" hreflang="${l === 'da' ? 'en' : 'da'}">${u.other}</a></header>
${body}
<footer><a href="${u.home}">ridvan.dk</a><a href="${u.privacy.path}">${u.privacy.name}</a></footer>
</body>
</html>
`;
  fs.mkdirSync(OUT + path, { recursive: true });
  fs.writeFileSync(`${OUT}${path}index.html`, html);
};

const paths = [];
for (const l of ['da', 'en']) {
  const u = UI[l], o = l === 'da' ? 'en' : 'da';
  for (const g of GAMES) {
    const x = g[l], path = url(g, l), img = `/images/${g.id}-${l}.webp`, facts = g.id === 'boss' ? [...u.facts.slice(0, 2), u.bossFacts, u.facts[3]] : g.id === 'duel' ? [...u.facts.slice(0, 2), u.facts[3]] : u.facts;
    paths.push([path, url(g, o), l]);
    page({ l, path, alt: url(g, o), title: x.h, desc: x.lead,
      data: [
        { '@context': 'https://schema.org', '@type': ['LearningResource', 'VideoGame'], name: name(g, l), headline: x.h, description: x.lead, url: SITE + path, image: SITE + img, inLanguage: l, isAccessibleForFree: true, learningResourceType: l === 'da' ? 'Spil' : 'Game', teaches: x.skills, typicalAgeRange: '7-11', gamePlatform: 'Web browser', playMode: g.id === 'duel' ? 'https://schema.org/MultiPlayer' : 'https://schema.org/SinglePlayer', isPartOf: { '@type': 'WebSite', name: 'ridvan.dk', url: SITE + '/' } },
        { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: u.all, item: SITE + u.base }, { '@type': 'ListItem', position: 2, name: name(g, l), item: SITE + path }] }],
      body: `<main><section class="top"><div><h1>${esc(x.h)}</h1><p class="lead">${esc(x.lead)}</p><a class="btn" href="${playUrl(g, l)}">${g.id === 'boss' ? u.playBoss : u.play}</a><p class="skills">${u.practise}: ${esc(x.skills.join(', '))}</p></div>
<img src="${img}" width="1120" height="700" alt="${esc(`${name(g, l)}: ${x.topic.toLowerCase()}`)}"></section>
<section class="cols"><div><h2>${u.how}</h2>${list(x.how, 'ol')}</div><div><h2>${x.levelsTitle || u.levels}</h2>${list(x.levels, 'ol')}</div><div><h2>${u.why}</h2><p>${esc(x.why)}</p></div><div><h2>${u.good}</h2>${list(facts)}</div></section>
<section class="more"><h2>${u.more}</h2>${tiles(l, g)}</section></main>` });
  }
  paths.push([u.base, UI[o].base, l]);
  page({ l, path: u.base, alt: UI[o].base, title: `${u.title} | ridvan.dk`, desc: u.desc,
    data: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: u.title, description: u.desc, url: SITE + u.base, inLanguage: l, isPartOf: { '@type': 'WebSite', name: 'ridvan.dk', url: SITE + '/' }, mainEntity: { '@type': 'ItemList', itemListElement: GAMES.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: name(g, l), url: SITE + url(g, l) })) } }],
    body: `<main><section class="top"><div><h1>${u.title}</h1><p class="lead">${esc(u.lead)}</p><a class="btn" href="${u.home}">${u.play}</a></div><img src="/images/share-${l}.jpg" width="1200" height="630" alt="ridvan.dk"></section>
<section class="more"><h2>${u.all}</h2><ul class="full">${GAMES.map(g => `<li><a href="${url(g, l)}">${g.id === 'boss' ? R.castle : R.place[g.id]}</a><div><h3><a href="${url(g, l)}">${esc(name(g, l))}</a></h3><p>${esc(g[l].lead)}</p></div></li>`).join('')}</ul></section>
<section class="cols"><div><h2>${u.who}</h2>${u.whoText.map(p => `<p>${esc(p)}</p>`).join('')}</div><div><h2>${u.safe}</h2>${u.safeText.map(p => `<p>${esc(p)}</p>`).join('')}${list(u.facts)}</div></section></main>` });
}

for (const l of ['da', 'en']) {
  const p = UI[l].privacy, alt = UI[l === 'da' ? 'en' : 'da'].privacy.path;
  paths.push([p.path, alt, l]);
  page({ l, path: p.path, alt, title: `${p.name} | ridvan.dk`, desc: p.desc, data: [],
    body: `<main><section class="top one"><div><h1>${p.name}</h1><p class="lead">${p.lead}</p></div></section>
<section class="cols">${p.parts.map(([h, x]) => `<div><h2>${h}</h2><p>${x}</p></div>`).join('')}</section></main>` });
}

/* One page for wrong addresses, in both languages */
fs.writeFileSync(OUT + '404.html', `<!DOCTYPE html>
<html lang="da">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Siden findes ikke | ridvan.dk</title>
<meta name="robots" content="noindex">
<meta name="theme-color" content="#5ec8f2">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/css/pages.css">
</head>
<body>
<header><a class="logo" href="/">Ridvan</a></header>
<main><section class="top one"><div><h1>Ups! Her er ingen spil</h1><p class="lead">Siden findes ikke. Men Gumle venter på dig derhjemme.</p><a class="btn" href="${UI.da.home}">Til spillene</a></div></section>
<section class="cols"><div lang="en"><h2>Oops! No games here</h2><p>This page does not exist. But Gumle is waiting for you at home.</p><a class="btn" href="${UI.en.home}">Go to the games</a></div></section></main>
<footer><a href="${UI.da.base}">${UI.da.all}</a><a href="${UI.en.base}" lang="en">${UI.en.all}</a></footer>
</body>
</html>
`);

const both = [['/', null, 'da'], ...paths];
fs.writeFileSync(OUT + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${both.map(([p, alt, l]) => `<url><loc>${SITE}${p}</loc>${alt ? `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${p}"/><xhtml:link rel="alternate" hreflang="${l === 'da' ? 'en' : 'da'}" href="${SITE}${alt}"/>` : ''}</url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(OUT + 'robots.txt', `User-agent: *\nContent-Signal: search=yes, ai-input=yes\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(OUT + 'llms.txt', `# ridvan.dk\n\n> ${UI.en.lead} ${UI.en.desc}\n\n- Price: free. No ads, accounts or chat.\n- Languages: Danish and English.\n- Platform: any modern browser on tablet, phone or computer. Works offline after the first visit.\n- Progress is stored only in the browser.\n- Privacy: ${SITE}${UI.en.privacy.path}\n\n${['en', 'da'].map(l => `## ${UI[l].title} (${l === 'en' ? 'English' : 'dansk'})\n\n${GAMES.map(g => `- [${name(g, l)}](${SITE}${url(g, l)}): ${g[l].lead}`).join('\n')}`).join('\n\n')}\n`);
console.log(both.length, 'addresses in the sitemap');
