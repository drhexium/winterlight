package io.github.drhexium.winterlight;

import android.app.*;
import android.content.*;

import android.graphics.Typeface;
import android.os.Bundle;
import android.view.*;
import android.widget.*;
import java.util.Arrays;

public final class SettingsActivity extends Activity {
    private TextView destination;
    private SharedPreferences prefs;

    @Override protected void onResume(){
        super.onResume();
        updateDestination();
    }

    private void updateDestination(){
        WallpaperManager wm=WallpaperManager.getInstance(this);
        String where="Your phone chooses where the live wallpaper is applied.";
        if(android.os.Build.VERSION.SDK_INT>=34){
            WallpaperInfo home=wm.getWallpaperInfo(WallpaperManager.FLAG_SYSTEM);
            WallpaperInfo lock=wm.getWallpaperInfo(WallpaperManager.FLAG_LOCK);
            boolean onHome=home!=null && getPackageName().equals(home.getPackageName());
            // Android can store a shared wallpaper only under FLAG_SYSTEM.
            boolean onLock=lock!=null ? getPackageName().equals(lock.getPackageName())
                : onHome && wm.getWallpaperId(WallpaperManager.FLAG_LOCK)<0;
            if(onHome || onLock)where="Live on "+(onHome && onLock?"home and lock screens":onHome?"home screen":"lock screen")+".";
        }
        destination.setText(getString(R.string.destination,where));
    }

    private void lockStill(Button button){
        int res=SceneView.artId(prefs.getBoolean("camp",false),false,prefs.getString("time","Night"));
        button.setEnabled(false);
        new Thread(()->{
            boolean done=false;
            try(java.io.InputStream input=getResources().openRawResource(res)){
                WallpaperManager wm=WallpaperManager.getInstance(this);
                done=wm.setStream(input,null,false,WallpaperManager.FLAG_LOCK)>0;
            }catch(java.io.IOException | RuntimeException failure){
                android.util.Log.w("Winterlight","Lock image unavailable",failure);
            }
            int message=done?R.string.lock_ok:R.string.lock_failed;
            runOnUiThread(()->{
                if(isDestroyed() || isFinishing())return;
                button.setEnabled(true);
                updateDestination();
                Toast.makeText(this,message,Toast.LENGTH_LONG).show();
            });
        },"Winterlight lock image").start();
    }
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

    private void toggle(int title,String key){
        CheckBox option=new CheckBox(this);
        option.setText(title);option.setTextColor(ice);
        option.setChecked(prefs.getBoolean(key,true));
        option.setOnCheckedChangeListener((v,on)->prefs.edit().putBoolean(key,on).apply());
        body.addView(option,-1,dp(48));
    }

    private void preview(boolean show){
        hero.setColorFilter(new Look(prefs,show).filter);
    }

    private void tones(boolean show){
        text(show?"Showcase colors":"Home screen colors",18,gold,16);
        String[] names={"Brightness","Contrast","Saturation"};
        for(int i=0;i<names.length;i++){
            String key=(show?"show_":"home_")+Look.KEYS[i];
            String name=names[i];
            int value=prefs.getInt(key,show?Look.SHOW[i]:Look.HOME[i]);
            TextView label=text(getString(R.string.tone,name,value),15,ice,0);
            SeekBar slider=new SeekBar(this);
            slider.setContentDescription(name);
            slider.setMin(60);slider.setMax(i==0?130:150);slider.setProgress(value);
            slider.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener(){
                public void onProgressChanged(SeekBar s,int n,boolean user){
                    label.setText(getString(R.string.tone,name,n));
                    if(user){prefs.edit().putInt(key,n).apply();preview(show);}
                }
                public void onStartTrackingTouch(SeekBar s){}
                public void onStopTrackingTouch(SeekBar s){}
            });
            body.addView(slider,-1,dp(40));
        }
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
        body.addView(hero,-1,dp(156));updateArt();preview(false);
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
        destination=text("",14,ice,4);
        Button lock=new Button(this);
        lock.setAllCaps(false);lock.setText(R.string.lock_only);
        lock.setOnClickListener(v->new AlertDialog.Builder(this).setTitle(R.string.lock_only)
            .setMessage(R.string.lock_confirm).setNegativeButton(android.R.string.cancel,null)
            .setPositiveButton(R.string.lock_apply,(dialog,which)->lockStill(lock)).show());
        body.addView(lock,-1,dp(52));
        Button open=new Button(this);
        open.setText(R.string.open);open.setAllCaps(false);open.setTextColor(ice);
        open.setBackgroundTintList(android.content.res.ColorStateList.valueOf(0xff24385b));
        open.setOnClickListener(v->{
            android.app.WallpaperInfo info=WallpaperManager.getInstance(this).getWallpaperInfo();
            if(info==null||!getPackageName().equals(info.getPackageName()))apply.performClick();
            else startActivity(new Intent(this,ShowcaseActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_NO_ANIMATION));
        });
        body.addView(open,-1,dp(52));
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
        text("Showcase",18,gold,10);
        text("Place the Winterlight Showcase widget on the last home page. Tap Fullscreen to hide the dock and status bar. Tap again or swipe right to return.",14,ice,0);
        toggle(R.string.last,"rightPage");
        toggle(R.string.cinema,"cinema");
        text("Motion & power",18,gold,10);
        choice("Renderer","mode","Adaptive 3D","Snow only","Still");
        choice("3D frame limit","fps","30 FPS","15 FPS","60 FPS");
        choice("Rest after","rest","20 seconds","10 seconds","60 seconds","While visible");
        text("Motion resumes when the wallpaper comes into view or you touch the home screen. Choose While visible to keep moving until hidden. Battery Saver and high device temperatures switch to a still image.",14,ice,6);
        text("Snow only uses a lighter scene with moving flakes. It also runs automatically if 3D is unavailable. Changes save automatically.",14,0xffbbcee9,8);
        tones(false);
        tones(true);
        Button reset=new Button(this);reset.setText(R.string.reset);reset.setAllCaps(false);
        reset.setOnClickListener(v->{
            SharedPreferences.Editor e=prefs.edit();
            for(String key:Look.KEYS)e.remove("home_"+key).remove("show_"+key);
            e.apply();recreate();
        });
        body.addView(reset,-1,dp(50));
    }
}
