package com.herwaytour.app;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.widget.Button;
import android.widget.ProgressBar;
import android.widget.ScrollView;
import android.widget.SeekBar;
import android.widget.TextView;
import android.widget.Toast;

public class MainActivity extends Activity {
    private static final int STEP_COUNT = 5;
    private static final int MAX_STEP_SCORE = 200;
    private static final int[] CURDLE_MARKERS = {18, 38, 52, 70, 88};

    private final String[] stepTitles = {
            "Milk the Carabao",
            "Heat the Milk",
            "Add the Vinegar",
            "Cut the Curds",
            "Wrap in Banana Leaves"
    };

    private final String[] stepHints = {
            "Tap the pail 8 times to collect fresh carabao milk.",
            "Move the temperature slider into the green zone (68–78°C), then remove the milk from the heat.",
            "Tap Add Vinegar when the marker is in the green zone.",
            "Cut all 6 curds, then drain the whey.",
            "Fold all 4 sides of the banana leaf around the cheese."
    };

    private final String[] factTitles = {
            "Liquid gold!",
            "Gentle heat only",
            "The magic moment",
            "Curds and whey",
            "Nature's packaging"
    };

    private final String[] facts = {
            "Kesong puti is made from carabao (water buffalo) milk. It is richer and creamier than cow's milk, giving the cheese its soft, silky texture.",
            "Milk is warmed slowly and never boiled. Too much heat can damage its delicate proteins—patience makes perfect kesong puti.",
            "A splash of native vinegar and a pinch of salt make the milk curdle. The acid separates solid curds from liquid whey.",
            "Cutting the curd releases whey. The curds are scooped, lightly salted, and pressed by hand into soft white rounds.",
            "Fresh banana leaves keep the cheese moist, add a subtle aroma, and are completely biodegradable."
    };

    private ScrollView pageScroll;
    private View gameCard;
    private View gameProgress;
    private View gameFact;
    private View gameResult;
    private SeekBar temperatureSeekBar;
    private TextView gameStep;
    private TextView gameScore;
    private TextView gameHint;
    private TextView gameStatus;
    private TextView factTitle;
    private TextView factText;
    private TextView resultText;
    private TextView temperatureLabel;
    private ProgressBar stepProgress;
    private Button gameAction;
    private Button gameContinue;
    private Button gameRestart;

    private int stepIndex;
    private int totalScore;
    private int actionCount;
    private int markerIndex;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        pageScroll = findViewById(R.id.page_scroll);
        gameCard = findViewById(R.id.game_card);
        gameProgress = findViewById(R.id.game_progress);
        gameFact = findViewById(R.id.game_fact);
        gameResult = findViewById(R.id.result_text);
        temperatureSeekBar = findViewById(R.id.temperature_seekbar);
        gameStep = findViewById(R.id.game_step);
        gameScore = findViewById(R.id.game_score);
        gameHint = findViewById(R.id.game_hint);
        gameStatus = findViewById(R.id.game_status);
        factTitle = findViewById(R.id.fact_title);
        factText = findViewById(R.id.fact_text);
        resultText = findViewById(R.id.result_text);
        temperatureLabel = findViewById(R.id.temperature_label);
        stepProgress = findViewById(R.id.step_progress);
        gameAction = findViewById(R.id.game_action);
        gameContinue = findViewById(R.id.game_continue);
        gameRestart = findViewById(R.id.game_restart);

        gameAction.setOnClickListener(view -> onGameAction());
        gameContinue.setOnClickListener(view -> continueGame());
        gameRestart.setOnClickListener(view -> resetGame());
        findViewById(R.id.book_now).setOnClickListener(view -> openBookingEmail());
        findViewById(R.id.scroll_to_game).setOnClickListener(view -> {
            pageScroll.post(() -> pageScroll.smoothScrollTo(0, gameCard.getTop()));
            startGame();
        });

        temperatureSeekBar.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener() {
            @Override
            public void onProgressChanged(SeekBar seekBar, int progress, boolean fromUser) {
                int temperature = 50 + progress;
                temperatureLabel.setText("Milk temperature: " + temperature + "°C");
            }

            @Override
            public void onStartTrackingTouch(SeekBar seekBar) {
                // No action needed while the user is moving the temperature control.
            }

            @Override
            public void onStopTrackingTouch(SeekBar seekBar) {
                // Temperature is evaluated when the player removes the milk from the heat.
            }
        });

        resetGame();
        showIntro();
    }

    private void startGame() {
        totalScore = 0;
        stepIndex = 0;
        actionCount = 0;
        markerIndex = 0;
        renderPlayingStep();
    }

    private void showIntro() {
        gameProgress.setVisibility(View.GONE);
        gameFact.setVisibility(View.GONE);
        gameResult.setVisibility(View.GONE);
        temperatureSeekBar.setVisibility(View.GONE);
        gameStep.setText("Ready to make kesong puti?");
        gameHint.setText("Complete five quick steps to earn your Kesong Puti Master certificate.");
        gameStatus.setText("From carabao milk to a cheese wrapped in banana leaves.");
        gameAction.setText("Start the game");
        gameAction.setVisibility(View.VISIBLE);
        gameAction.setOnClickListener(view -> startGame());
        gameContinue.setVisibility(View.GONE);
        gameRestart.setVisibility(View.GONE);
    }

    private void renderPlayingStep() {
        gameProgress.setVisibility(View.VISIBLE);
        gameFact.setVisibility(View.GONE);
        gameResult.setVisibility(View.GONE);
        gameContinue.setVisibility(View.GONE);
        gameRestart.setVisibility(View.GONE);
        gameAction.setVisibility(View.VISIBLE);
        gameAction.setOnClickListener(view -> onGameAction());
        gameStep.setText("Step " + (stepIndex + 1) + " of " + STEP_COUNT + ": " + stepTitles[stepIndex]);
        gameHint.setText(stepHints[stepIndex]);
        gameScore.setText("⭐ " + totalScore);
        stepProgress.setProgress(stepIndex);
        actionCount = 0;
        markerIndex = 0;
        temperatureSeekBar.setVisibility(stepIndex == 1 ? View.VISIBLE : View.GONE);
        gameStatus.setVisibility(View.VISIBLE);

        switch (stepIndex) {
            case 0:
                gameStatus.setText("Pail: 0 / 8");
                gameAction.setText("Milk the carabao");
                break;
            case 1:
                temperatureSeekBar.setProgress(20);
                temperatureLabel.setText("Milk temperature: 70°C");
                gameStatus.setText("Find the green zone before removing the milk.");
                gameAction.setText("Remove from heat");
                break;
            case 2:
                gameStatus.setText("Marker: " + CURDLE_MARKERS[0] + "%");
                gameAction.setText("Add vinegar");
                break;
            case 3:
                gameStatus.setText("Curds cut: 0 / 6");
                gameAction.setText("Cut a curd");
                break;
            default:
                gameStatus.setText("Leaf folds: 0 / 4");
                gameAction.setText("Fold a side");
                break;
        }
    }

    private void onGameAction() {
        switch (stepIndex) {
            case 0:
                actionCount++;
                gameStatus.setText("Pail: " + actionCount + " / 8");
                if (actionCount >= 8) {
                    finishStep(MAX_STEP_SCORE);
                }
                break;
            case 1:
                int temperature = 50 + temperatureSeekBar.getProgress();
                if (temperature < 68 || temperature > 78) {
                    gameStatus.setText(temperature + "°C is outside the green zone. Adjust the slider and try again.");
                    return;
                }
                finishStep(temperature >= 72 && temperature <= 74 ? 200 : 150);
                break;
            case 2:
                int marker = CURDLE_MARKERS[markerIndex % CURDLE_MARKERS.length];
                gameStatus.setText("Marker: " + marker + "%");
                markerIndex++;
                if (marker >= 38 && marker <= 55) {
                    finishStep(MAX_STEP_SCORE);
                } else if (markerIndex >= CURDLE_MARKERS.length) {
                    finishStep(80);
                }
                break;
            case 3:
                actionCount++;
                gameStatus.setText("Curds cut: " + actionCount + " / 6");
                if (actionCount >= 6) {
                    finishStep(MAX_STEP_SCORE);
                }
                break;
            default:
                actionCount++;
                gameStatus.setText("Leaf folds: " + actionCount + " / 4");
                if (actionCount >= 4) {
                    finishStep(MAX_STEP_SCORE);
                }
                break;
        }
    }

    private void finishStep(int score) {
        totalScore += score;
        gameScore.setText("⭐ " + totalScore);
        stepProgress.setProgress(stepIndex + 1);
        gameAction.setVisibility(View.GONE);
        gameStatus.setVisibility(View.GONE);
        temperatureSeekBar.setVisibility(View.GONE);
        gameFact.setVisibility(View.VISIBLE);
        factTitle.setText(factTitles[stepIndex] + "  ·  +" + score + " points");
        factText.setText(facts[stepIndex]);
        gameContinue.setText(stepIndex + 1 < STEP_COUNT ? "Next step" : "Get my certificate");
        gameContinue.setVisibility(View.VISIBLE);
    }

    private void continueGame() {
        if (stepIndex + 1 < STEP_COUNT) {
            stepIndex++;
            renderPlayingStep();
        } else {
            showCertificate();
        }
    }

    private void showCertificate() {
        int stars = totalScore >= 800 ? 3 : totalScore >= 550 ? 2 : 1;
        StringBuilder starLine = new StringBuilder();
        for (int i = 0; i < 3; i++) {
            starLine.append(i < stars ? "★" : "☆");
        }

        gameFact.setVisibility(View.GONE);
        gameContinue.setVisibility(View.GONE);
        gameProgress.setVisibility(View.GONE);
        gameResult.setVisibility(View.VISIBLE);
        gameAction.setVisibility(View.GONE);
        gameStatus.setVisibility(View.GONE);
        resultText.setText("KESONG PUTI MASTER\n\n" + starLine
                + "\n\nScore: " + totalScore + " / " + (STEP_COUNT * MAX_STEP_SCORE)
                + "\n\nYou completed all five steps of making traditional kesong puti.");
        gameRestart.setVisibility(View.VISIBLE);
    }

    private void resetGame() {
        totalScore = 0;
        stepIndex = 0;
        actionCount = 0;
        markerIndex = 0;
        showIntro();
    }

    private void openBookingEmail() {
        Intent emailIntent = new Intent(
                Intent.ACTION_SENDTO,
                Uri.parse("mailto:bookings@example.com?subject=Her%20Way%20Tour%20Booking")
        );
        try {
            startActivity(emailIntent);
        } catch (ActivityNotFoundException exception) {
            Toast.makeText(this, "No email app is available on this device.", Toast.LENGTH_SHORT).show();
        }
    }
}
