window.QUIZ_DATABASE = window.QUIZ_DATABASE || [];

window.QUIZ_DATABASE.push({
    id: "audhd_vnutorny_konflikt_30",
    group: "03. AuDHD (ADHD + Autizmus)",
    shortTitle: "AuDHD Konflikt (30)",
    title: "Dotazník AuDHD: Vnútorný konflikt ADHD a autizmu (30 položiek)",
    description: "Ohodnoťte každé tvrdenie na škále od 1 do 5 podľa toho, ako často zažívate vnútorný rozpor medzi potrebou poriadku a túžbou po podnetoch.",
    scaleLabels: ["Vôbec nie", "Zriedka", "Niekedy", "Často", "Takmer vždy"],

    // Celkové psychologické vyhodnotenie (30 až 150 bodov)
    getInterpretation: function(totalScore, pctTotal) {
        if (totalScore <= 55) {
            return "Nízka miera AuDHD konfliktu: Vaše potreby podnetov a predvídateľnosti sú v pomerne dobrej rovnováhe a nespôsobujú výrazné vnútorné trenie.";
        } else if (totalScore <= 90) {
            return "Stredná miera AuDHD konfliktu: Občas zažívate situácie, kedy jedna časť vašej mysle potrebuje pokoj a rutinu, zatiaľ čo druhá vyhľadáva zmenu a vzrušenie.";
        } else if (totalScore <= 120) {
            return "Vysoká miera AuDHD konfliktu: Často fungujete akoby ste mali súčasne zošliapnutý plyn aj brzdu. Toto vnútorné preťahovanie výrazne zrýchľuje vyčerpanie a maskovanie.";
        } else {
            return "Veľmi vysoká miera AuDHD konfliktu: Prežívate intenzívny každodenný rozpor medzi impulzivitou a potrebou kontroly. Odporúča sa zaviesť flexibilnú štruktúru (tzv. bezpečné ostrovy rutiny s priestorom pre spontánnosť).";
        }
    },

    // Špecifické vyhodnotenie pre každú z 3 oblastí
    getCategoryNote: function(catIndex, catScore, catMax) {
        const pct = (catScore / catMax) * 100;
        if (catIndex === 0) {
            if (pct >= 70) return "Silný boj o štruktúru: Túžite po systéme, no nedokážete ho dlhodobo udržať.";
            if (pct >= 45) return "Mierne trenie medzi rutinou a chaosom.";
            return "Vyvážený vzťah k rutine a novosti.";
        }
        if (catIndex === 1) {
            if (pct >= 70) return "Senzorický a sociálny paradox: Vyhľadávate podnety, ktoré vás následne rýchlo preťažia.";
            if (pct >= 45) return "Občasné preťaženie z vlastnej impulzivity.";
            return "Stabilná senzorická a sociálna regulácia.";
        }
        if (catIndex === 2) {
            if (pct >= 70) return "Dvojité maskovanie: Navonok pôsobíte pokojne a vyrovnane, no vnútri prebieha neustály boj.";
            if (pct >= 45) return "Stredná miera vzájomného prekrývania prejavov.";
            return "Nízke vnútorné napätie v správaní.";
        }
        return "";
    },

    categories: [
        {
            name: "1. Rutina vs. Chaos (Potreba poriadku verzus túžba po novosti)",
            questions: [
                "Plánovanie bez dodržania: S nadšením si vytvorím dokonalý harmonogram alebo zoznam úloh, no o dva dni ho nedokážem dodržať.",
                "Nuda v rutine, úzkosť zo zmeny: Stereotyp ma rýchlo nudí a ubíja, ale náhla zmena plánov mi okamžite vyvolá stres a paniku.",
                "Perfekcionistický neporiadok: Potrebujem mať veci logicky roztriedené, no kvôli ADHD rozptýleniu okolo mňa vzniká chaos, ktorý ma mentálne paralyzuje.",
                "Zberateľ organizačných systémov: Neustále kupujem alebo skúšam nové plánovače a aplikácie v nádeji, že tentoraz nastolia trvalý poriadok.",
                "Hľadanie novosti v bezpečnom prostredí: Chcem zažiť niečo nové a vzrušujúce, ale len za podmienky, že mám vopred presne naplánovaný každý detail.",
                "Paralýza z nedokonalého začiatku: Nezačnem úlohu, pretože ju chcem urobiť systémovo a dokonale (autizmus), no neviem sa k nej dokopať (ADHD).",
                "Extrémne striedanie tempa: Buď fungujem v hyperfokuse 10 hodín bez prestávky, alebo nedokážem urobiť ani najmenšiu rutinnú činnosť.",
                "Potreba predvídateľnej spontánnosti: Rád som spontánny, ale iba vtedy, keď som sa na tú spontánnosť mohol vopred psychicky pripraviť.",
                "Hnev na vlastnú neorganizovanosť: Jedna časť mojej mysle je prísny účtovník, ktorý vyčíta druhej (chaotickej) časti každé zabudnutie.",
                "Jedálniček medzi dvoma extrémami: Týždne jem to isté bezpečné jedlo, až kým sa mi zrazu zo dňa na deň úplne neznechutí."
            ]
        },
        {
            name: "2. Senzorický a sociálny paradox (Plyn a brzda súčasne)",
            questions: [
                "Vyhľadávanie hluku a okamžité vyčerpanie: Z nudy si pustím hudbu alebo idem medzi ľudí, no o 20 minút ma podnety tak preťažia, že musím utiecť do ticha.",
                "Túžba po spoločnosti vs. potreba samoty: V samote sa cítim nedotimulovaný a osamelý, no v spoločnosti mám po chvíli pocit, že sa dusím.",
                "Impulzívne rozprávanie a následná ľútosť: V nadšení zo témy poviem niečo príliš priamo bez filtra a potom to dni v hlave analyzujem.",
                "Nové koníčky s hlbokým ponorom: Rýchlo sa nadchnem pre novú vec (ADHD) a okamžite o nej študujem každý mikroskopický detail (autizmus), kým záujem zrazu nevyhasne.",
                "Citlivosť na detaily pri nepozornosti: Všimnem si jemné blikanie žiarovky alebo šum v miestnosti, no prehliadnem kľúče položené priamo pred sebou.",
                "Potreba stimulácie pri precitlivenosti: Hľadám intenzívne zážitky alebo chute, no obyčajná ceduľka na tričku alebo ostré svetlo ma dokážu priviesť k zúrivosti.",
                "Sociálna zvedavosť bez energie na „small talk“: Chcem spoznávať zaujímavých ľudí a viesť hlboké debaty, no povrchné zdvorilostné frázy ma fyzicky vyčerpávajú.",
                "Rýchle nudenie sa v rozhovore vs. potreba dokončiť myšlienku: Ak ma téma nebaví, myseľ mi odpláva, no ak ide o moju tému, musím ju vysvetliť od začiatku do konca.",
                "Hľadanie dobrodružstva z pohodlia domova: Túžim cestovať a objavovať svet, ale predstava balenia, presunov a neznámeho prostredia ma totálne paralyzuje.",
                "Rýchle prepínanie medzi prehriatím a vypnutím: Stačí jeden neplánovaný telefonát v hlučnom prostredí a z hyperaktívneho tempa spadnem do úplného ticha (shutdown)."
            ]
        },
        {
            name: "3. Dvojité maskovanie (Vzájomné prekrývanie prejavov)",
            questions: [
                "Autizmus maskuje ADHD na verejnosti: Navonok pôsobím mimoriadne pokojne, ticho a disciplinovane, pretože môj vnútorný strach zo zlyhania brzdí impulzivitu.",
                "ADHD maskuje autizmus v spoločnosti: Pôsobím ako spontánny, vtipný a spoločenský extrovertný človek, takže nikto netuší, koľko skriptov a námahy ma to stojí.",
                "Pocit, že nezapadám ani do jednej skupiny: Medzi ľuďmi s ADHD sa cítim príliš upätý a systémový, medzi autistami zase príliš chaotický a nepokojný.",
                "Extrémne vysoká daň za „normálnosť“: Keďže obe časti mojej mysle sa navzájom korigujú, okolie ma vníma ako bezproblémového, čo vedie k hlbokému skrytému vyčerpaniu.",
                "Boj medzi úprimnosťou a snahou vyhovieť: Chcem povedať čistú, logickú pravdu (autizmus), no zároveň sa panicky bojím odmietnutia a konfliktu (ADHD RSD).",
                "Skrývanie vnútorného chaosu za prísne pravidlá: Vytváram si tvrdé osobné zásady a kontrolné rituály len preto, aby som udržal na uzde svoju zábudlivosť.",
                "Únava z neustáleho prekladania sebe samému: Mám pocit, akoby v mojej hlave sedeli dvaja spolubývajúci s úplne odlišnými požiadavkami a ja im robím prostredníka.",
                "Nečitateľnosť pre odborníkov aj okolie: Moje prejavy sa navonok navzájom rušia, takže ľudia mi neveria, keď im poviem, koľko námahy ma stojí bežný deň.",
                "Potreba dlhej regenerácie po „obyčajnom“ dni: Aj keď som navonok neurobil nič mimoriadne, vnútorné trenie dvoch odlišných nastavení ma večer úplne odrovná.",
                "Hľadanie vlastnej rovnováhy: Uvedomujem si, že potrebujem systém, ktorý je dostatočne pevný, aby ma upokojil, a zároveň dosť voľný, aby ma neudusil."
            ]
        }
    ]
});
