window.QUIZ_DATABASE = window.QUIZ_DATABASE || [];

window.QUIZ_DATABASE.push({
    id: "neuro_vyhorenie_30",
    group: "04. Energia a vyhorenie",
    shortTitle: "Vyhorenie (30)",
    title: "Dotazník neurodivergentného vyhorenia (ADHD a Autizmus – 30 položiek)",
    description: "Ohodnoťte každé tvrdenie na škále od 1 do 5 podľa toho, ako intenzívne ste tieto stavy zažívali počas posledných 4 týždňov.",
    scaleLabels: ["Vôbec nie", "Zriedka", "Niekedy", "Často", "Takmer vždy"],

    // Celkové psychologické vyhodnotenie (30 až 150 bodov)
    getInterpretation: function(totalScore, pctTotal) {
        if (totalScore <= 55) {
            return "Nízka miera vyčerpania: Vaše energetické rezervy sú v bezpečnom pásme a kompenzačné mechanizmy vás zatiaľ nepreťažujú.";
        } else if (totalScore <= 85) {
            return "Počiatočné varovné signály (Oranžová zóna): Objavuje sa zvýšená únava z maskovania a znižuje sa tolerancia voči podnetom. Je vhodný čas ubrať z nárokov a zaradiť vedomý oddych.";
        } else if (totalScore <= 115) {
            return "Stredne ťažké neurodivergentné vyhorenie: Vaša nervová sústava je dlhodobo preťažená. Dochádza k poklesu exekutívnych funkcií a strate kapacity na bežné sociálne či pracovné úlohy.";
        } else {
            return "Akútne neurodivergentné vyhorenie (Červená zóna): Kritické vyčerpanie energetických rezerv. Odporúča sa okamžite znížiť sociálne a senzorické nároky na minimum, odložiť maskovanie v bezpečnom prostredí a zamerať sa na hlbokú regeneráciu.";
        }
    },

    // Špecifické vyhodnotenie pre každú z 3 oblastí
    getCategoryNote: function(catIndex, catScore, catMax) {
        const pct = (catScore / catMax) * 100;
        if (catIndex === 0) {
            if (pct >= 70) return "Výrazná strata zručností: Mozog vypína pokročilé funkcie (reč, plánovanie) kvôli šetreniu energie.";
            if (pct >= 45) return "Mierny pokles výkonnosti a pamäte z únavy.";
            return "Exekutívne funkcie sú stabilné.";
        }
        if (catIndex === 1) {
            if (pct >= 70) return "Kritická senzorická precitlivenosť: Nervová sústava má výrazne znížený prah odolnosti.";
            if (pct >= 45) return "Zvýšená citlivosť na hluk, svetlo a zmeny.";
            return "Senzorická tolerancia je v norme.";
        }
        if (catIndex === 2) {
            if (pct >= 70) return "Zlyhávanie maskovania a chronické vyčerpanie: Spánok neprináša úľavu, maska sa už nedá udržať.";
            if (pct >= 45) return "Stredná energetická strata pri sociálnom kontakte.";
            return "Energetická bilancia je vyrovnaná.";
        }
        return "";
    },

    categories: [
        {
            name: "1. Strata naučených zručností a exekutívny kolaps",
            questions: [
                "Strata plynulej reči: Pri únave alebo strese mám problém sformulovať jednoduchú vetu, hľadám slová alebo radšej mlčím.",
                "Neschopnosť robiť bežné rozhodnutia: Výber jedla, oblečenia alebo odpoveď na jednoduchú správu ma dokáže úplne mentálne paralyzovať.",
                "Pokles zručností, ktoré som predtým zvládal: Veci, ktoré mi kedysi išli automaticky (varenie, šoférovanie, telefonovanie), sú zrazu mimoriadne náročné.",
                "Zhoršenie pracovnej pamäte: Zabúdam, čo som chcel povedať uprostred vety alebo prečo som vošiel do miestnosti, oveľa častejšie než zvyčajne.",
                "Strata záujmu o obľúbené koníčky: Nemám energiu ani na svoje špeciálne záujmy alebo aktivity, ktoré mi predtým dobíjali baterky.",
                "Zanedbávanie základnej starostlivosti o seba: Odkladám sprchovanie, prípravu teplého jedla alebo upratovanie, pretože každý krok vyžaduje priveľa mentálneho úsilia.",
                "Problém s čítaním a spracovaním textu: Opakovane čítam ten istý odstavec alebo e-mail a nedokážem pochopiť jeho zmysel.",
                "Neschopnosť začať aj malé úlohy: Aj dvojminútová povinnosť (napr. zaplatiť faktúru alebo vyniesť smeti) pôsobí ako neprekonateľná prekážka.",
                "Znížená schopnosť organizácie: Moje bežné kompenzačné systémy (zoznamy, pripomienky, kalendár) prestali fungovať.",
                "Mentálna hmla (Brain fog): Mám pocit, akoby môj mozog bežal v úspornom režime alebo cez hustú vatu."
            ]
        },
                {
            name: "2. Znížená tolerancia a senzorická precitlivenosť",
            questions: [
                "Extrémna citlivosť na zvuky: Bežné zvuky (tikot hodín, rozhovor v pozadí, cinkanie príboru), ktoré som predtým zvládal, mi teraz spôsobujú fyzickú bolesť alebo zúrivosť.",
                "Preťaženie zo svetla a vizuálneho chaosu: Ostré denné svetlo, obrazovky alebo neporiadok v miestnosti ma okamžite vyčerpávajú.",
                "Nulová tolerancia voči zmenám: Aj drobná zmena plánu alebo nečakaný telefonát vyvolajú okamžité zamrznutie (shutdown) alebo plač.",
                "Fyzická nevoľnosť z podnetov: Po návšteve obchodu alebo hlučného prostredia cítim závrat, tlak v hlave alebo žalúdočnú nevoľnosť.",
                "Precitlivenosť na dotyky a oblečenie: Oblečenie, švy alebo bežný dotyk, ktoré mi predtým neprekážali, sú teraz neznesiteľné.",
                "Rýchlejšie preťaženie než v minulosti: Situácie, ktoré som kedysi zvládol bez problémov celý deň, ma teraz odrovnajú za 30 minút.",
                "Potreba úplného ticha a tmy: Jediný spôsob, ako upokojiť nervovú sústavu, je zavrieť sa do tichej, tmavej miestnosti bez akýchkoľvek podnetov.",
                "Znížená emočná odolnosť (RSD): Kritika, nepochopenie alebo drobný neúspech ma zasiahnu oveľa hlbšie a trvá dni, kým sa z nich spamätám.",
                "Časté vnútorné zrútenia (Meltdown / Shutdown): Zažívam častejšie náhle výbuchy plaču, hnevu alebo úplné emocionálne odpojenie sa od okolia.",
                "Odpor k akýmkoľvek požiadavkám (PDA reakcia): Aj láskavá prosba od blízkeho človeka vo mne vyvolá vnútorný odpor a pocit ohrozenia."
            ]
        },
        {
            name: "3. Zlyhávanie maskovania a chronické vyčerpanie",
            questions: [
                "Maska už nefunguje: Nedokážem sa ďalej pretvarovať, usmievať ani dodržiavať naučené sociálne pravidlá, aj keď viem, že si to situácia vyžaduje.",
                "Spánok neprináša regeneráciu: Zobúdzam sa rovnako vyčerpaný, ako som išiel spať, bez ohľadu na počet hodín spánku.",
                "Extrémny energetický dlh po socializácii: Jeden rozhovor alebo stretnutie ma stojí 2 až 3 dni úplnej izolácie, aby som sa dal dokopy.",
                "Pocit prázdnej batérie na nule: Mám pocit, že som dlhodobo fungoval na rezervu a teraz sa systém úplne vypol.",
                "Strach z telefonátov a správ: Pohľad na neprečítané správy alebo zmeškané hovory vyvoláva silnú úzkosť a vyhýbanie sa.",
                "Fyzické prejavy vyčerpania: Trápia ma nevysvetliteľné bolesti svalov, stuhnutá šija, migrény alebo tráviace ťažkosti zo skrytého napätia.",
                "Odmietanie aj príjemných aktivít: Ruším stretnutia aj s ľuďmi, ktorých mám úprimne rád, pretože nemám kapacitu na žiadnu interakciu.",
                "Pocit odpojenia od seba a sveta (Depersonalizácia): Mám pocit, akoby som svoj život len sledoval cez sklo a nebol v ňom prítomný.",
                "Zvýšený stimming ako záchranná brzda: Potrebujem oveľa intenzívnejšie upokojujúce pohyby (kývanie, stláčanie, chodenie), aby som zvládol bežný deň.",
                "Túžba zmiznúť z dosahu povinností: Fantazírujem o tom, že odídem na týždeň niekam, kde odo mňa nikto nebude nič chcieť ani očakávať."
            ]
        }
    ]
});

