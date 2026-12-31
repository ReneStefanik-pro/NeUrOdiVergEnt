window.QUIZ_DATABASE = window.QUIZ_DATABASE || [];

window.QUIZ_DATABASE.push({
    id: "autizmus_maskovanie_30",
    group: "02. Skrytý autizmus (ASD)",
    shortTitle: "Autizmus Maskovanie (30)",
    title: "Dotazník maskovania pri skrytom autizme (30 položiek)",
    description: "Ohodnoťte každé tvrdenie na škále od 1 do 5 podľa toho, ako presne vystihuje vaše vnútorné prežívanie a správanie v spoločnosti.",
    scaleLabels: ["Vôbec nie", "Zriedka", "Niekedy", "Často", "Takmer vždy"],

    // Celkové psychologické vyhodnotenie (30 až 150 bodov)
    getInterpretation: function(totalScore, pctTotal) {
        if (totalScore <= 55) {
            return "Nízka miera autistického maskovania: Vaše správanie v spoločnosti je prevažne autentické a nevyžaduje si výraznú kognitívnu ani telesnú kompenzáciu.";
        } else if (totalScore <= 90) {
            return "Stredná miera autistického maskovania: V určitých sociálnych situáciách vedome využívate naučené pravidlá a tlmíte prirodzené prejavy, čo si vyžaduje zvýšený výdaj energie.";
        } else if (totalScore <= 120) {
            return "Vysoká miera autistického maskovania: Sociálna interakcia je pre vás vedomým výkonom. Dlhodobé udržiavanie tejto masky vedie k výraznej únave, preťaženiu a potrebe dlhej izolácie na regeneráciu.";
        } else {
            return "Kriticky vysoká miera maskovania (riziko autistického vyhorenia): Vaše každodenné fungovanie je postavené na intenzívnej kompenzácii a potláčaní vlastných potrieb. Odporúča sa postupné bezpečné odmaskovanie a úprava senzorického prostredia.";
        }
    },

    // Špecifické vyhodnotenie pre každú z 3 oblastí
    getCategoryNote: function(catIndex, catScore, catMax) {
        const pct = (catScore / catMax) * 100;
        if (catIndex === 0) {
            if (pct >= 70) return "Silná kognitívna kompenzácia: Sociálne situácie riešite intelektuálne ako zložitý rébus.";
            if (pct >= 45) return "Mierna kompenzácia: Často využívate naučené frázy a pozorovanie okolia.";
            return "Nízka miera kognitívnej kompenzácie.";
        }
        if (catIndex === 1) {
            if (pct >= 70) return "Vysoké potláčanie prejavov: Silno tlmíte stimming a senzorickú bolesť (riziko telesného napätia).";
            if (pct >= 45) return "Stredné potláčanie: Na verejnosti strážite svoje pohyby a reakcie.";
            return "Prirodzená telesná regulácia.";
        }
        if (catIndex === 2) {
            if (pct >= 70) return "Výrazná sociálna asimilácia: Silný pocit hrania roly a straty autenticity v kolektíve.";
            if (pct >= 45) return "Čiastočná asimilácia: Prispôsobujete sa skupine aj na úkor vlastného pohodlia.";
            return "Zachovaná vlastná autenticita.";
        }
        return "";
    },

    categories: [
        {
            name: "1. Kompenzácia (Sociálne skripty a kognitívne napodobňovanie)",
            questions: [
                "Zber sociálnych pravidiel: Pozorujem iných ľudí (aj vo filmoch či knihách) a vedome si ukladám do pamäte, ako sa správať v rôznych situáciách.",
                "Nacvičovanie mimiky a tónu hlasu: Pred dôležitým rozhovorom alebo pred zrkadlom si trénujem výrazy tváre, úsmev a intonáciu, aby pôsobili prirodzene.",
                "Príprava konverzačných tém: Pred spoločenskou akciou si v hlave pripravujem zoznam bezpečných tém a otázok („small talk“), aby nenastalo trápne ticho.",
                "Analýza vtipov a irónie: Intelektuálne rozoberám, prečo sa ostatní smejú, a zosynchronizujem svoj smiech s okolím, aj keď pointu chápem len logicky, nie emočne.",
                "Prekladanie vlastných myšlienok: Pred vyslovením vety si ju v hlave „prekladám“ z priamej, vecnej podoby do zdvorilejšej a nepriamej formy, ktorú spoločnosť očakáva.",
                "Vedomé čítanie reči tela: Sústredene sledujem gestá a tón druhých ako matematickú rovnicu, pretože ich emócie nedokážem čítať intuitívne.",
                "Kopírovanie úspešných vzorov: Preberám gestá, postoj alebo štýl komunikácie konkrétneho človeka z okolia, ktorý pôsobí spoločensky obľúbene.",
                "Skryté pravidlá pre očný kontakt: Používam naučené triky (napr. pozeranie sa na koreň nosa alebo obočie druhého), aby som vyvolal dojem, že udržiavam očný kontakt.",
                "Kompenzácia doslovného chápania: Keď niečomu nerozumiem alebo to pochopím doslovne, rýchlo sa zasmejem alebo prikývnem, aby som neprezradil svoje zaváhanie.",
                "Mentálne mapovanie rozhovoru: Počas debaty v hlave neustále sledujem, koľko som toho povedal ja a koľko druhý, aby som dodržal nepísané pravidlo rovnováhy."
            ]
        },
        {
            name: "2. Maskovanie (Potláčanie autistických čŕt a senzorických reakcií)",
            questions: [
                "Potláčanie stimmingu na verejnosti: Vedome zastavujem prirodzené upokojujúce pohyby (kývanie telom, mávanie rukami, hranie sa s prstami), keď ma niekto vidí.",
                "Skrývanie senzorickej bolesti: Tvárím sa úplne pokojne v prostredí s ostrým svetlom, hlasnou hudbou alebo silnými pachmi, hoci mi to spôsobuje fyzickú nevoľnosť.",
                "Nútená expresivita tváre: Vedome zapájam svaly tváre, aby som nepôsobil „kamenne“ alebo nahnevane, keď som v skutočnosti len pokojný a sústredený.",
                "Krotenie špeciálnych záujmov: Zastavím sa v rozprávaní o svojej obľúbenej téme (infodumping), hoci o nej viem všetko, lebo sa bojím, že ostatných unudím.",
                "Skrývanie potreby rutiny a predvídateľnosti: Navonok sa tvárim, že mi nevadí náhla zmena plánov, hoci vnútri prežívam silnú úzkosť a chaos.",
                "Potláčanie vyhýbania sa dotykom: Podám ruku alebo prijmem objatie s úsmevom, hoci mi je fyzický kontakt nepríjemný.",
                "Skrývanie ťažkostí s prechodmi: Tvárim sa, že ľahko prepínam medzi rôznymi úlohami alebo prostrediami, hoci ma každá zmena mentálne bolí.",
                "Maskovanie „vypnutia“ (Shutdown): Keď som preťažený a strácam schopnosť plynule hovoriť, používam naučené krátke frázy, aby si okolie nič nevšimlo.",
                "Kontrola postoja tela: Neustále si strážim držanie rúk a nôh, aby môj postoj nevyzeral strnulo alebo nezvyčajne.",
                "Odkladanie regulácie až do súkromia: Celý deň v sebe dusím napätie a až doma za zatvorenými dverami si dovolím uvoľniť sa (pohybom, tichom alebo tmou)."
            ]
        },
        {
            name: "3. Asimilácia (Prispôsobenie sa kolektívu a strata autenticity)",
            questions: [
                "Pocit hrania divadelnej roly: V spoločnosti alebo v práci mám pocit, že nosím kostým a hrám postavu, ktorá nie je mojím skutočným ja.",
                "Nútená účasť na socializácii: Chodím na firemné akcie alebo stretnutia len preto, aby som nevyčnieval, hoci ma to stojí dni regenerácie.",
                "Potláčanie autentických názorov: Súhlasím s názorom skupiny alebo mlčím, pretože moja prirodzená priamosť bola v minulosti vnímaná ako drzosť.",
                "Pocit odcudzenia v skupine: Aj keď sa s ľuďmi smejem a rozprávam, vnútri mám silný pocit, že medzi nich nepatrím a len „predstieram ľudskosť“.",
                "Vyhýbanie sa požiadavkám o úľavy: Radšej trpím v nevhodných podmienkach (hluk, nejasné zadanie), než aby som požiadal o prispôsobenie a upozornil na svoju inakosť.",
                "Extrémna vyčerpanosť po kontakte: Po bežnom rozhovore s ľuďmi sa cítim tak unavený, akoby som zabehol maratón alebo zložil ťažkú skúšku.",
                "Prispôsobovanie záujmov okoliu: Predstieram záujem o bežné témy (šport, klebety, móda), aby som zapadol do kolektívu.",
                "Strach z odhalenia „skutočného ja“: Mám obavu, že keby ma ľudia videli bez masky (unaveného, tichého, priameho), odmietli by ma.",
                "Neustále sebapozorovanie: Počas rozhovoru sa na seba pozerám akoby zvonku a kontrolujem, či všetko, čo robím, vyzerá „normálne“.",
                "Nejasná vlastná identita: Po rokoch prispôsobovania sa okoliu mám niekedy problém rozlíšiť, čo mám skutočne rád ja a čo som len prevzal od druhých."
            ]
        }
    ]
});
