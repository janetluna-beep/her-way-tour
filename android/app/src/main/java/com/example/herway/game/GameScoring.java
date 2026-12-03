package com.example.herway.game;

/** Scoring rules ported from the web game (src/components/game/steps). */
public final class GameScoring {
    public static final int STEP_COUNT = 5;
    public static final int MAX_STEP_SCORE = 200;
    public static final int MAX_TOTAL = STEP_COUNT * MAX_STEP_SCORE;

    public static final int ZONE_MIN = 68;
    public static final int ZONE_MAX = 78;
    public static final int HEAT_ATTEMPT_PENALTY = 30;

    private GameScoring() {
    }

    /** Milking and cutting: half the points are guaranteed, the other half decays with time. */
    public static int timedScore(double seconds, double pointsPerSecond) {
        int speedBonus = Math.max(0, round(MAX_STEP_SCORE / 2.0 - seconds * pointsPerSecond));
        return MAX_STEP_SCORE / 2 + Math.min(MAX_STEP_SCORE / 2, speedBonus);
    }

    public static int milkScore(double seconds) {
        return timedScore(seconds, 10);
    }

    public static int cutScore(double seconds) {
        return timedScore(seconds, 8);
    }

    public static int heatScore(double temperature, int attempts) {
        double center = (ZONE_MIN + ZONE_MAX) / 2.0;
        boolean inZone = temperature >= ZONE_MIN && temperature <= ZONE_MAX;
        double distance = Math.abs(temperature - center);
        int score = inZone
                ? round(MAX_STEP_SCORE * (1 - (distance / (ZONE_MAX - ZONE_MIN)) * 0.8))
                : round(MAX_STEP_SCORE * 0.2);
        return Math.max(20, score - attempts * HEAT_ATTEMPT_PENALTY);
    }

    public static int curdleScore(double position, double zoneStart, double zoneWidth) {
        double center = zoneStart + zoneWidth / 2;
        double distance = Math.abs(position - center);
        boolean inZone = position >= zoneStart && position <= zoneStart + zoneWidth;
        if (inZone) {
            return round(MAX_STEP_SCORE * (1 - (distance / (zoneWidth / 2)) * 0.5));
        }
        return Math.max(20, round(MAX_STEP_SCORE * 0.25 - distance));
    }

    public static int stars(int totalScore) {
        return totalScore >= MAX_TOTAL * 0.8 ? 3 : totalScore >= MAX_TOTAL * 0.55 ? 2 : 1;
    }

    private static int round(double value) {
        return (int) Math.round(value);
    }
}
