package io.github.drhexium.winterlight;

import android.app.*;
import android.content.*;

import android.graphics.Typeface;
import android.os.Bundle;
import android.view.*;
import android.widget.*;
import java.util.Arrays;

public final class SettingsActivity extends Activity {
    private SharedPreferences prefs;
    private LinearLayout body;
    private ImageView hero;
    private final int gold=0xffffd383, ice=0xffedf5ff;
    private int dp(int n){return Math.round(n*getResources().getDisplayMetrics().density);}

    private TextView text(String title,int size,int color,int top){
        TextView v=new TextView(this);
        v.setText(title); v.setTextSize(size); v.setTextColor(color);
        v.setPadding(0,dp(top),0,dp(6));
        if(size>=16)v.setTypeface(Typeface.DEFAULT_BOLD);
        body.addView(v);
        return v;
    }

    private void updateArt(){
        hero.setImageResource(SceneView.artId(prefs.getBoolean("camp",false),true,prefs.getString("time","Night")));
    }

    private void choice(String title,String key,String... choices){
        Button b=new Button(this);
        String current=key.equals("camp")?choices[prefs.getBoolean(key,false)?1:0]:prefs.getString(key,choices[0]);
        b.setAllCaps(false); b.setText(getString(R.string.choice,title,current));
        b.setTextColor(ice); b.setBackgroundTintList(android.content.res.ColorStateList.valueOf(0xff24385b));
        b.setOnClickListener(v->{
            String value=key.equals("camp")?choices[prefs.getBoolean(key,false)?1:0]:prefs.getString(key,choices[0]);
            new AlertDialog.Builder(this).setTitle(title).setSingleChoiceItems(choices,Arrays.asList(choices).indexOf(value),(d,i)->{
                if(key.equals("camp"))prefs.edit().putBoolean(key,i==1).apply();
                else prefs.edit().putString(key,choices[i]).apply();
                b.setText(getString(R.string.choice,title,choices[i])); updateArt(); d.dismiss();
            }).show();
        });
        body.addView(b,-1,dp(54));
    }

    @Override public void onCreate(Bundle state){
        super.onCreate(state);
        prefs=getSharedPreferences("winter",MODE_PRIVATE);
        getWindow().setStatusBarColor(0xff0d182e);
        getWindow().setNavigationBarColor(0xff0d182e);
        ScrollView scroll=new ScrollView(this);
        scroll.setBackgroundColor(0xff0d182e);
        body=new LinearLayout(this);
        body.setOrientation(LinearLayout.VERTICAL);
        body.setPadding(dp(20),dp(12),dp(20),dp(36));
        scroll.addView(body);setContentView(scroll);
        text("Winterlight",29,ice,0);
        hero=new ImageView(this);
        hero.setScaleType(ImageView.ScaleType.CENTER_CROP);
        body.addView(hero,-1,dp(156));updateArt();
        Button apply=new Button(this);
        apply.setText(R.string.apply);apply.setAllCaps(false);apply.setTextColor(0xff0d182e);
        apply.setBackgroundTintList(android.content.res.ColorStateList.valueOf(gold));
        apply.setOnClickListener(v->{
            try{
                startActivity(new Intent(WallpaperManager.ACTION_CHANGE_LIVE_WALLPAPER)
                    .putExtra(WallpaperManager.EXTRA_LIVE_WALLPAPER_COMPONENT,new ComponentName(this,WinterService.class)));
            }catch(ActivityNotFoundException ex){
                try{startActivity(new Intent(WallpaperManager.ACTION_LIVE_WALLPAPER_CHOOSER));}
                catch(ActivityNotFoundException missing){Toast.makeText(this,"Select Winterlight in your phone’s wallpaper settings.",Toast.LENGTH_LONG).show();}
            }
        });
        body.addView(apply,-1,dp(60));
        text("Scene",18,gold,10);
        choice("View","camp","Village","Forest camp");
        choice("Light","time","Night","Local clock","Day","Dusk");
        TextView label=text(getString(R.string.snow,prefs.getInt("snow",150)),15,ice,8);
        SeekBar snow=new SeekBar(this);
        snow.setContentDescription("Snowfall");snow.setMax(400);snow.setProgress(prefs.getInt("snow",150));
        snow.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener(){
            public void onProgressChanged(SeekBar s,int n,boolean user){label.setText(getString(R.string.snow,n));if(user)prefs.edit().putInt("snow",n).apply();}
            public void onStartTrackingTouch(SeekBar s){}
            public void onStopTrackingTouch(SeekBar s){}
        });
        body.addView(snow,-1,dp(44));
        CheckBox sway=new CheckBox(this);
        sway.setText(R.string.sway);sway.setTextColor(ice);sway.setChecked(prefs.getBoolean("sway",true));
        sway.setOnCheckedChangeListener((v,on)->prefs.edit().putBoolean("sway",on).apply());
        body.addView(sway,-1,dp(48));
        text("Motion & power",18,gold,10);
        choice("Renderer","mode","Adaptive 3D","Snow only","Still");
        choice("3D frame limit","fps","30 FPS","15 FPS","60 FPS");
        choice("Rest after","rest","20 seconds","10 seconds","60 seconds","While visible");
        text("Motion resumes when the wallpaper comes into view or you touch the home screen. Choose While visible to keep moving until hidden. Battery Saver and high device temperatures switch to a still image.",14,ice,6);
        text("Snow only uses a lighter scene with moving flakes. It also runs automatically if 3D is unavailable. Changes save automatically.",14,0xffbbcee9,8);
    }
}
