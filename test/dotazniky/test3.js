// Test 3 – kombinácia
window.QUIZ_DATABASE = window.QUIZ_DATABASE || [];

// Pridá dotazník do databázy portálu
window.QUIZ_DATABASE.push({
    id: "test3",
    group: "Testy",
    shortTitle: "Test 3 – kombinácia",
    title: "Test 3 – kombinácia",
    description: "Skúšobný dotazník na overenie vyhodnotenia.",
    scaleLabels: ["Nikdy", "Zriedka", "Niekedy", "Často", "Vždy"],

    vyhodnotenie: {
        typ: "kombinacia",
        obratene: [6], // pri tejto otázke sa 1 ráta ako 5
        prah: {
            hodnoty: [3, 3, 3, 4, 4, 4],
            pocetOtazok: 6,
            pozitivneOd: 4,
            textPozitivny: "Pozitívny skríning.",
            textNegativny: "Negatívny skríning."
        },
        pasma: [
            { do: 13, text: "Nízke pásmo." },
            { do: 21, text: "Stredné pásmo." },
            { text: "Vysoké pásmo." }
        ]
    },

    categories: [
        {
            name: "Skúšobná oblasť",
            questions: [
                "Skúšobná otázka 1",
                "Skúšobná otázka 2",
                "Skúšobná otázka 3",
                "Skúšobná otázka 4",
                "Skúšobná otázka 5",
                "Skúšobná otázka 6 (obrátená)"
            ]
        }
    ]
});
