// Test 1 – pásma
window.QUIZ_DATABASE = window.QUIZ_DATABASE || [];

// Pridá dotazník do databázy portálu
window.QUIZ_DATABASE.push({
    id: "test1",
    group: "Testy",
    shortTitle: "Test 1 – pásma",
    title: "Test 1 – pásma",
    description: "Skúšobný dotazník na overenie vyhodnotenia.",
    scaleLabels: ["Nikdy", "Zriedka", "Niekedy", "Často", "Vždy"],

    vyhodnotenie: {
        typ: "pasma",
        pasma: [
            { do: 6, text: "Nízke pásmo." },
            { do: 11, text: "Stredné pásmo." },
            { text: "Vysoké pásmo." }
        ]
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
