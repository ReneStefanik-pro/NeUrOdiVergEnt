window.QUIZ_DATABASE = window.QUIZ_DATABASE || [];

window.QUIZ_DATABASE.push({
    id: "test_exportu_5",
    group: "00. TEST SYSTÉMU",
    shortTitle: "Test Exportu (5)",
    title: "Testovací dotazník na overenie exportov (5 položiek)",
    description: "Rýchly 5-otázkový test na kontrolu diakritiky (ľščťžýáíéúäô), stĺpcov v Exceli/Numbers a formátovania PDF/Word/JSON.",
    scaleLabels: ["Vôbec nie", "Zriedka", "Niekedy", "Často", "Takmer vždy"],

    getInterpretation: function(totalScore, pctTotal) {
        return "Testovacie vyhodnotenie prebehlo úspešne (" + totalScore + " z 25 bodov, " + Math.round(pctTotal) + " %). Skontrolujte stiahnuté súbory.";
    },

    getCategoryNote: function(catIndex, catScore, catMax) {
        if (catIndex === 0) return "Test kategórie A: Diakritika a interpunkcia OK";
        return "Test kategórie B: Výpočet percent a bodov OK";
    },

    categories: [
        {
            name: "Oblasť A: Test diakritiky a špeciálnych znakov",
            questions: [
                "Test mäkčeňov a dĺžňov: Príliš žltý kôň úpel ďábelské ódy (ľščťžýáíéúäôňď).",
                "Test oddeľovačov (čiarka a bodkočiarka): Text obsahuje čiarku, aj bodkočiarku; nesmie rozbiť stĺpce v Exceli ani v Numbers.",
                "Test úvodzoviek: Respondent uviedol odpoveď „takmer vždy“ v úvodzovkách bez chyby v JSON a CSV."
            ]
        },
        {
            name: "Oblasť B: Test výpočtu skóre",
            questions: [
                "Štvrtá testovacia položka na kontrolu číslovania a prenosu do tabuľky.",
                "Piata testovacia položka na kontrolu konca reportu a podpisovej pätičky."
            ]
        }
    ]
});
