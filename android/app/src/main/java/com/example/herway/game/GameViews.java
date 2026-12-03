package com.example.herway.game;

import android.content.Context;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.RectF;
import android.view.View;

public final class GameViews {
    private static final int GREEN = 0xFF1F9D62;
    private static final int GREEN_LIGHT = 0xFFA5D6A7;
    private static final int TRACK = 0xFFE8F3EC;
    private static final int CREAM = 0xFFFFFDF5;

    private GameViews() {
    }

    /** Milk pail that fills from the bottom. */
    public static final class PailView extends View {
        private final Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF bounds = new RectF();
        private double fill;

        public PailView(Context context) {
            super(context);
        }

        public void setFill(double fraction) {
            fill = Math.max(0, Math.min(1, fraction));
            invalidate();
        }

        @Override
        protected void onDraw(Canvas canvas) {
            float w = getWidth();
            float h = getHeight();
            bounds.set(4, 4, w - 4, h - 4);

            paint.setStyle(Paint.Style.FILL);
            paint.setColor(TRACK);
            canvas.drawRoundRect(bounds, 16, 16, paint);

            float top = (float) (h - 4 - (h - 8) * fill);
            canvas.save();
            canvas.clipRect(4, top, w - 4, h - 4);
            paint.setColor(CREAM);
            canvas.drawRoundRect(bounds, 16, 16, paint);
            canvas.restore();

            paint.setStyle(Paint.Style.STROKE);
            paint.setStrokeWidth(6);
            paint.setColor(GREEN);
            canvas.drawRoundRect(bounds, 16, 16, paint);
        }
    }

    /** Thermometer from 25°C to 92°C with the green zone (68–78°C) highlighted. */
    public static final class ThermometerView extends View {
        private static final double MIN_TEMP = 25;
        private static final double MAX_TEMP = 92;

        private final Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF bounds = new RectF();
        private double temperature = MIN_TEMP;

        public ThermometerView(Context context) {
            super(context);
        }

        public void setTemperature(double value) {
            temperature = value;
            invalidate();
        }

        @Override
        protected void onDraw(Canvas canvas) {
            float w = getWidth();
            float h = getHeight();
            bounds.set(0, 0, w, h);

            paint.setStyle(Paint.Style.FILL);
            paint.setColor(TRACK);
            canvas.drawRoundRect(bounds, 12, 12, paint);

            paint.setColor(GREEN_LIGHT);
            canvas.drawRect(xFor(GameScoring.ZONE_MIN, w), 0, xFor(GameScoring.ZONE_MAX, w), h, paint);

            float fillRight = xFor(Math.min(temperature, MAX_TEMP), w);
            paint.setColor(0x8C_F26B3A);
            canvas.drawRoundRect(new RectF(0, 0, fillRight, h), 12, 12, paint);
        }

        private float xFor(double value, float width) {
            double fraction = (value - MIN_TEMP) / (MAX_TEMP - MIN_TEMP);
            return (float) (width * Math.max(0, Math.min(1, fraction)));
        }
    }

    /** Bouncing marker over a green target zone, positions in percent (0–100). */
    public static final class TimingBarView extends View {
        private final Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF bounds = new RectF();
        private double zoneStart;
        private double zoneWidth;
        private double marker;

        public TimingBarView(Context context) {
            super(context);
        }

        public void setZone(double start, double width) {
            zoneStart = start;
            zoneWidth = width;
            invalidate();
        }

        public void setMarker(double percent) {
            marker = percent;
            invalidate();
        }

        @Override
        protected void onDraw(Canvas canvas) {
            float w = getWidth();
            float h = getHeight();
            bounds.set(0, 0, w, h);

            paint.setStyle(Paint.Style.FILL);
            paint.setColor(TRACK);
            canvas.drawRoundRect(bounds, 12, 12, paint);

            paint.setColor(GREEN_LIGHT);
            canvas.drawRect((float) (w * zoneStart / 100), 0, (float) (w * (zoneStart + zoneWidth) / 100), h, paint);

            paint.setColor(Color.rgb(0x0f, 0x5a, 0x3a));
            float markerX = (float) (w * marker / 100);
            canvas.drawRect(markerX - 4, 0, markerX + 4, h, paint);
        }
    }
}
