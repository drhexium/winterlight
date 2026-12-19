package io.github.drhexium.winterlight;

import android.content.SharedPreferences;
import android.graphics.*;

final class Look {
    static final String[] KEYS = {"brightness","contrast","saturation"};
    static final int[] HOME = {90,110,100}, SHOW = {100,120,110};
    final int brightness, contrast, saturation;
    final boolean showcase;
    final ColorMatrixColorFilter filter;

    Look(SharedPreferences prefs, boolean show) {
        showcase = show;
        String prefix = show ? "show_" : "home_";
        int[] defaults = show ? SHOW : HOME;
        brightness = prefs.getInt(prefix+KEYS[0],defaults[0]);
        contrast = prefs.getInt(prefix+KEYS[1],defaults[1]);
        saturation = prefs.getInt(prefix+KEYS[2],defaults[2]);
        ColorMatrix color = new ColorMatrix();
        color.setSaturation(saturation/100f);
        float b = brightness/100f, c = contrast/100f;
        float scale = b*c, offset = b*127.5f*(1-c);
        color.postConcat(new ColorMatrix(new float[]{
            scale,0,0,0,offset, 0,scale,0,0,offset, 0,0,scale,0,offset, 0,0,0,1,0
        }));
        filter = new ColorMatrixColorFilter(color);
    }

    static Shader shade(int height) {
        return new LinearGradient(0,0,0,height,
            new int[]{0x5907142c,0x0007142c,0x0007142c,0x7507142c},
            new float[]{0,.13f,.71f,1}, Shader.TileMode.CLAMP);
    }
}
