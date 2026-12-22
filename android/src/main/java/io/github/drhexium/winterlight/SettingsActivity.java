package io.github.drhexium.winterlight;

import android.app.*;
import android.content.*;

import android.os.Bundle;
import android.view.*;
import android.widget.*;
import java.util.Arrays;

public final class SettingsActivity extends Activity {
    private SharedPreferences prefs;

    private LinearLayout body;
    private ImageView hero;
    private Storybook style;
    private LinearLayout page;
    private int dp(int n){return Math.round(n*getResources().getDisplayMetrics().density);}

    private TextView text(String title,int size,int color,int top){
        TextView v=new TextView(this);
        v.setText(title); v.setTextSize(size); style.text(v,style.body,color);
        v.setPadding(0,dp(top),0,dp(6));
        body.addView(v);
        return v;
    }

    /** Starts a new paper card headed by a section title; later rows are added to it. */
    private void section(String title){
        body=new LinearLayout(this);
        body.setOrientation(LinearLayout.VERTICAL);
        body.setBackground(style.card());
        body.setPadding(dp(16),dp(14),dp(16),dp(14));
        LinearLayout.LayoutParams space=new LinearLayout.LayoutParams(-1,-2);
        space.topMargin=dp(14);
        page.addView(body,space);
        TextView heading=style.heading(title);
        heading.setPadding(0,0,0,dp(8));
        body.addView(heading,-1,-2);
    }

    private void updateArt(){
        hero.setImageResource(SceneView.artId(SceneView.scene(prefs),true,prefs.getString("time","Night")));
    }

    private void choice(String title,String key,String... choices){
        Button b=new Button(this);
        String fallback=key.equals("scene")?SceneView.SCENES[SceneView.scene(prefs)]:choices[0];
        String current=prefs.getString(key,fallback);
        b.setAllCaps(false); b.setText(getString(R.string.choice,title,current));
        style.button(b,false);
        b.setOnClickListener(v->{
            String value=prefs.getString(key,fallback);
            new AlertDialog.Builder(this,R.style.PaperDialog).setTitle(title).setSingleChoiceItems(choices,Arrays.asList(choices).indexOf(value),(d,i)->{
                prefs.edit().putString(key,choices[i]).apply();
                b.setText(getString(R.string.choice,title,choices[i])); updateArt(); d.dismiss();
            }).show();
        });
        body.addView(b,-1,dp(54));
    }

    private void toggle(int title,String key){
        CheckBox option=new CheckBox(this);
        option.setText(title);style.checkbox(option);
        option.setChecked(prefs.getBoolean(key,true));
        option.setOnCheckedChangeListener((v,on)->prefs.edit().putBoolean(key,on).apply());
        body.addView(option,-1,dp(48));
    }

    private void preview(boolean show){
        hero.setColorFilter(new Look(prefs,show).filter);
    }

    private void tones(boolean show){
        section(show?"Showcase colors":"Home screen colors");
        String[] names={"Brightness","Contrast","Saturation"};
        for(int i=0;i<names.length;i++){
            String key=(show?"show_":"home_")+Look.KEYS[i];
            String name=names[i];
            int value=prefs.getInt(key,show?Look.SHOW[i]:Look.HOME[i]);
            TextView label=text(getString(R.string.tone,name,value),15,Storybook.INK,4);
            SeekBar slider=new SeekBar(this);
            style.slider(slider);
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
        style=new Storybook(this);
        getWindow().setStatusBarColor(Storybook.MIDNIGHT);
        getWindow().setNavigationBarColor(Storybook.MIDNIGHT);
        ScrollView scroll=new ScrollView(this);
        page=new LinearLayout(this);
        page.setOrientation(LinearLayout.VERTICAL);
        page.setPadding(dp(12),dp(14),dp(12),dp(36));
        body=page;
        scroll.addView(page);
        FrameLayout framed=new FrameLayout(this);
        framed.setBackground(style.paper());
        framed.setForeground(style.frame());
        framed.setPadding(dp(9),dp(9),dp(9),dp(9));
        framed.addView(scroll);
        setContentView(framed);
        LinearLayout header=new LinearLayout(this);
        header.setGravity(Gravity.CENTER_VERTICAL);
        TextView title=new TextView(this);
        title.setText(R.string.app_name);
        title.setTextSize(32);
        style.text(title,style.display,Storybook.CRANBERRY);
        header.addView(title,new LinearLayout.LayoutParams(0,-2,1));
        TextView version=new TextView(this);
        version.setText(BuildConfig.VERSION_NAME);
        style.text(version,style.strong,Storybook.INK_SOFT);
        version.setTextSize(14);
        header.addView(version);
        header.setPadding(dp(22),0,dp(22),dp(4));
        body.addView(header,-1,-2);
        body.addView(style.hearth(),-1,dp(92));
        hero=style.picture();
        body.addView(hero,-1,dp(170));updateArt();preview(false);
        Button apply=new Button(this);
        apply.setText(R.string.apply);style.button(apply,true);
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
        Button open=new Button(this);
        open.setText(R.string.open);style.button(open,false);
        open.setOnClickListener(v->{
            android.app.WallpaperInfo info=WallpaperManager.getInstance(this).getWallpaperInfo();
            if(info==null||!getPackageName().equals(info.getPackageName()))apply.performClick();
            else startActivity(new Intent(this,ShowcaseActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_NO_ANIMATION));
        });
        body.addView(open,-1,dp(52));
        section("Scene");
        choice("View","scene",SceneView.SCENES);
        choice("Light","time","Night","Local clock","Day","Dusk");
        TextView label=text(getString(R.string.snow,prefs.getInt("snow",150)),15,Storybook.INK,8);
        SeekBar snow=new SeekBar(this);
        style.slider(snow);
        snow.setContentDescription("Snowfall");snow.setMax(400);snow.setProgress(prefs.getInt("snow",150));
        snow.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener(){
            public void onProgressChanged(SeekBar s,int n,boolean user){label.setText(getString(R.string.snow,n));if(user)prefs.edit().putInt("snow",n).apply();}
            public void onStartTrackingTouch(SeekBar s){}
            public void onStopTrackingTouch(SeekBar s){}
        });
        body.addView(snow,-1,dp(44));
        CheckBox sway=new CheckBox(this);
        sway.setText(R.string.sway);style.checkbox(sway);sway.setChecked(prefs.getBoolean("sway",true));
        sway.setOnCheckedChangeListener((v,on)->prefs.edit().putBoolean("sway",on).apply());
        body.addView(sway,-1,dp(48));
        section("Showcase");
        text("Place the Winterlight Showcase widget on the last home page. Tap Fullscreen to hide the dock and status bar. Tap again or swipe right to return.",15,Storybook.INK,0);
        toggle(R.string.last,"rightPage");
        toggle(R.string.cinema,"cinema");
        section("Motion & power");
        choice("Renderer","mode","Adaptive 3D","Snow only","Still");
        choice("3D frame limit","fps","30 FPS","15 FPS","60 FPS");
        choice("Rest after","rest","While visible","10 seconds","20 seconds","60 seconds");
        text("Motion resumes when the wallpaper comes into view or you touch the home screen. Choose 10, 20 or 60 seconds under Rest after to save power. Battery Saver and high device temperatures switch to a still image.",15,Storybook.INK,6);
        text("Snow only uses a lighter scene with moving flakes. It also runs automatically if 3D is unavailable. Changes save automatically.",14,Storybook.INK_SOFT,8);
        tones(false);
        tones(true);
        Button reset=new Button(this);reset.setText(R.string.reset);style.button(reset,false);
        reset.setOnClickListener(v->{
            SharedPreferences.Editor e=prefs.edit();
            for(String key:Look.KEYS)e.remove("home_"+key).remove("show_"+key);
            e.apply();recreate();
        });
        LinearLayout.LayoutParams last=new LinearLayout.LayoutParams(-1,dp(58));
        last.topMargin=dp(12);
        page.addView(reset,last);
    }
}
