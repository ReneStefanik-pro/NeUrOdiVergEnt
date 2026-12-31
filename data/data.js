const neuroData = [
    {
        folderName: "01_Vývinové_odlišnosti/",
        color: "var(--folder-01)",
        files: [
            {
                id: "pas",
                fileName: "Autizmus (PAS).info",
                title: "Porucha autistického spektra (PAS)",
                description: "Vrodená neurovývinová odlišnosť, ktorá ovplyvňuje spôsob, akým človek vníma svet, spracováva informácie a komunikuje s okolím.",
                traits: [
                    "Odlišná sociálna komunikácia a intuitívne chápanie nepísaných pravidiel",
                    "Hlboké, intenzívne záujmy (tzv. špeciálne záujmy) a zmysel pre detail",
                    "Potreba rutiny, predvídateľnosti a opakovania",
                    "Zvýšená alebo znížená citlivosť na zmyslové podnety (zvuky, svetlo, dotyky)"
                ]
            },
            {
                id: "adhd",
                fileName: "ADHD.info",
                title: "Porucha pozornosti s hyperaktivitou (ADHD)",
                description: "Neurovývinová odlišnosť spojená s reguláciou pozornosti, dopamínu a výkonných funkcií mozgu.",
                traits: [
                    "Ťažkosti s udržiavaním pozornosti pri nezaujímavých úlohách, no schopnosť hlbokého sústredenia (hyperfokus) pri silnom záujme",
                    "Vnútorný nepokoj, impulzivita alebo fyzická hyperaktivita",
                    "Problémy s odhadom času (časová slepota) a organizáciou"
                ]
            },
            {
                id: "audhd",
                fileName: "AuDHD.info",
                title: "AuDHD (Súbeh autizmu a ADHD)",
                description: "Kombinácia autizmu a ADHD u jednej osoby, ktorá vytvára špecifickú vnútornú dynamiku často protichodných potrieb.",
                traits: [
                    "Vnútorný konflikt medzi autistickou potrebou rutiny a ADHD túžbou po novosti a stimulácii",
                    "Rýchle vyčerpanie zo sociálnych interakcií a zmyslového preťaženia",
                    "Vysoká kreativita spojená s analytickým myslením"
                ]
            },
            {
                id: "tourette",
                fileName: "Tourettov_syndróm.info",
                title: "Tourettov syndróm a tikové poruchy",
                description: "Neurologický stav charakterizovaný nedobrovoľnými, opakujúcimi sa pohybmi a zvukmi (tikmi).",
                traits: [
                    "Pohybové tiky (žmurkanie, trhanie hlavou, krčenie plecami)",
                    "Zvukové tiky (odkašliavanie, pískanie, opakovanie slov)",
                    "Zhoršenie prejavov pri strese, únave alebo silnom vzrušení"
                ]
            },
            {
                id: "dld",
                fileName: "Vývinová_porucha_jazyka.info",
                title: "Vývinová porucha jazyka (DLD)",
                description: "Ťažkosti s osvojovaním si, porozumením a používaním hovoreného jazyka, ktoré nie sú spôsobené stratou sluchu ani nízkym intelektom.",
                traits: [
                    "Problémy s tvorbou viet, gramatikou a hľadaním správnych slov",
                    "Ťažkosti s porozumením zložitejším pokynom alebo abstraktným pojmom",
                    "Zachovaná neverbálna inteligencia"
                ]
            },
            {
                id: "id",
                fileName: "Intelektové_znevýhodnenie.info",
                title: "Intelektové znevýhodnenie",
                description: "Vývinový stav charakterizovaný výrazne odlišným tempom kognitívneho učenia a spracovania abstraktných informácií.",
                traits: [
                    "Pomalšie osvojovanie nových zručností a riešenie komplexných problémov",
                    "Potreba konkrétneho, názorného vysvetľovania a podpory v každodennom živote",
                    "Individuálne silné stránky v praktických alebo sociálnych oblastiach"
                ]
            }
        ]
    },
    {
        folderName: "02_Špecifické_poruchy_učenia/",
        color: "var(--folder-02)",
        files: [
            {
                id: "dyslexia",
                fileName: "Dyslexia.info",
                title: "Dyslexia",
                description: "Špecifická odlišnosť v spôsobe, akým mozog spracováva písaný text a prepája písmená so zvukmi reči.",
                traits: [
                    "Pomalšie čítanie, zamieňanie tvarovo alebo zvukovo podobných písmen",
                    "Ťažkosti s pravopisom a čítaním s porozumením",
                    "Často nadpriemerné vizuálne, priestorové a kreatívne myslenie"
                ]
            },
            {
                id: "dyskalkulia",
                fileName: "Dyskalkúlia.info",
                title: "Dyskalkúlia",
                description: "Odlišnosť v spracovaní číselných informácií, matematických operácií a priestorových vzťahov.",
                traits: [
                    "Ťažkosti s odhadom množstva, počítaním spamäti a chápaním matematických pojmov",
                    "Problémy s orientáciou v čase, čítaním analógových hodín alebo prácou s peniazmi"
                ]
            },
            {
                id: "dysgrafia",
                fileName: "Dysgrafia.info",
                title: "Dysgrafia",
                description: "Špecifická porucha osvojovania si písania a grafického prejavu napriek bežnej inteligencii.",
                traits: [
                    "Nečitateľné, kostrbaté písmo a kŕčovité držanie pera",
                    "Rýchla únava ruky pri písaní a ťažkosti s dodržiavaním riadkov",
                    "Rozpor medzi kvalitným ústnym prejavom a písomným výstupom"
                ]
            },
            {
                id: "dyspraxia",
                fileName: "Dyspraxia (DCD).info",
                title: "Dyspraxia (Vývinová koordinačná porucha)",
                description: "Neurologická odlišnosť ovplyvňujúca plánovanie, koordináciu a vykonávanie jemných aj hrubých pohybov.",
                traits: [
                    "Neobratnosť, zakopávanie, ťažkosti so športom alebo rovnováhou",
                    "Problémy s jemnou motorikou (šnurovanie topánok, zapínanie gombíkov, strihanie)",
                    "Ťažkosti s priestorovou orientáciou a organizáciou vecí"
                ]
            }
        ]
    },
        {
        folderName: "03_Zmyslové_odlišnosti/",
        color: "var(--folder-03)",
        files: [
            {
                id: "spd",
                fileName: "SPD.info",
                title: "Porucha senzorického spracovania (SPD)",
                description: "Stav, pri ktorom mozog prijíma a vyhodnocuje zmyslové signály (zrak, sluch, čuch, chuť, hmat, rovnováha) príliš intenzívne alebo naopak slabo.",
                traits: [
                    "Hypersenzitivita: bolestivé vnímanie bežných zvukov, svetla alebo škrabavého oblečenia",
                    "Hyposenzitivita: vyhľadávanie silných podnetov, vysoký prah bolesti, potreba neustáleho pohybu"
                ]
            },
            {
                id: "synestezia",
                fileName: "Synestézia.info",
                title: "Synestézia",
                description: "Neurologický jav, pri ktorom podnet jedného zmyslu automaticky a mimovoľne vyvolá vnem v inom zmysle.",
                traits: [
                    "Videnie farieb pri počúvaní hudby alebo čítaní písmen a čísel (grafémovo-farebná synestézia)",
                    "Vnímanie chutí pri počutí konkrétnych slov",
                    "Trvalé a konzistentné prepojenie zmyslov počas celého života"
                ]
            },
            {
                id: "mizofonia",
                fileName: "Mizofónia.info",
                title: "Mizofónia",
                description: "Silná neurologická a emocionálna reakcia na konkrétne opakujúce sa zvuky (spúšťače).",
                traits: [
                    "Okamžitá reakcia hnevu, úzkosti alebo paniky pri zvukoch ako mľaskanie, dýchanie, klikanie perom",
                    "Aktivácia reakcie 'útok alebo útek' bez možnosti vedome ju potlačiť"
                ]
            },
            {
                id: "hsp",
                fileName: "Vysoká_citlivosť (HSP).info",
                title: "Vysoká citlivosť (HSP - Senzorická citlivosť spracovania)",
                description: "Vrodená črta nervovej sústavy vyznačujúca sa hlbším spracovávaním podnetov z okolia.",
                traits: [
                    "Silná empatia a vnímanie jemných detailov v prostredí aj náladách iných ľudí",
                    "Rýchle zahltenie v hlučnom, chaotickom alebo príliš podnetnom prostredí",
                    "Potreba dlhšieho času na regeneráciu v tichu"
                ]
            }
        ]
    },
    {
        folderName: "04_Genetické_a_neurologické/",
        color: "var(--folder-04)",
        files: [
            {
                id: "down",
                fileName: "Downov_syndróm.info",
                title: "Downov syndróm",
                description: "Genetický stav spôsobený prítomnosťou tretej kópie 21. chromozómu (trizómia 21), ktorý ovplyvňuje fyzický aj kognitívny vývin.",
                traits: [
                    "Špecifický kognitívny profil s lepšími vizuálnymi než verbálnymi schopnosťami",
                    "Charakteristické fyzické črty a znížené svalové napätie (hypotónia)",
                    "Vysoká sociálna vnímavosť a emocionálna vrelosť"
                ]
            },
            {
                id: "fasd",
                fileName: "FASD.info",
                title: "Fetálny alkoholový syndróm (FASD)",
                description: "Súbor vrodených neurovývinových odlišností spôsobených pôsobením alkoholu na vyvíjajúci sa mozog plodu počas tehotenstva.",
                traits: [
                    "Ťažkosti s pamäťou, abstraktným myslením a chápaním príčiny a následku",
                    "Problémy s reguláciou emócií, impulzivitou a pozornosťou"
                ]
            },
            {
                id: "epilepsia",
                fileName: "Epilepsia.info",
                title: "Epilepsia",
                description: "Chronické neurologické ochorenie charakterizované opakovanými záchvatmi spôsobenými náhlou nadmernou elektrickou aktivitou v mozgu.",
                traits: [
                    "Rôznorodé prejavy od krátkych zahľadení (absencií) až po celotelové kŕče",
                    "Možný vplyv na pamäť, únavu a spracovanie informácií po záchvate"
                ]
            },
            {
                id: "migreny",
                fileName: "Chronické_migrény.info",
                title: "Chronické migrény",
                description: "Komplexná neurologická porucha vyznačujúca sa opakovanými záchvatmi pulzujúcej bolesti hlavy a precitlivenosťou mozgu.",
                traits: [
                    "Zrakové, sluchové alebo hmatové aury pred nástupom bolesti",
                    "Extrémna citlivosť na svetlo (fotofóbia), zvuky (fonofóbia) a pachy",
                    "Kognitívna hmla a vyčerpanie pred a po záchvate"
                ]
            }
        ]
    },
    {
        folderName: "05_Získaná_neurodivergencia/",
        color: "var(--folder-05)",
        files: [
            {
                id: "tbi",
                fileName: "Poranenia_mozgu (TBI).info",
                title: "Traumatické poranenia mozgu (TBI)",
                description: "Zmeny vo fungovaní mozgu vzniknuté po úraze hlavy, otrase mozgu alebo náraze.",
                traits: [
                    "Problémy s krátkodobou pamäťou, sústredením a rýchlosťou spracovania informácií",
                    "Zvýšená citlivosť na svetlo, hluk a rýchla kognitívna únava",
                    "Zmeny v regulácii nálad a impulzov"
                ]
            },
            {
                id: "cmp",
                fileName: "Cievna_mozgová_príhoda.info",
                title: "Stavy po cievnej mozgovej príhode (CMP)",
                description: "Neurologické zmeny spôsobené prerušením prívodu krvi do určitej časti mozgu.",
                traits: [
                    "Možné ťažkosti s rečou (afázia), pamäťou alebo priestorovým vnímaním",
                    "Zmena spôsobu, akým mozog vytvára nové nervové spojenia (neuroplasticita)"
                ]
            },
            {
                id: "demencia",
                fileName: "Demencia.info",
                title: "Neurodegeneratívne ochorenia a demencia",
                description: "Postupné zmeny v štruktúre a fungovaní mozgových buniek ovplyvňujúce pamäť, myslenie a vnímanie reality.",
                traits: [
                    "Postupná strata krátkodobej pamäti a orientácie v čase či priestore",
                    "Zmeny v komunikácii, úsudku a spracovaní zmyslových vnemov"
                ]
            }
        ]
    },
    {
        folderName: "06_Duševné_zdravie/",
        color: "var(--folder-06)",
        files: [
            {
                id: "ocd",
                fileName: "OCD.info",
                title: "Obsedantno-kompulzívna porucha (OCD)",
                description: "Stav charakterizovaný vtieravými, nechcenými myšlienkami (obsesiami) a potrebou vykonávať rituály (kompulzie) na zníženie úzkosti.",
                traits: [
                    "Opakujúce sa obavy z kontaminácie, ublíženia alebo narušenia symetrie",
                    "Mentálne alebo fyzické rituály (kontrolovanie, počítanie, umývanie)",
                    "Vysoká miera vnútornej neistoty a pochybností"
                ]
            },
            {
                id: "ptsd",
                fileName: "PTSD / C-PTSD.info",
                title: "Posttraumatická stresová porucha (PTSD / C-PTSD)",
                description: "Trvalá zmena v reakciách nervového systému na stres po prežití jednorazovej alebo dlhodobej traumy.",
                traits: [
                    "Neustála ostražitosť (hypervigilancia) a prehnaná ľakavosť",
                    "Retrospektívy (flashbacky), nočné mory a vyhýbanie sa spúšťačom",
                    "Pri C-PTSD aj hlboké ťažkosti s reguláciou emócií a vnímaním seba samého"
                ]
            },
            {
                id: "bipolar",
                fileName: "Bipolárna_porucha.info",
                title: "Bipolárna afektívna porucha",
                description: "Stav spojený s výraznými výkyvmi nálad, energie a aktivity medzi fázami mánie (alebo hypománie) a depresie.",
                traits: [
                    "Manické fázy: extrémna energia, znížená potreba spánku, rýchle myslenie",
                    "Depresívne fázy: hlboký útlm, strata energie, ťažkosti so sústredením"
                ]
            },
            {
                id: "uzkost",
                fileName: "Úzkostné_poruchy.info",
                title: "Úzkostné poruchy",
                description: "Skupina stavov, pri ktorých mozog vyhodnocuje bežné situácie ako hrozbu a aktivuje chronickú stresovú odpoveď.",
                traits: [
                    "Pretrvávajúce obavy, vnútorné napätie a katastrofické scenáre",
                    "Fyzické prejavy: búšenie srdca, plytké dýchanie, svalové napätie"
                ]
            },
            {
                id: "schizofrenia",
                fileName: "Schizofrénia.info",
                title: "Schizofrénia a psychotické poruchy",
                description: "Komplexné neurologické stavy, ktoré menia spôsob, akým mozog spracováva realitu, zmyslové vnemy a myšlienkové procesy.",
                traits: [
                    "Odlišné vnímanie reality (halucinácie, bludy)",
                    "Zmeny v organizácii myšlienok, reči a motivácii"
                ]
            },
            {
                id: "disociacia",
                fileName: "Disociatívne_poruchy.info",
                title: "Disociatívne poruchy (DID, OSDD)",
                description: "Obranný mechanizmus mozgu, pri ktorom dochádza k narušeniu plynulého prepojenia medzi myšlienkami, pamäťou, okolím a identitou.",
                traits: [
                    "Pocit odpojenia od vlastného tela (depersonalizácia) alebo okolia (derealizácia)",
                    "Výpadky pamäti (disociatívna amnézia) alebo prítomnosť oddelených stavov identity"
                ]
            },
            {
                id: "osobnost",
                fileName: "Poruchy_osobnosti.info",
                title: "Poruchy osobnosti (napr. Hraničná - BPD)",
                description: "Dlhodobé vzorce prežívania, myslenia a správania, ktoré sa výrazne odlišujú od bežných očakávaní a ovplyvňujú vzťahy aj vnímanie seba.",
                traits: [
                    "Intenzívne a rýchlo sa meniace emócie, strach z opustenia (typické pre BPD)",
                    "Čiernobiele videnie situácií a citlivosť na odmietnutie"
                ]
            }
        ]
    }
];

