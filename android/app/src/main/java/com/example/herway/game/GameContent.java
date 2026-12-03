package com.example.herway.game;

/** Step copy and fun facts, matching src/data/content.js on the website. */
public final class GameContent {
    public static final String[] STEP_TITLES = {
            "Milk the Carabao",
            "Heat the Milk",
            "Add the Vinegar",
            "Cut the Curds",
            "Wrap in Banana Leaves"
    };

    public static final String[] STEP_HINTS = {
            "Tap the milk pail as fast as you can to fill it with fresh carabao milk!",
            "Watch the thermometer! Remove the milk from the heat while it's in the green zone (68–78°C). Don't let it boil!",
            "Tap \"Add Vinegar\" when the moving marker is inside the green zone. Timing is everything!",
            "Tap every curd to cut it, then drain the whey. Smaller curds make firmer cheese!",
            "Fold all four sides of the banana leaf over the cheese, then tie it up!"
    };

    public static final String[] FACT_EMOJIS = {"🐃", "🌡️", "🍶", "🔪", "🍃"};

    public static final String[] FACT_TITLES = {
            "Liquid gold!",
            "Gentle heat only",
            "The magic moment",
            "Curds and whey",
            "Nature's packaging"
    };

    public static final String[] FACT_TEXTS = {
            "Kesong puti is made from carabao (water buffalo) milk. It's richer and creamier than cow's milk — that's what gives the cheese its soft, silky texture.",
            "The milk is warmed slowly and never boiled. Too much heat ruins the delicate proteins — patience makes perfect kesong puti.",
            "A splash of native vinegar (and a pinch of salt) makes the milk curdle — the acid separates the solid curds from the liquid whey. Some makers use rennet instead.",
            "Cutting the curd releases the whey. The curds are then scooped, lightly salted, and pressed by hand into soft white rounds.",
            "Kesong puti is traditionally wrapped in fresh banana leaves. The leaves add a subtle aroma, keep the cheese moist — and they're completely biodegradable!"
    };

    public static final int CURD_COUNT = 24;
    public static final String[] FOLD_LABELS = {
            "⬅️ Fold left",
            "➡️ Fold right",
            "⬆️ Fold top",
            "⬇️ Fold bottom"
    };

    private GameContent() {
    }
}
