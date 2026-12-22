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

    static final String[] SCENES = {"Village","Forest camp","Fireside"};

    /** Position in SCENES. Versions before 1.4 only stored a camp switch. */
    static int scene(SharedPreferences prefs) {
        String name = prefs.getString("scene", SCENES[prefs.getBoolean("camp",false) ? 1 : 0]);
        return Math.max(0, java.util.Arrays.asList(SCENES).indexOf(name));
    }

    static int artId(int scene, boolean wide, String time) {
        int hour = Calendar.getInstance().get(Calendar.HOUR_OF_DAY);
        if ("Local clock".equals(time))
            time = hour == 6 || hour == 17 || hour == 18 ? "Dusk" : hour >= 7 && hour < 17 ? "Day" : "Night";
        if (scene == 2) {
            if ("Day".equals(time)) return wide ? R.drawable.fireside_12_wide : R.drawable.fireside_12;
            if ("Dusk".equals(time)) return wide ? R.drawable.fireside_18_wide : R.drawable.fireside_18;
            return wide ? R.drawable.fireside_22_wide : R.drawable.fireside_22;
        }
        if (scene == 1) {
            if ("Day".equals(time)) return wide ? R.drawable.camp_12_wide : R.drawable.camp_12;
            if ("Dusk".equals(time)) return wide ? R.drawable.camp_18_wide : R.drawable.camp_18;
            return wide ? R.drawable.camp_22_wide : R.drawable.camp_22;
        }
        if ("Day".equals(time)) return wide ? R.drawable.village_12_wide : R.drawable.village_12;
        if ("Dusk".equals(time)) return wide ? R.drawable.village_18_wide : R.drawable.village_18;
        return wide ? R.drawable.village_22_wide : R.drawable.village_22;
    }

    void configure(SharedPreferences prefs, boolean wide) {
        int scene = scene(prefs), id = artId(scene,wide,prefs.getString("time","Night"));
        if (resource != id) {
            art = BitmapFactory.decodeResource(getResources(), id);
            resource = id;
        }
        count = scene == 2 ? 0 : Math.min(flakes.length/3, prefs.getInt("snow",150)); // no snow indoors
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
        paint.setColor(0xfffbf1dc);
        paint.setAntiAlias(true);
        paint.setStrokeCap(Paint.Cap.ROUND);
        for (int i=0; i<count*3; i+=3) {
            float depth = flakes[i+2];
            float fx = (flakes[i]+t*.014f+1+.044f*(float)Math.sin(t*.57+i))%1;
            float fy = (flakes[i+1]+t*(.035f+.099f*depth))%1;
            paint.setAlpha((int)(76+147*depth));
            float px=fx*(w+12)-6, py=fy*(h+12)-6, r=Math.max(1,Math.min(w,h)*(.0013f+.0037f*depth*depth));
            if(depth<.8f){c.drawCircle(px,py,r,paint);continue;}
            paint.setStrokeWidth(Math.max(1,r*.42f));
            for(int arm=0;arm<3;arm++){
                float angle=arm*1.0472f+i+t*.35f, dx=(float)Math.cos(angle)*r*1.9f, dy=(float)Math.sin(angle)*r*1.9f;
                c.drawLine(px-dx,py-dy,px+dx,py+dy,paint);
            }
        }
        if(look!=null&&!look.showcase)c.drawRect(target,shading);
    }
}
