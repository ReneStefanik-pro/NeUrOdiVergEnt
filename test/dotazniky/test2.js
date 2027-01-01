// Test 2 – prahové
window.QUIZ_DATABASE = window.QUIZ_DATABASE || [];

// Pridá dotazník do databázy portálu
window.QUIZ_DATABASE.push({
    id: "test2",
    group: "Testy",
    shortTitle: "Test 2 – prahové",
    title: "Test 2 – prahové",
    description: "Skúšobný dotazník na overenie vyhodnotenia.",
    scaleLabels: ["Nikdy", "Zriedka", "Niekedy", "Často", "Vždy"],

    vyhodnotenie: {
        typ: "prahove",
        prah: {
            hodnoty: [3, 3, 4],
            pocetOtazok: 3,
            pozitivneOd: 2,
            textPozitivny: "Pozitívny výsledok.",
            textNegativny: "Negatívny výsledok."
        }
    },

    categories: [
        {
            name: "Skúšobná oblasť",
            questions: [
                "Skúšobná otázka 1",
                "Skúšobná otázka 2",
                "Skúšobná otázka 3"
            ]
        }
    ]
});
