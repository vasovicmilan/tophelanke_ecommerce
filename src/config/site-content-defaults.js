// Početni sadržaj (SiteContent singleton) za TopHelanke. Upisuje se u bazu jednom, pri prvom
// pokretanju; posle toga se sve menja u adminu (/admin/sajt/sadrzaj), bez izmene koda.
// Pravni tekstovi su polazna verzija i treba da ih pregleda pravnik.

export const DEFAULT_ABOUT = {
  intro:
    "TopHelanke je online prodavnica ženske garderobe iz Novog Sada - helanke, fitness kompleti, trenerke, kupaći kostimi i još mnogo toga, u veličinama od XS do 4XL.",
  sections: [
    {
      title: "Šta nudimo",
      paragraphs: [
        "U ponudi su helanke, farmerice, pantalone, trenerke, fitness kompleti, majice, šorcevi, haljine, kupaći kostimi i donji veš. Želimo da svaka žena pronađe svoj model, veličinu i boju.",
      ],
    },
    {
      title: "Kako poslujemo",
      list: [
        "<strong>Veličine od XS do 4XL</strong> - kod svakog artikla navodimo dostupne veličine, boje i materijal",
        "<strong>Slanje ponedeljkom, sredom i petkom</strong> preko Post Express-a, isporuka do 72 sata od slanja",
        "<strong>Zamena i povraćaj</strong> u roku od 14 dana od prijema",
        "<strong>Poručivanje sa nalogom ili bez njega</strong> - uz nalog pratite status i istoriju porudžbina",
      ],
    },
    {
      title: "Kontakt",
      paragraphs: [
        'Sedište nam je u Novom Sadu, Boška Vrebalova 26. Za pitanja o veličinama, modelima i porudžbinama javite nam se preko <a href="/kontakt">kontakt stranice</a>.',
      ],
    },
  ],
};

export const DEFAULT_FAQ = {
  items: [
    { pitanje: "Kako da poručim?", odgovor: "Izaberite artikal, boju i veličinu, dodajte u korpu i popunite podatke za dostavu. Na email stiže link za potvrdu - porudžbina važi tek kada je potvrdite." },
    { pitanje: "Kada šaljete pakete i koliko traje dostava?", odgovor: "Porudžbine šaljemo ponedeljkom, sredom i petkom preko Post Express-a. Isporuka traje do 72 sata od slanja." },
    { pitanje: "Koliko košta dostava?", odgovor: "Cena dostave prikazuje se u korpi i pre slanja porudžbine." },
    { pitanje: "Kako se plaća porudžbina?", odgovor: "Plaćanje karticom na sajtu trenutno nije dostupno. Način plaćanja potvrđujemo uz porudžbinu." },
    { pitanje: "Kako da izaberem veličinu?", odgovor: "Kod artikla pogledajte dostupne veličine i mere u centimetrima, kada su navedene. Ako niste sigurni, pošaljite nam poruku pre poručivanja." },
    { pitanje: "Da li mogu da zamenim veličinu ili boju?", odgovor: "Da, zamena je moguća u roku od 14 dana od prijema, ako artikal nije nošen ni oštećen. Javite nam se sa brojem porudžbine." },
    { pitanje: "Mogu li da vratim artikal i dobijem novac?", odgovor: "Da. Imate pravo da odustanete od kupovine u roku od 14 dana od prijema, bez navođenja razloga. Detalji su u Uslovima korišćenja." },
    { pitanje: "Da li moram da imam nalog?", odgovor: "Ne, možete poručiti i kao gost. Uz nalog pratite status porudžbina i čuvate adrese." },
    { pitanje: "Kako funkcioniše partnerski program?", odgovor: 'Delite svoj referalni link i zarađujete proviziju od porudžbina ostvarenih preko njega. Detalji su na stranici <a href="/partnerski-program">Partnerski program</a>.' },
  ],
};

export const DEFAULT_PRIVACY_POLICY = {
  lastUpdated: "5. decembar 2026.",
  intro:
    "Ova Politika privatnosti objašnjava kako TopHelanke prikuplja, koristi, čuva i štiti vaše podatke prilikom korišćenja našeg sajta i kupovine u našoj online prodavnici.",
  sections: [
    {
      title: "1. Ko je rukovalac podacima",
      paragraphs: [
        'Rukovalac podataka o ličnosti je <strong>Arius Systems - Top Helanke</strong>, Boška Vrebalova 26, 21000 Novi Sad, Srbija, PIB 100154658, matični broj 07566905.',
        'Za sva pitanja u vezi sa zaštitom podataka možete nas kontaktirati putem email adrese <a href="mailto:top.helanke.ns@gmail.com">top.helanke.ns@gmail.com</a>.',
      ],
    },
    {
      title: "2. Koje podatke prikupljamo",
      paragraphs: ["U zavisnosti od načina na koji koristite naš sajt i usluge, možemo obraditi sledeće kategorije podataka:"],
      subsections: [
        {
          title: "Podaci o identitetu i kontaktu",
          list: [
            "ime i prezime",
            "email adresa",
            "broj telefona",
            "podaci koje nam dobrovoljno pošaljete putem kontakt forme, forme za utisak klijenata ili prijave na newsletter",
          ],
        },
        {
          title: "Podaci o nalogu",
          list: [
            "lozinka u heširanom obliku (nikada u čistom tekstu)",
            "status naloga, datum poslednje prijave i informacije o načinu registracije (email ili Google nalog)",
            "podaci profila, uključujući avatar ako ga postavite",
            "sadržaj korpe (proizvodi i količine) - čuva se na vašem nalogu radi lakšeg nastavka kupovine",
          ],
        },
        {
          title: "Podaci o porudžbinama i dostavi",
          list: [
            "adresa za dostavu (ulica i broj čuvaju se u šifrovanom obliku; grad i poštanski broj u čitljivom obliku radi obračuna dostave)",
            "broj telefona za dostavu (čuva se u šifrovanom obliku)",
            "sadržaj porudžbine - izabrani proizvodi, varijante, količine i cene",
            "status porudžbine i istorija promena statusa (na čekanju, u obradi, poslato, dostavljeno, otkazano, vraćeno)",
            "informacije o primenjenom kuponu i ostvarenom popustu",
            "napomena koju unesete prilikom naručivanja",
          ],
        },
        {
          title: "Tehnički podaci",
          list: [
            "IP adresa, tip pregledača i operativnog sistema",
            "podaci o sesiji (kolačići neophodni za prijavu, korpu gosta i bezbednost)",
            "podaci o pristupu sajtu u svrhu bezbednosti i sprečavanja zloupotrebe",
          ],
        },
      ],
    },
    {
      title: "3. Kako prikupljamo podatke",
      paragraphs: [
        "Podatke dobijamo direktno od vas kada se registrujete, prijavite, naručite proizvod, pošaljete kontakt poruku, ostavite utisak, prijavite se na newsletter ili ažurirate profil.",
        "Porudžbinu možete napraviti i kao gost, bez prethodne registracije - u tom slučaju koristimo podatke koje unesete u formi za naplatu. Ako email adresa već postoji u našem sistemu, porudžbina će biti povezana sa postojećim nalogom; ako ne postoji, nalog se automatski kreira kako biste kasnije mogli da pratite status porudžbine, o čemu ćete biti obavešteni email porukom.",
        "Ako se registrujete ili prijavite putem Google naloga, od Google-a primamo osnovne podatke profila (email, ime, prezime i identifikator naloga) u skladu sa vašim dozvolama.",
      ],
    },
    {
      title: "4. Svrha i pravni osnov obrade",
      paragraphs: ["Vaše podatke obrađujemo isključivo u sledeće svrhe:"],
      list: [
        "obradu, potvrđivanje, pripremu, isporuku i eventualno otkazivanje ili vraćanje porudžbina proizvoda",
        "vođenje korisničkog naloga i pružanje pristupa istoriji porudžbina",
        "čuvanje korpe i sačuvanih adresa radi lakšeg nastavka i ponavljanja kupovine",
        "slanje servisnih obaveštenja (potvrda porudžbine, promena statusa, otkazivanje, reset lozinke, aktivacija naloga)",
        "odgovaranje na vaše upite poslate putem kontakt forme",
        "slanje newsletter-a, ukoliko ste se na njega prijavili",
        "moderaciju i objavljivanje utisaka kupaca koje pošaljete",
        "obezbeđivanje bezbednosti sajta, sprečavanje zloupotrebe i poštovanje pravnih (uključujući računovodstvenih i poreskih) obaveza",
      ],
      closingParagraphs: [
        "Pravni osnov obrade obuhvata: izvršenje ugovora ili prethodne radnje na vaš zahtev (naručivanje proizvoda), vašu saglasnost (newsletter, kontakt forma, objava utiska), legitimni interes (bezbednost sajta i sprečavanje zloupotrebe) i ispunjenje zakonskih obaveza (npr. čuvanje računovodstvene dokumentacije o izvršenim porudžbinama).",
      ],
    },
    {
      title: "5. Kolačići i sesije",
      paragraphs: [
        "Naš sajt koristi neophodne kolačiće za rad sesije, CSRF zaštitu i bezbednu prijavu korisnika. Sesije se čuvaju u bazi podataka i ističu nakon 14 dana neaktivnosti.",
        "Ako niste prijavljeni, sadržaj korpe privremeno se čuva u vašoj sesiji (kolačić) dok ne završite ili napustite kupovinu, odnosno dok sesija ne istekne. Ako se prijavite ili registrujete, sadržaj korpe iz sesije prenosi se na vaš nalog.",
        'Ako na sajt dođete putem linka jednog od naših partnera (sadrži parametar <code>?code=</code>), čuvamo kolačić koji beleži taj kod u trajanju od 30 dana, kako bismo eventualnu kasniju kupovinu mogli pripisati tom partneru radi obračuna provizije. Ovaj kolačić ne prati vašu aktivnost van našeg sajta i ne koristi se ni za šta osim za taj obračun.',
        "Ne koristimo kolačiće za oglašavanje trećih strana. Analitički ili marketing kolačići ne koriste se u trenutnoj verziji sajta, osim ako to posebno ne obavestimo i ne zatražimo vašu saglasnost.",
      ],
    },
    {
      title: "6. Deljenje podataka sa trećim licima",
      paragraphs: ["Vaše podatke ne prodajemo i ne iznajmljujemo. Deljenje podataka vršimo samo u neophodnoj meri, i to sa:"],
      list: [
        "<strong>Google LLC</strong> - ako koristite prijavu putem Google naloga",
        "<strong>pružaocem email usluge</strong> - za slanje transakcionih poruka (potvrde porudžbina, reset lozinke i sl.)",
        "<strong>kurirskom službom ili dostavljačem</strong> - kada naručite proizvod, ime, adresa za dostavu i telefon prosleđuju se dostavljaču isključivo radi izvršenja isporuke",
        "<strong>pružaocem hostinga i baze podataka</strong> - za tehničko skladištenje i rad aplikacije",
        "<strong>našim partnerima u okviru partnerskog programa</strong> - ako ste do nas došli putem partnerovog linka, partner u svom nalogu vidi da je do kupovine došlo preko njegovog referalnog koda i osnovne podatke o vrednosti transakcije, isključivo radi obračuna provizije - ne i vaše lične kontakt podatke",
      ],
      closingParagraphs: [
        "Vaše podatke ne prodajemo i ne iznajmljujemo trećim licima u marketinške svrhe.",
        "Interne obaveštenja našem timu (o novim porudžbinama i porukama kupaca) mogu se slati putem Telegram servisa u svrhu operativnog praćenja rada. Ovi podaci se koriste isključivo u naše poslovne svrhe.",
        "Pojedini osetljivi podaci (adresa za dostavu, broj telefona, tekst kontakt poruke) čuvaju se u šifrovanom obliku radi dodatne zaštite.",
      ],
    },
    {
      title: "7. Period čuvanja podataka",
      list: [
        "podaci o nalogu - dok nalog postoji, odnosno dok ne zatražite brisanje",
        "podaci o porudžbinama - u periodu neophodnom za poslovanje, knjigovodstvo i rešavanje eventualnih reklamacija, a u skladu sa važećim računovodstvenim i poreskim propisima",
        "sačuvane adrese za dostavu - dok ih ne uklonite sa naloga ili dok nalog postoji",
        "kontakt poruke - dok je potrebno da odgovorimo i rešimo vaš upit",
        "newsletter pretplata - dok ste prijavljeni; nakon odjave podaci se arhiviraju ili brišu u razumnom roku",
        "tehnički logovi - u ograničenom periodu radi bezbednosti i dijagnostike",
      ],
    },
    {
      title: "8. Vaša prava",
      paragraphs: ["U skladu sa Zakonom o zaštiti podataka o ličnosti Republike Srbije imate pravo da:"],
      list: [
        "zatražite pristup svojim podacima",
        "zatražite ispravku netačnih ili nepotpunih podataka",
        "zatražite brisanje podataka, kada je to primenjivo",
        "zatražite ograničenje obrade",
        "povučete saglasnost (npr. za newsletter), bez uticaja na ranije zakonitu obradu",
        "podnesete pritužbu Povereniku za informacije od javnog značaja i zaštitu podataka o ličnosti",
      ],
      closingParagraphs: [
        'Za ostvarivanje prava pošaljite zahtev na <a href="mailto:top.helanke.ns@gmail.com">top.helanke.ns@gmail.com</a>. Odgovorićemo u roku propisanom zakonom.',
      ],
    },
    {
      title: "9. Bezbednost podataka",
      paragraphs: [
        "Primenjujemo odgovarajuće tehničke i organizacione mere zaštite, uključujući heširanje lozinki, šifrovanje osetljivih podataka (adresa za dostavu, brojevi telefona), CSRF zaštitu, ograničenje broja zahteva (rate limiting), sanitizaciju unosa, bezbedne sesije i kontrolu pristupa u admin delu sajta.",
        "Iako ulažemo napor da vaše podatke zaštitimo, nijedan prenos podataka putem interneta nije u potpunosti bez rizika. Preporučujemo da koristite jaku lozinku i da je ne delite sa drugima.",
      ],
    },
    {
      title: "10. Deca",
      paragraphs: [
        "Naše usluge nisu namenjene licima mlađim od 16 godina. Svesno ne prikupljamo podatke o maloletnim licima bez saglasnosti roditelja ili staratelja. Ako smatrate da smo prikupili podatke deteta, kontaktirajte nas radi brisanja.",
      ],
    },
    {
      title: "11. Izmene politike privatnosti",
      paragraphs: [
        "Ovu politiku možemo povremeno ažurirati kako bismo odražavali promene u našim uslugama ili propisima. Ažurirana verzija biće objavljena na ovoj stranici sa naznačenim datumom poslednje izmene.",
      ],
    },
  ],
};

export const DEFAULT_TERMS_AND_CONDITIONS = {
  "lastUpdated": "5. decembar 2026.",
  "intro": "Korišćenjem sajta TopHelanke prihvatate sledeće Uslove korišćenja. Pročitajte ih pre registracije, poručivanja ili slanja poruke.",
  "sections": [
    {
      "title": "1. Podaci o trgovcu",
      "paragraphs": [
        "Prodavac robe putem ovog sajta je <strong>Arius Systems - Top Helanke</strong>, Boška Vrebalova 26, 21000 Novi Sad, Srbija, PIB 100154658, matični broj 07566905.",
        "Email: <a href=\"mailto:top.helanke.ns@gmail.com\">top.helanke.ns@gmail.com</a>, telefon: +381 65 977 4000."
      ]
    },
    {
      "title": "2. Prihvatanje uslova",
      "paragraphs": [
        "Korišćenjem sajta, otvaranjem naloga ili slanjem porudžbine prihvatate ove Uslove i Politiku privatnosti. Kupovina preko sajta je ugovor na daljinu u smislu Zakona o zaštiti potrošača Republike Srbije."
      ]
    },
    {
      "title": "3. Registracija i korisnički nalog",
      "list": [
        "Nalog otvarate email adresom i lozinkom ili preko Google naloga.",
        "Lozinka mora imati najmanje 8 karaktera. Odgovorni ste za njeno čuvanje.",
        "Registracija nije uslov za kupovinu. Ako poručite kao gost sa novom email adresom, nalog se otvara automatski i o tome dobijate email.",
        "Nalog možemo onemogućiti u slučaju zloupotrebe ili kršenja ovih uslova."
      ]
    },
    {
      "title": "4. Poručivanje",
      "paragraphs": [
        "Artikle sa izabranom veličinom i bojom dodajete u <a href=\"/korpa\">korpu</a> i popunjavate podatke za dostavu."
      ],
      "list": [
        "Posle slanja porudžbine dobijate email sa linkom za potvrdu. Porudžbina nastaje tek kada je potvrdite.",
        "Roba se rezerviše ograničeno vreme. Ako porudžbinu ne potvrdite, rezervacija se oslobađa.",
        "U slučaju očigledne greške u ceni ili opisu, ili ako artikal više nije dostupan, obavestićemo vas pre slanja."
      ]
    },
    {
      "title": "5. Cene i plaćanje",
      "list": [
        "Cene su izražene u dinarima (RSD). Trošak dostave prikazuje se posebno, pre slanja porudžbine.",
        "Online plaćanje karticom trenutno <strong>nije dostupno</strong>. Način plaćanja potvrđuje se uz porudžbinu."
      ]
    },
    {
      "title": "6. Dostava",
      "list": [
        "Porudžbine šaljemo ponedeljkom, sredom i petkom preko kurirske službe Post Express.",
        "Isporuka traje do 72 sata od slanja.",
        "Podatke potrebne za isporuku (ime, adresa, telefon) prosleđujemo kurirskoj službi samo u tu svrhu.",
        "Pri preuzimanju proverite da li je pošiljka oštećena."
      ]
    },
    {
      "title": "7. Status i otkazivanje porudžbine",
      "list": [
        "Status porudžbine pratite u svom nalogu.",
        "Porudžbinu možete sami otkazati dok je u statusu „na čekanju“. Kasnije nas kontaktirajte; važi pravo na odustanak."
      ]
    },
    {
      "title": "8. Pravo na odustanak i zamena",
      "paragraphs": [
        "Imate pravo da odustanete od ugovora u roku od <strong>14 dana</strong> od prijema robe, bez navođenja razloga."
      ],
      "list": [
        "Odustanak ili zahtev za zamenu pošaljite na <a href=\"mailto:top.helanke.ns@gmail.com\">top.helanke.ns@gmail.com</a> uz broj porudžbine.",
        "Robu vratite najkasnije u roku od 14 dana od slanja izjave, neoštećenu i nenošenu, po mogućstvu u originalnom pakovanju.",
        "Troškove vraćanja snosite vi, osim ako je artikal stigao oštećen ili pogrešan.",
        "Novac vraćamo najkasnije u roku od 14 dana od prijema izjave o odustanku; povraćaj možemo odložiti dok ne primimo robu ili dokaz da je poslata.",
        "Izuzeci od prava na odustanak primenjuju se samo u meri u kojoj ih zakon propisuje (npr. artikli koji iz higijenskih razloga nisu pogodni za vraćanje kada su raspakovani)."
      ]
    },
    {
      "title": "9. Reklamacije",
      "list": [
        "Za nesaobraznost robe odgovaramo u skladu sa Zakonom o zaštiti potrošača.",
        "Reklamaciju pošaljite na <a href=\"mailto:top.helanke.ns@gmail.com\">top.helanke.ns@gmail.com</a> ili preko <a href=\"/kontakt\">kontakt stranice</a>, uz broj porudžbine, opis i po mogućstvu fotografiju.",
        "Prijem potvrđujemo bez odlaganja, a odgovaramo najkasnije u roku od 8 dana."
      ]
    },
    {
      "title": "10. Kuponi za popust",
      "list": [
        "Kupon se primenjuje pri poručivanju, ako je aktivan i ispunjeni su njegovi uslovi.",
        "Po porudžbini se može iskoristiti jedan kupon.",
        "Kupon možemo povući u slučaju zloupotrebe ili greške u sistemu."
      ]
    },
    {
      "title": "11. Newsletter, kontakt forma i utisci",
      "list": [
        "Prijavom na newsletter pristajete da vam povremeno šaljemo novosti i ponude. Odjava je moguća linkom u svakoj poruci.",
        "Slanjem poruke potvrđujete da su podaci tačni i prihvatate Politiku privatnosti.",
        "Utisci se objavljuju posle pregleda; neprimeren sadržaj ne objavljujemo."
      ]
    },
    {
      "title": "12. Intelektualna svojina",
      "paragraphs": [
        "Tekstovi, fotografije, logo i dizajn sajta pripadaju TopHelanke ili nosiocima prava. Kopiranje i komercijalna upotreba bez pisane saglasnosti nisu dozvoljeni."
      ]
    },
    {
      "title": "13. Zabranjeno ponašanje",
      "list": [
        "lažno predstavljanje i korišćenje tuđih podataka",
        "pokušaj neovlašćenog pristupa sistemu ili tuđim nalozima",
        "spam, automatsko poručivanje i druge zloupotrebe formi"
      ]
    },
    {
      "title": "14. Ograničenje odgovornosti",
      "paragraphs": [
        "Trudimo se da sajt radi bez prekida i da su podaci tačni, ali to ne možemo garantovati. Ovim se ne ograničavaju vaša zakonska prava, uključujući pravo na odustanak i reklamaciju."
      ]
    },
    {
      "title": "15. Zaštita podataka",
      "paragraphs": [
        "Obrada ličnih podataka opisana je u <a href=\"/politika-privatnosti\">Politici privatnosti</a>."
      ]
    },
    {
      "title": "16. Izmene uslova",
      "paragraphs": [
        "Uslove možemo izmeniti objavom na ovoj stranici. Na ranije poslate porudžbine primenjuju se uslovi koji su tada važili."
      ]
    },
    {
      "title": "17. Merodavno pravo",
      "paragraphs": [
        "Primenjuje se pravo Republike Srbije. Za sporove je nadležan sud u Novom Sadu, osim ako imperativni propisi određuju drugačije."
      ]
    }
  ]
};

export const DEFAULT_PARTNERSHIP = {
  intro:
    "Ako imate publiku koja vam veruje - pratioce, prijateljice, zajednicu - partnerski program vam omogućava da zarađujete proviziju svaki put kad neko preko vas naruči proizvod iz naše prodavnice.",
  steps: [
    {
      number: 1,
      title: "Javite nam se",
      description:
        'Partnerski nalozi se trenutno otvaraju ručno, ne postoji javna prijava - pošaljite nam poruku preko <a href="/kontakt">kontakt stranice</a> i dogovorićemo detalje i vašu proviziju.',
    },
    {
      number: 2,
      title: "Dobijate svoj jedinstveni link",
      description:
        "Nakon otvaranja naloga dobijate sopstveni referalni kod i link koji možete deliti - vodi na bilo koju stranicu sajta (početnu ili konkretan proizvod), kod se automatski prenosi sa njim.",
    },
    {
      number: 3,
      title: "Delite ga svojoj publici",
      description:
        "Podelite link na način koji vama najviše odgovara - na društvenim mrežama, u razgovoru, u opisu profila. Svako ko klikne na njega dobija kolačić koji pamti da je došao preko vas narednih 30 dana.",
    },
    {
      number: 4,
      title: "Zarađujete proviziju",
      description:
        "Ako neko ko je došao preko vašeg linka naruči proizvod iz prodavnice u tih 30 dana, transakcija se automatski povezuje sa vama i beleži se provizija po unapred dogovorenoj stopi.",
    },
    {
      number: 5,
      title: "Pratite zaradu u realnom vremenu",
      description:
        "U svom partnerskom nalogu vidite pregled zarađene, isplaćene i rezervisane provizije, kao i istoriju svake transakcije koja vam je pripisana - bez ličnih podataka kupca, samo vrsta transakcije i iznos.",
    },
    {
      number: 6,
      title: "Zatražite isplatu",
      description:
        "Kad se sakupi iznos koji vam odgovara, iz istog naloga podnosite zahtev za isplatu - mi ga pregledamo i obrađujemo.",
    },
  ],
  highlights: [
    "Provizija se računa na porudžbine iz prodavnice ostvarene preko vašeg linka",
    "Period praćenja od 30 dana - kupac ne mora da kupi istog trenutka da bi se transakcija povezala sa vama",
    "Potpuna transparentnost - u svakom trenutku vidite tačno šta je zarađeno, šta je isplaćeno i šta je na čekanju",
    "Nema tehničkih prepreka - jedan link, bez potrebe za dodatnim alatima ili nalozima",
  ],
};

export const DEFAULT_HOME_INTRO = {
  title: "Šta je TopHelanke",
  lead: "Online prodavnica ženske garderobe iz Novog Sada: helanke, fitness kompleti, trenerke, kupaći kostimi, majice, šorcevi, haljine i još mnogo toga.",
  who: "Za trening, posao, šetnju i leto - veličine od XS do 4XL, da svaka žena pronađe svoj model.",
  massages: [],
  packages: "Pogledajte i naše pakete.",
  closing: "Udobnost na prvom mestu.",
};

export const DEFAULT_WHY_US = [
  { icon: "bi-truck", title: "Brza dostava", text: "Šaljemo ponedeljkom, sredom i petkom preko Post Express-a." },
  { icon: "bi-arrow-return-left", title: "Zamena i povraćaj", text: "Imate 14 dana od prijema da zamenite ili vratite artikal." },
  { icon: "bi-tags", title: "Veličine XS - 4XL", text: "Širok izbor veličina, modela i boja." },
  { icon: "bi-headset", title: "Podrška", text: "Pitajte nas za veličinu i model pre poručivanja." },
];

export const DEFAULT_TEAM_INTRO = {
  eyebrow: "Naš tim",
  title: "Ljudi iza TopHelanke",
  lead: "Biramo modele, pakujemo porudžbine i odgovaramo na vaša pitanja.",
  highlights: [
    { icon: "bi-tags", title: "Izbor modela", text: "Biramo komade koji se lako nose i kombinuju." },
    { icon: "bi-headset", title: "Podrška", text: "Pomažemo oko veličine i modela." },
  ],
};

export default {
  DEFAULT_ABOUT,
  DEFAULT_FAQ,
  DEFAULT_PRIVACY_POLICY,
  DEFAULT_TERMS_AND_CONDITIONS,
  DEFAULT_PARTNERSHIP,
  DEFAULT_HOME_INTRO,
  DEFAULT_WHY_US,
  DEFAULT_TEAM_INTRO,
};

// ---------------------------------------------------------------------------
// SEO (title + meta description) statičkih / listing stranica.
//
// Ranije su ovi tekstovi bili hardkodirani na DVA mesta koja se nisu poklapala:
// u backend kontrolerima/index.service.js (EJS sajt) i u svakoj Angular
// komponenti (Seo.applyStatic). Sada je baza jedini izvor: admin ih menja na
// /admin/sajt/sadrzaj/seo-stranica, a i EJS sajt i javni API
// (GET /api/v1/page-seo/:page) čitaju odavde.
//
// `title` je PUN naslov (već sa "| TopHelanke"), `path` je javna putanja
// koja ide u canonical/og:url i ne menja se iz admina (rute su kod, ne sadržaj).
// ---------------------------------------------------------------------------
export const PAGE_SEO_PAGES = {
  home: { path: "/", label: "Početna" },
  services: { path: "/usluge", label: "Usluge" },
  packages: { path: "/paketi", label: "Paketi" },
  products: { path: "/prodavnica", label: "Prodavnica" },
  blog: { path: "/blog", label: "Blog" },
  team: { path: "/nas-tim", label: "Naš tim" },
  partners: { path: "/saradnici", label: "Saradnici" },
  contact: { path: "/kontakt", label: "Kontakt" },
  about: { path: "/o-nama", label: "O nama" },
  faq: { path: "/faq", label: "Česta pitanja (FAQ)" },
  privacyPolicy: { path: "/politika-privatnosti", label: "Politika privatnosti" },
  termsAndConditions: { path: "/uslovi-koriscenja", label: "Uslovi korišćenja" },
  partnership: { path: "/partnerski-program", label: "Partnerski program" },
};

export const DEFAULT_PAGE_SEO = {
  home: { title: "TopHelanke | Helanke i ženska garderoba online", description: "Online prodavnica ženske garderobe: helanke, fitness kompleti, trenerke, kupaći kostimi i još mnogo toga. Veličine XS-4XL, dostava širom Srbije." },
  services: { title: "Usluge | TopHelanke", description: "Pregled usluga." },
  packages: { title: "Paketi | TopHelanke", description: "Pregled paketa." },
  products: { title: "Prodavnica | TopHelanke", description: "Helanke, fitness kompleti, trenerke, farmerice, kupaći kostimi i druga ženska garderoba u veličinama od XS do 4XL." },
  blog: { title: "Blog | TopHelanke", description: "Saveti o kombinovanju, izboru veličine i održavanju garderobe, i novosti iz TopHelanke prodavnice." },
  team: { title: "Naš tim | TopHelanke", description: "Upoznajte ljude iza TopHelanke prodavnice." },
  partners: { title: "Saradnici | TopHelanke", description: "Poslovni saradnici TopHelanke prodavnice." },
  contact: { title: "Kontakt | TopHelanke", description: "Kontaktirajte TopHelanke u Novom Sadu: pitanja o veličinama, modelima, porudžbinama i zameni." },
  about: { title: "O nama | TopHelanke", description: "TopHelanke je online prodavnica ženske garderobe iz Novog Sada." },
  faq: { title: "Česta pitanja | TopHelanke", description: "Odgovori o poručivanju, dostavi, veličinama, zameni i povraćaju." },
  privacyPolicy: { title: "Politika privatnosti | TopHelanke", description: "Kako TopHelanke prikuplja i štiti vaše podatke." },
  termsAndConditions: { title: "Uslovi korišćenja | TopHelanke", description: "Uslovi kupovine u online prodavnici TopHelanke." },
  partnership: { title: "Partnerski program | TopHelanke", description: "Delite svoj link i zarađujte proviziju od porudžbina u TopHelanke prodavnici." },
};


// ---------------------------------------------------------------------------
// Uvodi listing stranica (usluge, paketi, prodavnica, blog) + hero početne +
// kontakt/lokacija. Ranije su bili literali u presenterima (EJS sajt) i zato
// ih Angular frontend nije mogao da dobije. Sada su u SiteContent, uređuju se
// u adminu, a isti podatak čitaju EJS presenteri i javni API.
// ---------------------------------------------------------------------------
// Shown only on the plain /usluge listing (no active category/tag filter) -
// gives the page real, indexable body copy that explains what the services
// are and how to choose between them, before the visitor starts browsing.
export const DEFAULT_SERVICES_INTRO = { eyebrow: "Usluge", title: "Naše usluge", lead: "Pregled usluga koje nudimo.", paragraphs: [], highlights: [{ icon: "bi-calendar-check", title: "Zakazivanje online", text: "Izaberite uslugu i slobodan termin." }] };

// Gives the /paketi listing real, indexable body copy explaining what
// packages are and why they're worth choosing over single-visit bookings,
// before the visitor starts browsing the grid.
export const DEFAULT_PACKAGES_INTRO = { eyebrow: "Paketi", title: "Naši paketi", lead: "Pregled dostupnih paketa.", paragraphs: [], highlights: [{ icon: "bi-collection", title: "Više termina zajedno", text: "Povoljnije nego pojedinačno." }] };

// Shown only on the plain /blog landing page (no active search) - gives the
// page real, indexable body copy beyond just a grid of post cards, and frames
// what the blog is for before a visitor starts browsing categories/tags.
export const DEFAULT_BLOG_INTRO = {
  eyebrow: "Sa bloga",
  title: "Stil, veličine i saveti",
  lead: "Kako da izaberete model i veličinu, sa čim da kombinujete i kako da čuvate omiljene komade.",
  paragraphs: [],
  highlights: [
    { icon: "bi-rulers", title: "Vodič za veličine", text: "Kako da se izmerite i izaberete pravi broj." },
    { icon: "bi-stars", title: "Kombinovanje", text: "Ideje za trening, posao i slobodno vreme." },
    { icon: "bi-heart", title: "Održavanje", text: "Kako da omiljeni komadi duže traju." },
  ],
};

// Gives the /prodavnica landing real, indexable body copy above the trust
// badges - what's actually being sold here and why it's the same equipment
// used in the studio, not just a generic marketplace.
export const DEFAULT_SHOP_INTRO = {
  eyebrow: "Prodavnica",
  title: "Helanke i ženska garderoba",
  lead: "Helanke, fitness kompleti, trenerke, kupaći kostimi i još mnogo toga - u veličinama od XS do 4XL.",
  paragraphs: [],
};


export const DEFAULT_SHOP_TRUST = [
  { icon: "bi-truck", title: "Brza dostava", text: "Post Express, ponedeljkom, sredom i petkom; do 72 sata od slanja." },
  { icon: "bi-arrow-return-left", title: "Zamena i povraćaj", text: "14 dana od prijema porudžbine." },
  { icon: "bi-headset", title: "Podrška", text: "Pomažemo oko veličine i modela." },
  { icon: "bi-shield-check", title: "Sigurna kupovina", text: "Porudžbinu potvrđujete linkom iz emaila." },
];


export const DEFAULT_SHOP_FAQ = [
  { pitanje: "Kako se plaća porudžbina?", odgovor: "Plaćanje karticom na sajtu trenutno nije dostupno. Način plaćanja potvrđujemo uz porudžbinu." },
  { pitanje: "Koliko traje dostava?", odgovor: "Šaljemo ponedeljkom, sredom i petkom preko Post Express-a; isporuka je do 72 sata od slanja." },
  { pitanje: "Mogu li da zamenim ili vratim artikal?", odgovor: "Da, u roku od 14 dana od prijema. Detalji su u Uslovima korišćenja." },
  { pitanje: "Da li mogu da naručim bez registracije?", odgovor: "Da. Nakon potvrde emailom automatski dobijate nalog za praćenje porudžbine." },
];


export const DEFAULT_HOME_HERO = {
  eyebrow: "Udobnost na prvom mestu",
  title: "Helanke i ženska garderoba za svaki dan",
  subtitle: "Helanke, fitness kompleti, trenerke, kupaći kostimi i još mnogo toga, u veličinama od XS do 4XL.",
  ctaLabel: "Pogledaj ponudu",
  ctaUrl: "/prodavnica",
  secondaryCtaLabel: "Pročitaj blog",
  secondaryCtaUrl: "/blog",
};

export const DEFAULT_CONTACT_PAGE = {
  eyebrow: "Kontakt",
  title: "Pišite nam",
  lead: "Pitanja o veličinama, modelima, porudžbinama ili zameni - javite se telefonom, mejlom ili preko forme.",
  mapAddress: "Boška Vrebalova 26, 21000 Novi Sad",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2808.0233263590544!2d19.805638776650355!3d45.26753924653822!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x475b11a58a5c961f%3A0x88089247cd6b3a07!2sBo%C5%A1ka%20Vrebalova%2026%2C%20Novi%20Sad!5e0!3m2!1sen!2srs!4v1738934562872!5m2!1sen!2srs",
  googleDataNotice:
    "Ukoliko se registrujete ili prijavite putem Google naloga, sa Google-a primamo samo osnovne podatke vašeg profila - ime, prezime i email adresu. Ove podatke koristimo isključivo za kreiranje i povezivanje vašeg korisničkog naloga na TopHelanke platformi, kako biste mogli da pratite svoje porudžbine. Ne delimo ih sa trećim licima niti ih koristimo u druge svrhe bez vaše saglasnosti.",
};
