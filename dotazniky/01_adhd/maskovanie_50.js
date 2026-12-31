window.QUIZ_DATABASE = window.QUIZ_DATABASE || [];

window.QUIZ_DATABASE.push({
    id: "adhd_maskovanie_50",
    shortTitle: "ADHD Maskovanie (50)",
    title: "Sebapoznávací dotazník: Maskovanie pri ADD / ADHD (50 položiek)",
    description: "Ohodnoťte každé tvrdenie na škále od 1 do 5 podľa toho, ako často sa u vás prejavuje v bežnom živote.",
    scaleLabels: ["Vôbec nie", "Zriedka", "Niekedy", "Často", "Takmer vždy"],
    
    getInterpretation: function(totalScore, pctTotal) {
        if (totalScore <= 90) {
            return "Nízka miera maskovania: Svoje prejavy pravdepodobne nemusíte výrazne potláčať alebo máte prostredie, v ktorom môžete fungovať prirodzene.";
        } else if (totalScore <= 150) {
            return "Stredná miera maskovania: V určitých situáciách (napr. v práci alebo v spoločnosti) vedome korigujete svoje správanie, čo vás môže stáť extra energiu.";
        } else if (totalScore <= 200) {
            return "Vysoká miera maskovania: Vynakladáte značné množstvo mentálnej a fyzickej energie na prispôsobenie sa okoliu. Je vysoké riziko večernej únavy a vyčerpania.";
        } else {
            return "Veľmi vysoká miera maskovania: Kompenzačné mechanizmy tvoria veľkú časť vášho dňa. Odporúča sa zamerať na bezpečné „odmaskovanie“ a šetrenie energie v súkromí.";
        }
    },

    categories: [
        {
            name: "1. Komunikácia a sociálne situácie",
            questions: [
                "Zadržiavanie slova: Fyzicky si hryziete do pery alebo jazyka, aby ste druhého neprerušili, hoci máte odpoveď na jazyku.",
                "Prehrávanie rozhovorov vopred: Pred obyčajným telefonátom alebo stretnutím si v hlave opakovane nacvičujete presné vety.",
                "Analýza po stretnutí: Po každej interakcii si v hlave prehrávate, či ste nehovorili príliš veľa, nahlas alebo „od veci“.",
                "Nútený očný kontakt: Vedome si počítate sekundy očného kontaktu, aby ste nepôsobili nesústredene alebo neslušne.",
                "Prikývanie bez vnímania: Prikývate a usmievate sa, hoci ste pred 30 sekundami „vypli“ a neviete, o čom druhý hovorí.",
                "Zrkadlenie okolia: Automaticky preberáte slovník, tón hlasu alebo gestá ľudí, s ktorými práve ste.",
                "Skrývanie entuziazmu: Krotíte svoje nadšenie z novej témy zo strachu, že budete pôsobiť detinsky alebo dotieravo.",
                "Prehnané ospravedlňovanie: Používate slovo „prepáč“ ako automatickú výplň za akékoľvek drobné zaváhanie či meškanie.",
                "Vyhýbanie sa skupinám: Radšej ostanete ticho v skupinovej debate, lebo nedokážete odhadnúť správny moment, kedy vstúpiť do reči.",
                "Písanie a mazanie správ: Jednu krátku správu prepisujete päťkrát, aby nevyznela príliš chaoticky alebo stručne.",
                "Výhovorky pri rušení plánov: Vymýšľate si zložité dôvody, prečo nemôžete prísť, namiesto priznania, že ste vyčerpaní.",
                "Rola „baviča“ alebo „poslucháča“: Vedome hráte rolu človeka, ktorý sa len pýta, aby ste nemuseli hovoriť o svojom chaose."
            ]
        },
        {
            name: "2. Práca, produktivita a organizácia",
            questions: [
                "Extrémny perfekcionizmus: Kontrolujete prácu trikrát po sebe, aby ste zamaskovali strach z prehliadnutia drobnej chyby.",
                "Práca po nociach: Cez deň nedokážete začať (paralýza), tak úlohy dobiehate v noci, aby okolie videlo, že „všetko stíhate“.",
                "Príchod o 30 minút skôr: Chodíte na stretnutia s obrovským predstihom z panického strachu, že znova zmeškáte.",
                "Prehnané zapisovanie: Zapisujete si každé slovo na porade, pretože bez neustáleho písania by vaša myseľ okamžite odplávala.",
                "Skrývanie neporiadku: Pred návštevou alebo videohovorom nahádžete všetky veci do skrine alebo mimo záber kamery.",
                "Systém desiatich pripomienok: Máte nastavených 5 budíkov na odchod z domu a ďalších 5 na bežné denné úlohy.",
                "Odmietanie pomoci: Radšej všetko urobíte sami a za cenu vyčerpania, než aby niekto videl, ako neštruktúrovane pracujete.",
                "Predstieranie prehľadu: Hovoríte „jasné, pozriem sa na to“, hoci ste zabudli, o akom projekte je reč.",
                "Pomalé tempo zo strachu z chýb: Pracujete oveľa pomalšie, než by ste mohli, lebo každú vetu či číslo overujete.",
                "Hromadenie nedokončených projektov: Skrývate rozrobené kurzy, knihy alebo koníčky, aby ste nevyzerali ako človek, ktorý nič nedotiahne.",
                "Prehnaná príprava na porady: Pripravujete si podrobné poznámky aj na neformálne stretnutie, aby ste nezamrzli.",
                "Klamanie o čase: Hovoríte, že na úlohe pracujete už hodiny, hoci ste ju urobili v panike za posledných 20 minút."
            ]
        },
        {
            name: "3. Telesné prejavy a potláčanie nepokoja",
            questions: [
                "Skrytý stimming: Krútite prstami na nohách v topánkach alebo zatínate sánku, aby nebolo vidieť váš vnútorný nepokoj.",
                "Nútené nehybné sedenie: Sedíte na rukách alebo si prekrížite nohy tak pevne, až vás bolia svaly, len aby ste sa nehýbali.",
                "Hranie sa s nenápadnými predmetmi: Neustále cvakáte perom, krútite prsteňom alebo žujete vnútornú stranu líca.",
                "Zadržiavanie dychu: Pri sústredení sa na maskovanie si všimnete, že dýchate plytko alebo zadržiavate dych.",
                "Ignorovanie fyziologických potrieb: Odkladáte odchod na toaletu, jedlo alebo pitie, lebo sa bojíte prerušiť prácu a stratiť niť.",
                "Maskovanie senzorického preťaženia: Trpezlivo sedíte v hlučnej reštaurácii s úsmevom, hoci vás z hluku a svetla bolí hlava.",
                "Telesná stuhnutosť: Večer máte stuhnutý krk a ramená z celodenného vedomeho „držania sa pod kontrolou“.",
                "Časté „odskakovanie si“: Chodíte na toaletu nie preto, že musíte, ale aby ste na 3 minúty unikli z podnetného prostredia.",
                "Potláčanie potreby chodiť: Počas telefonátu by ste najradšej chodili po izbe, ale nútite sa sedieť za stolom.",
                "Únava po „ničnerobení“: Cítite sa fyzicky zničení po dni, keď ste sa „len“ rozprávali s ľuďmi a sedeli v kancelárii."
            ]
        },
        {
            name: "4. Emočná regulácia a vnútorné prežívanie",
            questions: [
                "Kamenná tvár pri kritike: Navonok pôsobíte pokojne a vecne, no vnútri prežívate extrémnu bolesť z odmietnutia (RSD).",
                "Potláčanie hnevu a frustrácie: Všetku podráždenosť držíte v sebe a „vybuchnete“ až doma v bezpečí kvôli maličkosti.",
                "Neustály vnútorný kritik: V hlave vám beží hlas, ktorý vás neustále napomína: „Neseď tak, neskáč do reči, dávaj pozor!“",
                "Prehnaná ústretovosť (People-pleasing): Súhlasíte s požiadavkami druhých, aby ste si „vykúpili“ toleranciu za svoje prípadné chyby.",
                "Skrývanie emočného zahltenia: Keď máte príliš veľa podnetov, zamrznete a tvárite sa, že len hlboko premýšľate.",
                "Strach z odhalenia (Impostor syndróm): Máte pocit, že vaše úspechy sú len náhoda a okolie čoskoro zistí, že to nezvládate.",
                "Potláčanie plaču alebo smiechu: Tlmíte silné emočné reakcie, aby vás okolie nepovažovalo za „príliš citlivých“ alebo „hlučných“.",
                "Večerný „kolaps“ (ADHD crash): Po príchode domov okamžite odpadnete na gauč a nie ste schopní urobiť ani jednoduché rozhodnutie."
            ]
        },
        {
            name: "5. Každodenné návyky a domáce prostredie",
            questions: [
                "Kontrola vreciek každú minútu: Nenápadne sa chytáte za vrecká alebo tašku, aby ste sa uistili, že ste nestratili kľúče či mobil.",
                "Prísne rituály pred odchodom: V duchu si odriekavate zoznam vecí (kľúče, peňaženka, mobil), aby ste nezabudli základné veci.",
                "Vyhýbanie sa spontánnosti: Odmietate neplánované akcie, lebo nemáte čas pripraviť si svoju „spoločenskú masku“.",
                "Nakupovanie podľa presného zoznamu: V obchode máte slúchadlá a pozeráte len do mobilu, aby ste nezablúdili a nekúpili 10 nepotrebných vecí.",
                "Odkladanie otvárania pošty a správ: Neodpovedáte na správy celé dni, lebo napísanie „normálnej“ odpovede si vyžaduje priveľa energie.",
                "Skrývanie finančného chaosu: Platíte všetko okamžite, aby ste nezabudli, alebo sa vyhýbate kontrole účtu zo strachu z prehliadnutých platieb.",
                "Zjednodušovanie jedálnička: Jete stále to isté, keď ste sami, lebo rozhodovanie a varenie je po celodennom maskovaní nad vaše sily.",
                "Rozdiel medzi „ja vonku“ a „ja doma“: Vaši kolegovia vás opisujú ako mimoriadne organizovaného a pokojného človeka, zatiaľ čo doma neviete nájsť ani ovládač."
            ]
        }
    ]
});
