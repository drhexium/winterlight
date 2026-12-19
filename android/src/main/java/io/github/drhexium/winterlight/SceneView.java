package io.github.drhexium.winterlight;

import android.content.Context;
import android.content.SharedPreferences;
import android.graphics.*;
import android.os.SystemClock;
import android.view.View;
import java.util.Calendar;
import java.util.Random;

/** Static first frame and economical snow-only renderer. Never schedules its own work. */
final class SceneView extends View {
    private final Paint paint = new Paint(Paint.FILTER_BITMAP_FLAG);
    private final Rect crop = new Rect(), target = new Rect();
    private final float[] flakes = new float[480 * 3];
    private Bitmap art;
    private int resource, count;
    private long elapsed, last;
    private boolean drifting;
    private Look look;
    private final Paint shading = new Paint();

    void applyLook(Look next,boolean sway) {
        look=next;
        drifting=sway;
        invalidate();
    }

    @Override protected void onSizeChanged(int w,int h,int oldW,int oldH){
        if(h>0)shading.setShader(Look.shade(h));
    }

    SceneView(Context context) {
        super(context);
        Random random = new Random(1904);
        for (int i=0; i<flakes.length; i++) flakes[i] = random.nextFloat();
    }

    static int artId(boolean camp, boolean wide, String time) {
        int hour = Calendar.getInstance().get(Calendar.HOUR_OF_DAY);
        if ("Local clock".equals(time))
            time = hour == 6 || hour == 17 || hour == 18 ? "Dusk" : hour >= 7 && hour < 17 ? "Day" : "Night";
        if (camp) {
            if ("Day".equals(time)) return wide ? R.drawable.camp_12_wide : R.drawable.camp_12;
            if ("Dusk".equals(time)) return wide ? R.drawable.camp_18_wide : R.drawable.camp_18;
            return wide ? R.drawable.camp_22_wide : R.drawable.camp_22;
        }
        if ("Day".equals(time)) return wide ? R.drawable.village_12_wide : R.drawable.village_12;
        if ("Dusk".equals(time)) return wide ? R.drawable.village_18_wide : R.drawable.village_18;
        return wide ? R.drawable.village_22_wide : R.drawable.village_22;
    }

    void configure(SharedPreferences prefs, boolean wide) {
        int id = artId(prefs.getBoolean("camp",false),wide,prefs.getString("time","Night"));
        if (resource != id) {
            art = BitmapFactory.decodeResource(getResources(), id);
            resource = id;
        }
        count = Math.min(flakes.length/3, prefs.getInt("snow",150));
        drifting = prefs.getBoolean("sway",true);
        last = 0;
        invalidate();
    }

    void advance() {
        long now = SystemClock.uptimeMillis();
        elapsed += Math.min(120, now - last);
        last = now;
        invalidate();
    }

    @Override protected void onDraw(Canvas c) {
        if (art == null) return;
        int w = getWidth(), h = getHeight();
        float t = elapsed * .001f;
        float scale = Math.max((float) w/art.getWidth(), (float) h/art.getHeight()) * (drifting ? 1.035f : 1);
        int cw = (int)(w/scale), ch = (int)(h/scale);
        int x = (int)((art.getWidth()-cw)*(.5 + (drifting ? .33*Math.sin(t*(look!=null&&look.showcase?.053:.096)) : 0)));
        int y = (art.getHeight()-ch)/2;
        crop.set(x,y,x+cw,y+ch);
        target.set(0,0,w,h);
        paint.setAlpha(255);
        if(look!=null)paint.setColorFilter(look.filter);
        c.drawBitmap(art,crop,target,paint);
        paint.setColorFilter(null);
        paint.setColor(Color.WHITE);
        paint.setAntiAlias(true);
        for (int i=0; i<count*3; i+=3) {
            float depth = flakes[i+2];
            float fx = (flakes[i]+t*.014f+1+.044f*(float)Math.sin(t*.57+i))%1;
            float fy = (flakes[i+1]+t*(.035f+.099f*depth))%1;
            paint.setAlpha((int)(76+147*depth));
            c.drawCircle(fx*(w+12)-6,fy*(h+12)-6,Math.max(1,Math.min(w,h)*(.0013f+.0037f*depth*depth)),paint);
        }
        if(look!=null&&!look.showcase)c.drawRect(target,shading);
    }
}
