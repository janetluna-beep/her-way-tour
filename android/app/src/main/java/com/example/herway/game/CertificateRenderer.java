package com.example.herway.game;

import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.DashPathEffect;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RectF;
import android.graphics.Typeface;

/** Draws the certificate at the same 800×1080 layout as src/components/Certificate.jsx. */
public final class CertificateRenderer {
    public static final int WIDTH = 800;
    public static final int HEIGHT = 1080;

    private static final int MINT = 0xFF8FD9B6;
    private static final int CREAM = 0xFFFFFDF5;
    private static final int GREEN = 0xFF1F9D62;
    private static final int GREEN_DARK = 0xFF0F5A3A;
    private static final int INK = 0xFF12332A;
    private static final int FOREST = 0xFF3F6355;
    private static final int ORANGE = 0xFFF26B3A;
    private static final int GOLD = 0xFFF9B233;

    private CertificateRenderer() {
    }

    public static Bitmap render(Bitmap logo, String name, int totalScore, int maxTotal, int stars, String date) {
        Bitmap bitmap = Bitmap.createBitmap(WIDTH, HEIGHT, Bitmap.Config.ARGB_8888);
        Canvas canvas = new Canvas(bitmap);
        Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
        Typeface script = Typeface.create(Typeface.SERIF, Typeface.BOLD_ITALIC);
        Typeface display = Typeface.create("sans-serif", Typeface.BOLD);
        Typeface body = Typeface.create("sans-serif", Typeface.NORMAL);

        paint.setStyle(Paint.Style.FILL);
        paint.setColor(MINT);
        canvas.drawRect(0, 0, WIDTH, HEIGHT, paint);
        paint.setColor(CREAM);
        canvas.drawRect(18, 18, WIDTH - 18, HEIGHT - 18, paint);

        paint.setStyle(Paint.Style.STROKE);
        paint.setStrokeWidth(5);
        paint.setColor(GREEN);
        paint.setPathEffect(new DashPathEffect(new float[]{16, 10}, 0));
        canvas.drawRect(40, 40, WIDTH - 40, HEIGHT - 40, paint);
        paint.setPathEffect(null);

        float logoWidth = 190;
        float logoHeight = logo.getHeight() * logoWidth / logo.getWidth();
        float logoTop = 75;
        canvas.drawBitmap(logo, null,
                new RectF((WIDTH - logoWidth) / 2, logoTop, (WIDTH + logoWidth) / 2, logoTop + logoHeight), paint);

        float y = logoTop + logoHeight + 55;
        drawText(canvas, paint, "CERTIFICATE OF COMPLETION", y, 34, display, FOREST);

        y += 105;
        drawText(canvas, paint, "Kesong Puti", y, 104, script, GREEN_DARK);
        y += 92;
        drawText(canvas, paint, "Master", y, 104, script, GREEN_DARK);

        y += 66;
        drawText(canvas, paint, "This certifies that", y, 28, body, INK);

        y += 76;
        String shown = name == null || name.trim().isEmpty() ? "Kesong Puti Fan" : name.trim();
        drawFitted(canvas, paint, shown, y, 68, WIDTH - 160, script, ORANGE);

        paint.setStyle(Paint.Style.STROKE);
        paint.setStrokeWidth(4);
        paint.setColor(GOLD);
        Path underline = new Path();
        underline.moveTo(WIDTH / 2f - 230, y + 22);
        underline.quadTo(WIDTH / 2f, y + 40, WIDTH / 2f + 230, y + 22);
        canvas.drawPath(underline, paint);

        y += 82;
        drawText(canvas, paint, "made kesong puti the traditional way —", y, 27, body, INK);
        y += 42;
        drawText(canvas, paint, "from carabao milk to banana-leaf parcel!", y, 27, body, INK);

        y += 90;
        String starLine = repeat("★", stars) + repeat("☆", 3 - stars);
        drawText(canvas, paint, starLine, y, 64, display, GOLD);

        y += 50;
        drawText(canvas, paint, "Score: " + totalScore + " / " + maxTotal, y, 26, body, FOREST);

        drawText(canvas, paint, "Her Way · A Taste of Tradition · Sta. Cruz, Laguna", HEIGHT - 105, 22, body, FOREST);
        drawText(canvas, paint, date, HEIGHT - 72, 22, body, FOREST);

        return bitmap;
    }

    private static void drawText(Canvas canvas, Paint paint, String text, float y, float size,
                                 Typeface typeface, int color) {
        paint.setStyle(Paint.Style.FILL);
        paint.setColor(color);
        paint.setTypeface(typeface);
        paint.setTextSize(size);
        paint.setTextAlign(Paint.Align.CENTER);
        canvas.drawText(text, WIDTH / 2f, y, paint);
    }

    /** Shrinks the font until the text fits, mirroring fitText() on the web. */
    private static void drawFitted(Canvas canvas, Paint paint, String text, float y, float startSize,
                                   float maxWidth, Typeface typeface, int color) {
        float size = startSize;
        paint.setTypeface(typeface);
        paint.setTextSize(size);
        while (paint.measureText(text) > maxWidth && size > 20) {
            size -= 2;
            paint.setTextSize(size);
        }
        drawText(canvas, paint, text, y, size, typeface, color);
    }

    private static String repeat(String value, int count) {
        StringBuilder builder = new StringBuilder();
        for (int i = 0; i < count; i++) {
            builder.append(value);
        }
        return builder.toString();
    }
}
