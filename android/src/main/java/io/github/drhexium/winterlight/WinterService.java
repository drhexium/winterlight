package io.github.drhexium.winterlight;

import android.app.Presentation;
import android.content.*;
import android.graphics.Canvas;
import android.hardware.display.*;
import android.os.*;
import android.service.wallpaper.WallpaperService;
import android.util.Log;
import android.view.*;
import android.webkit.*;
import android.widget.FrameLayout;


public final class WinterService extends WallpaperService {
    private static WinterService current;
    @Override public void onCreate(){super.onCreate();current=this;}
    @Override public void onDestroy(){current=null;super.onDestroy();}
    static void refresh(){
        if(current!=null)for(WinterEngine engine:current.engines)engine.updateLook();
    }

    // The preview and installed wallpaper can coexist. Each has its own lifecycle.
    private final java.util.Set<WinterEngine> engines = new java.util.HashSet<>();
    @Override public Engine onCreateEngine(){ return new WinterEngine(); }

    @Override public void onTrimMemory(int level){
        super.onTrimMemory(level);
        if(level>=TRIM_MEMORY_BACKGROUND || level==TRIM_MEMORY_RUNNING_CRITICAL){
            for(WinterEngine engine:engines)if(!engine.connected)engine.release();
        }
    }

    final class WinterEngine extends Engine implements SharedPreferences.OnSharedPreferenceChangeListener {
        private final Handler main=new Handler(Looper.getMainLooper());
        private final PowerManager power=getSystemService(PowerManager.class);
        private final DisplayManager displays=getSystemService(DisplayManager.class);
        private final SharedPreferences prefs=getSharedPreferences("winter",MODE_PRIVATE);
        private final Runnable rest=this::settle;
        private boolean pendingReload;
        private final Runnable reload=()->{release();start();};
        private final Runnable snowTick=this::snow;
        private final Runnable timeout=this::fallback;
        private final Runnable begin3D=()->{
            if(allowed() && this.moving && this.web==null)loadWeb();
        };
        private boolean hot;
        private Object thermal;
        @android.annotation.TargetApi(29)
        private void thermalMonitor(boolean enable){
            if(enable){
                hot=power.getCurrentThermalStatus()>=PowerManager.THERMAL_STATUS_SEVERE;
                PowerManager.OnThermalStatusChangedListener listener=status->{
                    boolean limited=status>=PowerManager.THERMAL_STATUS_SEVERE;
                    if(hot!=limited){hot=limited;if(allowed())start();}
                };
                thermal=listener;
                power.addThermalStatusListener(listener);
            }else if(thermal!=null)power.removeThermalStatusListener((PowerManager.OnThermalStatusChangedListener)thermal);
        }
        private boolean surface,visible,moving,connected,failed,ready,direct,closed;
        private int failures;
        private int w,h;

        private VirtualDisplay display;
        private Presentation window;
        private FrameLayout stack;
        private SceneView art;
        private WebView web;
        private final BroadcastReceiver state=new BroadcastReceiver(){
            @Override public void onReceive(Context c,Intent i){
                if(Intent.ACTION_SCREEN_OFF.equals(i.getAction())) hide();
                else start();
            }
        };
        private final DisplayManager.DisplayListener screen=new DisplayManager.DisplayListener(){
            public void onDisplayAdded(int id){}
            public void onDisplayRemoved(int id){}
            public void onDisplayChanged(int id){
                if(closed||physical()==null||id!=physical().getDisplayId())return;
                if(!allowed())hide();else if(!connected)start();
            }
        };
        private Display physical(){
            return Build.VERSION.SDK_INT>=30?getDisplayContext().getDisplay():displays.getDisplay(Display.DEFAULT_DISPLAY);
        }
        private boolean allowed(){
            return !closed && surface && visible && power.isInteractive() && physical()!=null
                && physical().getState()==Display.STATE_ON && getSurfaceHolder().getSurface().isValid();
        }
        @Override public void onCreate(SurfaceHolder holder){
            super.onCreate(holder);
            engines.add(this);
            if(Build.VERSION.SDK_INT>=29)thermalMonitor(true);
            setTouchEventsEnabled(true);
            setOffsetNotificationsEnabled(true);
            prefs.registerOnSharedPreferenceChangeListener(this);
            displays.registerDisplayListener(screen,main);
            IntentFilter f=new IntentFilter(Intent.ACTION_SCREEN_OFF);
            f.addAction(Intent.ACTION_SCREEN_ON);
            f.addAction(PowerManager.ACTION_POWER_SAVE_MODE_CHANGED);
            if(Build.VERSION.SDK_INT>=33)registerReceiver(state,f,Context.RECEIVER_NOT_EXPORTED);
            else registerReceiver(state,f);
        }
        private boolean lastPage,showcase;
        private Look look;
        private boolean shouldShow(){
            if(isPreview())return false;
            return ShowcaseActivity.open || (lastPage && prefs.getBoolean("rightPage",true)
                && ShowcaseWidget.installed(WinterService.this));
        }
        private boolean sway(){
            return showcase ? prefs.getBoolean("cinema",true) : prefs.getBoolean("sway",true);
        }
        private void applyLook(){
            look=new Look(prefs,showcase);
            art.applyLook(look,sway());
            if(web!=null && ready)web.evaluateJavascript("window.applyLook("+look.brightness+","+look.contrast+
                ","+look.saturation+","+showcase+","+sway()+")",null);
        }
        private void updateLook(){
            if(!allowed()||art==null)return;
            if(showcase!=shouldShow()){
                Log.i("Winterlight","Showcase "+!showcase);
                if (moving && ready && web!=null) {
                    showcase=!showcase;
                    applyLook();
                    armRest();
                } else start();
            }
        }
        @Override public void onOffsetsChanged(float x,float y,float step,float dy,int px,int py){
            boolean right=step>0 && step<=1 && x>=.999f;
            if(lastPage==right)return;
            Log.i("Winterlight","Right edge "+right);
            lastPage=right;
            updateLook();
        }
        @Override public void onSharedPreferenceChanged(SharedPreferences p,String key){
            if(closed)return;
            main.removeCallbacks(reload);
            failed=false;failures=0;
            if(allowed()){pendingReload=true;main.postDelayed(reload,300);} else release();
        }
        @Override public void onSurfaceChanged(SurfaceHolder holder,int format,int width,int height){
            super.onSurfaceChanged(holder,format,width,height);
            if(w!=width||h!=height){ release();w=width;h=height; }
            surface=width>0&&height>0;
            start();
        }
        @Override public void onVisibilityChanged(boolean shown){
            visible=shown;
            if(shown)start();else hide();
        }
        @Override public void onSurfaceDestroyed(SurfaceHolder holder){
            surface=false; release();super.onSurfaceDestroyed(holder);
        }
        @Override public void onDestroy(){
            closed=true;engines.remove(this);release();
            if(Build.VERSION.SDK_INT>=29)thermalMonitor(false);
            prefs.unregisterOnSharedPreferenceChangeListener(this);
            displays.unregisterDisplayListener(screen);
            unregisterReceiver(state);
            super.onDestroy();
        }
        @Override public void onTouchEvent(MotionEvent event){
            if(event.getActionMasked()!=MotionEvent.ACTION_DOWN||!allowed()||hot||power.isPowerSaveMode()||prefs.getString("mode","Adaptive 3D").equals("Still"))return;
            if(moving)armRest();else start();
        }

        private void armRest(){
            main.removeCallbacks(rest);
            // Loading does not count, or a slow phone would rest before the scene first moves.
            if(showcase || web!=null && !ready)return;
            String delay=prefs.getString("rest","While visible");
            if(delay.equals("While visible"))return;
            long until=SystemClock.uptimeMillis()+1000L*Integer.parseInt(delay.split(" ")[0]);
            main.postAtTime(rest,until);
        }
        private void settle(){
            moving=false;
            main.removeCallbacks(begin3D);
            main.removeCallbacks(snowTick);
            main.removeCallbacks(rest);
            main.removeCallbacks(timeout);
            if(web!=null && !ready)dropWeb();
            if(web!=null){
                web.evaluateJavascript("window.wallpaperPropertyListener?.setPaused(true)",null);
                web.animate().cancel();
                web.onPause();
                web.setRendererPriorityPolicy(WebView.RENDERER_PRIORITY_WAIVED,true);
            }
            Log.i("Winterlight","Resting");
        }
        private void hide(){
            settle();
            if(pendingReload){release();return;}
            if(display!=null && connected)display.setSurface(null);
            connected=false;
        }
        private void dropWeb(){
            ready=false;
            if(web!=null){
                stack.removeView(web);
                web.destroy();web=null;
            }
        }
        private void release(){
            main.removeCallbacksAndMessages(null);
            pendingReload=moving=connected=direct=false;
            dropWeb();
            if(window!=null){window.dismiss();window=null;}
            if(display!=null){display.release();display=null;}
            stack=null;art=null;
        }

        private void attach(){
            if(art!=null){
                if(!connected && display!=null)display.setSurface(getSurfaceHolder().getSurface());
                connected=true;return;
            }
            // A private display sends the local hardware-composited view straight to the
            // wallpaper surface. It never mirrors a physical screen or captures other apps.
            try{
                display=displays.createVirtualDisplay("Winterlight",w,h,160,getSurfaceHolder().getSurface(),
                    DisplayManager.VIRTUAL_DISPLAY_FLAG_OWN_CONTENT_ONLY|DisplayManager.VIRTUAL_DISPLAY_FLAG_PRESENTATION);
                if(display==null)throw new IllegalStateException("Display unavailable");
                window=new Presentation(WinterService.this,display.getDisplay());
                if(Build.VERSION.SDK_INT>=30)window.getWindow().setDecorFitsSystemWindows(false);
                window.getWindow().addFlags(WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED|
                    WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE|WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE);
                stack=new FrameLayout(window.getContext());
                art=new SceneView(window.getContext());
                stack.addView(art,-1,-1);
                window.setContentView(stack);window.show();
            }catch(RuntimeException e){
                Log.w("Winterlight","Using direct surface",e);
                release();direct=true;
                art=new SceneView(WinterService.this);
                art.layout(0,0,w,h);
            }
            connected=true;
        }
        private void paintDirect(){
            if(!direct||!allowed())return;
            SurfaceHolder holder=getSurfaceHolder();
            Canvas c;
            try{c=holder.lockHardwareCanvas();}catch(IllegalStateException unavailable){return;}
            if(c!=null)try{art.draw(c);}finally{holder.unlockCanvasAndPost(c);}
        }
        private void start(){
            if(!allowed())return;
            attach();
            art.configure(prefs,w>h);
            showcase=shouldShow();
            applyLook();
            String mode=prefs.getString("mode","Adaptive 3D");
            if(hot||power.isPowerSaveMode()||mode.equals("Still")){
                settle();dropWeb();paintDirect();return;
            }
            if(!moving)Log.i("Winterlight","Motion active");
            // One more attempt on a later visit after the web renderer failed.
            if(failed && failures<3 && !moving)failed=false;
            moving=true;
            if(direct||failed||mode.equals("Snow only")){
                armRest();
                main.removeCallbacks(snowTick);
                snow();return;
            }
            if(web==null){
                main.removeCallbacks(begin3D);
                main.postDelayed(begin3D,showcase ? 0 : 750);
                main.removeCallbacks(snowTick);snow();
            }
            else{
                web.setRendererPriorityPolicy(WebView.RENDERER_PRIORITY_BOUND,true);
                web.onResume();
                if(ready){armRest();web.setAlpha(1f);web.evaluateJavascript("window.wallpaperPropertyListener.setPaused(false)",null);}
                else {watch();main.removeCallbacks(snowTick);snow();}
            }
        }
        private void watch(){
            main.removeCallbacks(timeout);main.postDelayed(timeout,60000);
        }
        private void fallback(){
            failed=true;failures++;
            dropWeb();
            main.removeCallbacks(timeout);
            main.removeCallbacks(snowTick);
            if(moving&&allowed()){armRest();snow();}
            Log.i("Winterlight","Snow only");
        }
        private void snow(){
            if(!moving||!allowed())return;
            art.advance();paintDirect();
            if(prefs.getInt("snow",150)>0||sway())main.postDelayed(snowTick,67);
        }

        // The only permitted documents are bundled assets. No INTERNET permission,
        // JavaScript bridge, content provider access or file access.
        @android.annotation.SuppressLint("SetJavaScriptEnabled")
        private void loadWeb(){
            try{
                WebView page=new WebView(window.getContext());
                web=page;page.setAlpha(.01f);
                WebSettings settings=page.getSettings();
                settings.setJavaScriptEnabled(true);
                settings.setAllowFileAccess(false);settings.setAllowContentAccess(false);
                settings.setBlockNetworkLoads(true);
                page.setWebChromeClient(new WebChromeClient(){
                    @Override public boolean onConsoleMessage(ConsoleMessage msg){
                        if(msg.messageLevel()==ConsoleMessage.MessageLevel.ERROR) Log.w("Winterlight",msg.message());
                        if(msg.message().equals("winterlight:ready")) main.post(()->{
                            if(web!=page)return;
                            main.removeCallbacks(timeout);
                            main.removeCallbacks(snowTick);
                            ready=true;
                            if(!moving||!allowed()){settle();return;}
                            failures=0;
                            applyLook();armRest();
                            page.animate().alpha(1f).setDuration(320).start();
                            Log.i("Winterlight","3D ready");
                        });
                        if(msg.message().equals("winterlight:fallback"))main.post(()->{if(web==page)fallback();});
                        return true;
                    }
                });
                page.setWebViewClient(new WebViewClient(){
                    @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r){return true;}
                    @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r){
                        String path=r.getUrl().getPath();
                        if("https".equals(r.getUrl().getScheme()) && "winterlight.invalid".equals(r.getUrl().getHost()) &&
                            ("/wallpaper.html".equals(path)||"/dist/bundle.js".equals(path)||"/mobile.js".equals(path))){
                            try{return new WebResourceResponse(path.endsWith(".js")?"application/javascript":"text/html",
                                "UTF-8",getAssets().open(path.substring(1)));}
                            catch(java.io.IOException ignored){}
                        }
                        return new WebResourceResponse("text/plain","UTF-8",null);
                    }
                    @Override public boolean onRenderProcessGone(WebView view,RenderProcessGoneDetail detail){
                        if(web==view)fallback();
                        return true;
                    }
                });
                stack.addView(page,-1,-1);
                int scene=SceneView.scene(prefs);
                String time=prefs.getString("time","Night");
                String fps=prefs.getString("fps","30 FPS").split(" ")[0];
                String camera=w<h?new String[]{"&zoom=.67&panx=31&pany=3&yaw=.05&elev=-.03","&zoom=.365&panx=14&pany=-5&yaw=0&elev=-.065","&zoom=1.667"}[scene]:"";
                int scale=Math.min(6,Math.max(1,(int)Math.ceil(Math.max(w,h)/1100.0)));
                watch();
                page.loadUrl("https://winterlight.invalid/wallpaper.html?mobile=1&px="+scale+"&quality="+(fps.equals("60")?2:1)
                    +"&adaptive=1&people=20&cats=2&dogs=2&dof=0&fps="+fps+"&scene="+new String[]{"village","camp","fireside"}[scene]
                    +"&snow="+prefs.getInt("snow",150)+"&auto="+(prefs.getBoolean("sway",true)?1:0)
                    +"&hour="+(time.equals("Day")?12:time.equals("Dusk")?18:22)
                    +"&realtime="+(time.equals("Local clock")?1:0)+camera);
            }catch(RuntimeException e){
                Log.w("Winterlight","Web renderer unavailable",e);fallback();
            }
        }
    }
}
