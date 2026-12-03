package com.example.herway;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.SystemClock;
import android.provider.MediaStore;
import android.text.Editable;
import android.text.TextWatcher;
import android.view.View;
import android.view.ViewGroup;
import android.widget.Button;
import android.widget.EditText;
import android.widget.GridLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.ScrollView;
import android.widget.TextView;
import android.widget.Toast;

import com.example.herway.game.CertificateRenderer;
import com.example.herway.game.GameContent;
import com.example.herway.game.GameScoring;
import com.example.herway.game.GameViews;

import java.text.DateFormat;
import java.util.Date;
import java.util.Locale;
import java.util.Random;

public class MainActivity extends Activity {
    private static final int MILK_TICK_MS = 200;
    private static final double MILK_DECAY = 1.2;
    private static final double MILK_FILL = 8;

    private static final int HEAT_TICK_MS = 100;
    private static final double HEAT_START = 25;
    private static final double HEAT_BOIL = 92;
    private static final double HEAT_RATE = 1.1;
    private static final int HEAT_REMOVE_THRESHOLD = GameScoring.ZONE_MIN - 6;

    private static final int CURDLE_TICK_MS = 16;
    private static final double CURDLE_SPEED = 1.6;
    private static final double CURDLE_ZONE_WIDTH = 18;

    private final Handler handler = new Handler();
    private final Random random = new Random();

    private ScrollView pageScroll;
    private View gameCard;
    private View gameProgress;
    private ProgressBar stepProgress;
    private TextView gameScore;
    private LinearLayout gameStage;

    private int stepIndex;
    private int totalScore;
    private int factScore;
    private boolean stepDone;
    private Runnable ticker;

    // milk
    private double milk;
    private int milkClicks;
    private long milkStartMs;
    private GameViews.PailView pailView;

    // heat
    private double heatTemp;
    private int heatAttempts;
    private TextView heatReadout;
    private TextView heatWarning;
    private GameViews.ThermometerView thermometer;

    // curdle
    private double curdlePos;
    private int curdleDir;
    private double curdleZoneStart;
    private GameViews.TimingBarView timingBar;

    // cut
    private boolean[] curdCut;
    private int curdCount;
    private long cutStartMs;
    private Button drainButton;
    private TextView cutStatus;

    // wrap
    private boolean[] folded;
    private Button tieButton;
    private TextView wrapStatus;

    // shared step controls
    private TextView statusView;
    private Button actionButton;

    // certificate
    private EditText nameInput;
    private ImageView certificatePreview;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        pageScroll = findViewById(R.id.page_scroll);
        gameCard = findViewById(R.id.game_card);
        gameProgress = findViewById(R.id.game_progress);
        stepProgress = findViewById(R.id.step_progress);
        gameScore = findViewById(R.id.game_score);
        gameStage = findViewById(R.id.game_stage);

        findViewById(R.id.book_now).setOnClickListener(view -> openBookingEmail());
        findViewById(R.id.scroll_to_game).setOnClickListener(view -> {
            pageScroll.post(() -> pageScroll.smoothScrollTo(0, gameCard.getTop()));
            startGame();
        });

        showIntro();
    }

    @Override
    protected void onPause() {
        super.onPause();
        stopTicker();
    }

    @Override
    protected void onDestroy() {
        super.onDestroy();
        handler.removeCallbacksAndMessages(null);
    }

    private void startGame() {
        totalScore = 0;
        stepIndex = 0;
        renderPlayingStep();
    }

    private void showIntro() {
        stopTicker();
        gameProgress.setVisibility(View.GONE);
        clearStage();

        addImage(R.drawable.kesong_wrapped, "Kesong puti wrapped in banana leaves");
        addTitle("From carabao to cheese!", 22);
        addBody("Milk the carabao, heat the milk just right, curdle it, cut the curds, and wrap your cheese in banana leaves.");
        addButton("▶ Start", view -> startGame());
    }

    private void renderPlayingStep() {
        stopTicker();
        clearStage();
        stepDone = false;
        showProgress(stepIndex);

        addSticker("Step " + (stepIndex + 1) + " of " + GameScoring.STEP_COUNT);
        addTitle(GameContent.STEP_TITLES[stepIndex], 22);
        addBody(GameContent.STEP_HINTS[stepIndex]);

        switch (stepIndex) {
            case 0:
                renderMilkStep();
                break;
            case 1:
                renderHeatStep();
                break;
            case 2:
                renderCurdleStep();
                break;
            case 3:
                renderCutStep();
                break;
            default:
                renderWrapStep();
                break;
        }
    }

    private void renderMilkStep() {
        milk = 0;
        milkClicks = 0;
        milkStartMs = 0;

        pailView = new GameViews.PailView(this);
        addView(pailView, dp(140), dp(200));
        statusView = addStatus("0% full · 0 squeezes");
        actionButton = addButton("🥛 Milk!", view -> onMilkClick());

        startTicker(MILK_TICK_MS, () -> {
            milk = Math.max(0, milk - MILK_DECAY);
            refreshMilk();
        });
    }

    private void onMilkClick() {
        if (stepDone) {
            return;
        }
        if (milkStartMs == 0) {
            milkStartMs = SystemClock.uptimeMillis();
        }
        milkClicks++;
        milk = Math.min(100, milk + MILK_FILL);
        refreshMilk();
        if (milk >= 100) {
            stepDone = true;
            stopTicker();
            actionButton.setEnabled(false);
            double seconds = (SystemClock.uptimeMillis() - milkStartMs) / 1000.0;
            completeStepLater(GameScoring.milkScore(seconds), 700);
        }
    }

    private void refreshMilk() {
        pailView.setFill(milk / 100.0);
        statusView.setText(Math.round(milk) + "% full · " + milkClicks + " squeezes");
    }

    private void renderHeatStep() {
        heatTemp = HEAT_START;
        heatAttempts = 0;

        heatReadout = addStatus("");
        thermometer = new GameViews.ThermometerView(this);
        addView(thermometer, ViewGroup.LayoutParams.MATCH_PARENT, dp(28));
        heatWarning = addStatus("");
        heatWarning.setTextColor(0xFFC62828);
        actionButton = addButton("🔥 Remove from heat!", view -> onRemoveFromHeat());
        refreshHeat();

        startTicker(HEAT_TICK_MS, () -> {
            heatTemp += HEAT_RATE;
            if (heatTemp >= HEAT_BOIL) {
                heatAttempts++;
                heatTemp = HEAT_START;
                heatWarning.setText("😱 It boiled over! Fresh batch — watch it closely this time.");
            }
            refreshHeat();
        });
    }

    private void onRemoveFromHeat() {
        if (stepDone) {
            return;
        }
        stepDone = true;
        stopTicker();
        actionButton.setEnabled(false);
        completeStepLater(GameScoring.heatScore(heatTemp, heatAttempts), 400);
    }

    private void refreshHeat() {
        int rounded = (int) Math.round(heatTemp);
        heatReadout.setText(rounded + "°C");
        thermometer.setTemperature(heatTemp);
        actionButton.setEnabled(heatTemp >= HEAT_REMOVE_THRESHOLD);
    }

    private void renderCurdleStep() {
        curdleZoneStart = 15 + random.nextDouble() * 50;
        curdlePos = 0;
        curdleDir = 1;

        timingBar = new GameViews.TimingBarView(this);
        timingBar.setZone(curdleZoneStart, CURDLE_ZONE_WIDTH);
        addView(timingBar, ViewGroup.LayoutParams.MATCH_PARENT, dp(32));
        actionButton = addButton("🍶 Add Vinegar!", view -> onAddVinegar());

        startTicker(CURDLE_TICK_MS, () -> {
            double next = curdlePos + curdleDir * CURDLE_SPEED;
            if (next >= 100) {
                next = 100;
                curdleDir = -1;
            } else if (next <= 0) {
                next = 0;
                curdleDir = 1;
            }
            curdlePos = next;
            timingBar.setMarker(curdlePos);
        });
    }

    private void onAddVinegar() {
        if (stepDone) {
            return;
        }
        stepDone = true;
        stopTicker();
        actionButton.setEnabled(false);
        completeStepLater(GameScoring.curdleScore(curdlePos, curdleZoneStart, CURDLE_ZONE_WIDTH), 600);
    }

    private void renderCutStep() {
        curdCut = new boolean[GameContent.CURD_COUNT];
        curdCount = 0;
        cutStartMs = 0;

        GridLayout grid = new GridLayout(this);
        grid.setColumnCount(6);
        for (int i = 0; i < GameContent.CURD_COUNT; i++) {
            final int index = i;
            Button curd = new Button(this);
            curd.setText("◼");
            curd.setMinWidth(0);
            curd.setOnClickListener(view -> onCut(index, curd));
            grid.addView(curd, new GridLayout.LayoutParams());
        }
        addView(grid, ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);

        cutStatus = addStatus("0 / " + GameContent.CURD_COUNT + " curds cut");
        drainButton = addButton("💧 Drain the whey!", view -> onDrain());
        drainButton.setEnabled(false);
    }

    private void onCut(int index, Button curd) {
        if (stepDone || curdCut[index]) {
            return;
        }
        if (cutStartMs == 0) {
            cutStartMs = SystemClock.uptimeMillis();
        }
        curdCut[index] = true;
        curdCount++;
        curd.setText("◪◩");
        cutStatus.setText(curdCount + " / " + GameContent.CURD_COUNT + " curds cut");
        drainButton.setEnabled(curdCount == GameContent.CURD_COUNT);
    }

    private void onDrain() {
        if (stepDone || curdCount != GameContent.CURD_COUNT) {
            return;
        }
        stepDone = true;
        drainButton.setEnabled(false);
        drainButton.setText("💧 Draining…");
        double seconds = (SystemClock.uptimeMillis() - cutStartMs) / 1000.0;
        completeStepLater(GameScoring.cutScore(seconds), 700);
    }

    private void renderWrapStep() {
        folded = new boolean[GameContent.FOLD_LABELS.length];

        GridLayout buttons = new GridLayout(this);
        buttons.setColumnCount(2);
        for (int i = 0; i < GameContent.FOLD_LABELS.length; i++) {
            final int index = i;
            Button fold = new Button(this);
            fold.setText(GameContent.FOLD_LABELS[i]);
            fold.setOnClickListener(view -> onFold(index, fold));
            buttons.addView(fold, new GridLayout.LayoutParams());
        }
        addView(buttons, ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);

        wrapStatus = addStatus("Folded: 0 / " + GameContent.FOLD_LABELS.length);
        tieButton = addButton("🎀 Tie it up!", view -> onTie());
        tieButton.setEnabled(false);
    }

    private void onFold(int index, Button fold) {
        if (stepDone || folded[index]) {
            return;
        }
        folded[index] = true;
        fold.setEnabled(false);
        int count = 0;
        for (boolean side : folded) {
            if (side) {
                count++;
            }
        }
        wrapStatus.setText("Folded: " + count + " / " + folded.length);
        tieButton.setEnabled(count == folded.length);
    }

    private void onTie() {
        if (stepDone) {
            return;
        }
        stepDone = true;
        tieButton.setEnabled(false);
        tieButton.setText("🎁 Wrapped!");
        completeStepLater(GameScoring.MAX_STEP_SCORE, 900);
    }

    private void completeStepLater(int score, long delayMs) {
        handler.postDelayed(() -> onStepComplete(score), delayMs);
    }

    private void onStepComplete(int score) {
        stopTicker();
        totalScore += score;
        factScore = score;
        renderFact();
    }

    private void renderFact() {
        clearStage();
        showProgress(stepIndex + 1);

        if (stepIndex == 3) {
            addImage(R.drawable.kesong_plate, null);
        } else if (stepIndex == 4) {
            addImage(R.drawable.kesong_wrapped, null);
        } else {
            addEmoji(GameContent.FACT_EMOJIS[stepIndex]);
        }
        addScoreChip("+" + factScore + " points!");
        addTitle(GameContent.FACT_TITLES[stepIndex], 20);
        addBody(GameContent.FACT_TEXTS[stepIndex]);
        addButton(stepIndex + 1 < GameScoring.STEP_COUNT ? "Next step →" : "Get my certificate 🏅",
                view -> onFactNext());
    }

    private void onFactNext() {
        if (stepIndex + 1 < GameScoring.STEP_COUNT) {
            stepIndex++;
            renderPlayingStep();
        } else {
            renderCertificate();
        }
    }

    private void renderCertificate() {
        stopTicker();
        gameProgress.setVisibility(View.GONE);
        clearStage();

        int stars = GameScoring.stars(totalScore);
        addTitle("Your kesong puti is ready!", 22);
        addTitle(repeat("★", stars) + repeat("☆", 3 - stars), 32);
        addBody("You scored " + totalScore + " out of " + GameScoring.MAX_TOTAL + ".");

        nameInput = new EditText(this);
        nameInput.setHint("Your name");
        nameInput.setMaxLines(1);
        nameInput.setFilters(new android.text.InputFilter[]{new android.text.InputFilter.LengthFilter(32)});
        addView(nameInput, ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);

        certificatePreview = new ImageView(this);
        certificatePreview.setAdjustViewBounds(true);
        addView(certificatePreview, ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        updateCertificatePreview();

        nameInput.addTextChangedListener(new TextWatcher() {
            @Override
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {
            }

            @Override
            public void onTextChanged(CharSequence s, int start, int before, int count) {
            }

            @Override
            public void afterTextChanged(Editable s) {
                updateCertificatePreview();
            }
        });

        addButton("⬇️ Save certificate", view -> saveCertificate());
        addButton("↺ Play again", view -> showIntro());
    }

    private void updateCertificatePreview() {
        certificatePreview.setImageBitmap(buildCertificate());
    }

    private Bitmap buildCertificate() {
        Bitmap logo = BitmapFactory.decodeResource(getResources(), R.drawable.logo);
        String date = DateFormat.getDateInstance(DateFormat.LONG, new Locale("en", "PH")).format(new Date());
        return CertificateRenderer.render(logo, nameInput.getText().toString(), totalScore,
                GameScoring.MAX_TOTAL, GameScoring.stars(totalScore), date);
    }

    private void saveCertificate() {
        String saved = MediaStore.Images.Media.insertImage(getContentResolver(), buildCertificate(),
                "kesong-puti-master-certificate", "Kesong Puti Master certificate");
        Toast.makeText(this,
                saved != null ? "Certificate saved to your photos." : "Could not save the certificate.",
                Toast.LENGTH_SHORT).show();
    }

    private void startTicker(long intervalMs, Runnable body) {
        stopTicker();
        ticker = new Runnable() {
            @Override
            public void run() {
                if (ticker != this) {
                    return;
                }
                body.run();
                if (ticker == this) {
                    handler.postDelayed(this, intervalMs);
                }
            }
        };
        handler.postDelayed(ticker, intervalMs);
    }

    private void stopTicker() {
        if (ticker != null) {
            handler.removeCallbacks(ticker);
            ticker = null;
        }
    }

    private void showProgress(int done) {
        gameProgress.setVisibility(View.VISIBLE);
        stepProgress.setMax(GameScoring.STEP_COUNT);
        stepProgress.setProgress(done);
        gameScore.setText("⭐ " + totalScore);
    }

    private void clearStage() {
        gameStage.removeAllViews();
        statusView = null;
        actionButton = null;
        heatReadout = null;
        heatWarning = null;
        thermometer = null;
        pailView = null;
        timingBar = null;
        drainButton = null;
        cutStatus = null;
        tieButton = null;
        wrapStatus = null;
        nameInput = null;
        certificatePreview = null;
    }

    private void addView(View view, int width, int height) {
        gameStage.addView(view, new LinearLayout.LayoutParams(width, height));
    }

    private void addSticker(String text) {
        TextView sticker = new TextView(this);
        sticker.setText(text);
        sticker.setTextColor(getResources().getColor(R.color.forest));
        sticker.setTextSize(13);
        sticker.setTypeface(null, android.graphics.Typeface.BOLD);
        gameStage.addView(sticker, wrap());
    }

    private void addTitle(String text, int sizeSp) {
        TextView title = new TextView(this);
        title.setText(text);
        title.setTextColor(getResources().getColor(R.color.green_dark));
        title.setTextSize(sizeSp);
        title.setTypeface(null, android.graphics.Typeface.BOLD);
        title.setGravity(android.view.Gravity.CENTER_HORIZONTAL);
        gameStage.addView(title, matchWrap(dp(8), 0));
    }

    private void addBody(String text) {
        TextView body = new TextView(this);
        body.setText(text);
        body.setTextColor(getResources().getColor(R.color.ink_soft));
        body.setTextSize(15);
        body.setGravity(android.view.Gravity.CENTER_HORIZONTAL);
        body.setLineSpacing(dp(3), 1f);
        gameStage.addView(body, matchWrap(dp(10), 0));
    }

    private TextView addStatus(String text) {
        TextView status = new TextView(this);
        status.setText(text);
        status.setTextColor(getResources().getColor(R.color.green_dark));
        status.setTextSize(16);
        status.setTypeface(null, android.graphics.Typeface.BOLD);
        status.setGravity(android.view.Gravity.CENTER_HORIZONTAL);
        gameStage.addView(status, matchWrap(dp(12), 0));
        return status;
    }

    private void addEmoji(String emoji) {
        TextView view = new TextView(this);
        view.setText(emoji);
        view.setTextSize(56);
        view.setGravity(android.view.Gravity.CENTER_HORIZONTAL);
        gameStage.addView(view, wrap());
    }

    private void addScoreChip(String text) {
        TextView chip = new TextView(this);
        chip.setText(text);
        chip.setTextColor(getResources().getColor(R.color.forest));
        chip.setTextSize(15);
        chip.setTypeface(null, android.graphics.Typeface.BOLD);
        gameStage.addView(chip, wrap());
    }

    private void addImage(int drawableId, String description) {
        ImageView image = new ImageView(this);
        image.setImageResource(drawableId);
        image.setAdjustViewBounds(true);
        image.setScaleType(ImageView.ScaleType.CENTER_CROP);
        image.setContentDescription(description);
        gameStage.addView(image, matchWrap(0, 0));
    }

    private Button addButton(String text, View.OnClickListener listener) {
        Button button = new Button(this);
        button.setText(text);
        button.setOnClickListener(listener);
        gameStage.addView(button, matchWrap(dp(14), 0));
        return button;
    }

    private LinearLayout.LayoutParams wrap() {
        return new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
    }

    private LinearLayout.LayoutParams matchWrap(int topMarginPx, int bottomMarginPx) {
        LinearLayout.LayoutParams params = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        params.topMargin = topMarginPx;
        params.bottomMargin = bottomMarginPx;
        return params;
    }

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }

    private static String repeat(String value, int count) {
        StringBuilder builder = new StringBuilder();
        for (int i = 0; i < count; i++) {
            builder.append(value);
        }
        return builder.toString();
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
