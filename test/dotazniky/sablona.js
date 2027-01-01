// ŠABLÓNA: skopíruj, premenuj, vyplň a pridaj <script> do portal.html
window.QUIZ_DATABASE = window.QUIZ_DATABASE || [];

// Pridá dotazník do databázy portálu
window.QUIZ_DATABASE.push({
    id: "jedinecne_id",   // nesmie sa opakovať
    group: "Testy",
    shortTitle: "Názov dotazníka",
    title: "Názov dotazníka",
    description: "Skúšobný dotazník na overenie vyhodnotenia.",
    scaleLabels: ["Nikdy", "Zriedka", "Niekedy", "Často", "Vždy"],

    vyhodnotenie: {
        // Vyber typ: "pasma", "prahove" alebo "kombinacia"
        typ: "kombinacia",
        // Čísla otázok s obráteným bodovaním, inak nechaj prázdne
        obratene: [],
        // Pre "prahove" a "kombinacia" (pri "pasma" celý blok zmaž)
        prah: {
            hodnoty: [3, 4],      // jeden prah pre KAŽDÚ otázku v poradí
            pocetOtazok: 2,       // koľko prvých otázok rozhoduje
            pozitivneOd: 1,       // od koľkých nad prahom je výsledok pozitívny
            textPozitivny: "Text pri pozitívnom výsledku.",
            textNegativny: "Text pri negatívnom výsledku."
        },
        // Pre "pasma" a "kombinacia" (pri "prahove" celý blok zmaž)
        pasma: [
            { do: 5, text: "Text pre súčet do 5." },
            { text: "Text pre vyšší súčet." }  // posledné pásmo bez "do"
        ]
    },

    categories: [
        {
            name: "Skúšobná oblasť",
            questions: [
                "Prvá otázka",
                "Druhá otázka"
            ]
        }
    ]
});
