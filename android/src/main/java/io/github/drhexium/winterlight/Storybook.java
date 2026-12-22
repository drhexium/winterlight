package io.github.drhexium.winterlight;

import android.content.Context;
import android.content.res.ColorStateList;
import android.graphics.*;
import android.graphics.drawable.*;
import android.os.SystemClock;
import android.view.View;
import android.widget.*;
import java.util.Random;

/** The storybook card look (see DESIGN.md): paper, gilt rules, holly, a fireplace and candy-stripe controls. */
final class Storybook {
    static final int INK=0xff2a1c27, INK_SOFT=0xff5b4334, PAPER=0xfff4e8cc, CREAM=0xfffbf1dc, CARD=0xfffff9ea,
        CRANBERRY=0xff8f2133, HOLLY=0xff245441, GILT=0xffb3843a, WALNUT=0xff3a2318, MIDNIGHT=0xff111b3b;

    private final Context context;
    final float dp;
    final Typeface body, strong, display;

    Storybook(Context c) {
        context=c;
        dp=c.getResources().getDisplayMetrics().density;
        body=c.getResources().getFont(R.font.alegreya_medium);
        strong=c.getResources().getFont(R.font.alegreya_extrabold);
        display=c.getResources().getFont(R.font.berkshire_swash);
    }

    private int px(float n){return Math.round(n*dp);}

    /** Warm paper with a fine, fixed grain. */
    Drawable paper() {
        BitmapDrawable d=new BitmapDrawable(context.getResources(),grain(new Random(24)));
        d.setTileModeXY(Shader.TileMode.REPEAT,Shader.TileMode.REPEAT);
        return d;
    }

    private static Bitmap grain(Random random) {
        int size=128;
        int[] pixels=new int[size*size];
        for(int i=0;i<pixels.length;i++){
            int n=random.nextInt(13)-6;
            pixels[i]=Color.rgb(244+n/2,232+n,204+n);
        }
        return Bitmap.createBitmap(pixels,size,size,Bitmap.Config.ARGB_8888);
    }

    private GradientDrawable box(int fill,int stroke,float width,float radius) {
        GradientDrawable d=new GradientDrawable();
        d.setColor(fill);
        d.setStroke(Math.max(1,px(width)),stroke);
        d.setCornerRadius(px(radius));
        return d;
    }

    /** A cream card with a walnut edge and a gilt inner rule. */
    Drawable card() {
        LayerDrawable d=new LayerDrawable(new Drawable[]{box(CARD,WALNUT,1.5f,12),box(0,GILT,1,9)});
        int in=px(4);
        d.setLayerInset(1,in,in,in,in);
        return d;
    }

    void button(Button b,boolean primary) {
        LayerDrawable face=new LayerDrawable(new Drawable[]{
            box(primary?CRANBERRY:CARD,primary?0xff54101c:0xff8b6436,1.5f,10),box(0,primary?0x88fbf1dc:0x55b3843a,1,7)});
        int in=px(3.5f);
        face.setLayerInset(1,in,in,in,in);
        InsetDrawable spaced=new InsetDrawable(face,0,px(4),0,px(4));
        b.setBackgroundTintList(null);
        b.setBackground(new RippleDrawable(ColorStateList.valueOf(0x33b3843a),spaced,null));
        b.setStateListAnimator(null);
        b.setAllCaps(false);
        b.setTypeface(primary?display:strong);
        b.setTextSize(primary?18:15);
        b.setTextColor(primary?CREAM:INK);
        b.setPadding(px(14),px(4),px(14),px(4));
    }

    void text(TextView v,Typeface face,int color) {
        v.setTypeface(face);
        v.setTextColor(color);
    }

    /** Section title followed by a berry and a gilt rule. */
    TextView heading(String title) {
        TextView v=new TextView(context){
            private final Paint p=new Paint(Paint.ANTI_ALIAS_FLAG);
            @Override protected void onDraw(Canvas c){
                super.onDraw(c);
                float x=getPaddingLeft()+getPaint().measureText(getText().toString())+px(12);
                float y=getBaseline()-px(5);
                if(x>getWidth()-px(24))return;
                p.setColor(CRANBERRY);c.drawCircle(x,y,px(3),p);
                p.setColor(GILT);c.drawRect(x+px(8),y-dp/2,getWidth()-getPaddingRight(),y+dp/2,p);
            }
        };
        v.setText(title);
        v.setTextSize(20);
        text(v,display,HOLLY);
        v.setSingleLine(true);
        return v;
    }

    void slider(SeekBar s) {
        Drawable track=new Drawable(){
            private final Paint p=new Paint(Paint.ANTI_ALIAS_FLAG);
            @Override public void draw(Canvas c){
                Rect r=getBounds();
                float middle=r.exactCenterY(), half=3.5f*dp;
                RectF bar=new RectF(r.left,middle-half,r.right,middle+half);
                Path clip=new Path();
                clip.addRoundRect(bar,half,half,Path.Direction.CW);
                c.save();c.clipPath(clip);
                c.drawColor(CREAM);
                p.setStyle(Paint.Style.STROKE);p.setStrokeWidth(4*dp);p.setColor(0xffb23a45);
                for(float x=r.left-half*2;x<r.right+half*2;x+=10*dp)c.drawLine(x,middle+half*1.5f,x+half*3,middle-half*1.5f,p);
                c.restore();
                p.setStyle(Paint.Style.STROKE);p.setStrokeWidth(dp);p.setColor(0xff6d4a2a);
                c.drawRoundRect(bar,half,half,p);
                p.setStyle(Paint.Style.FILL);
            }
            @Override public void setAlpha(int a){}
            @Override public void setColorFilter(ColorFilter f){}
            @Override public int getOpacity(){return PixelFormat.TRANSLUCENT;}
        };
        s.setProgressDrawable(track);
        s.setThumb(bauble());
        s.setThumbTintList(null);
        s.setProgressTintList(null);
        s.setSplitTrack(false);
        s.setBackground(null);
        s.setPadding(px(14),px(8),px(14),px(8));
    }

    private Drawable bauble() {
        return new Drawable(){
            private final Paint p=new Paint(Paint.ANTI_ALIAS_FLAG);
            @Override public void draw(Canvas c){
                Rect r=getBounds();
                float x=r.exactCenterX(), y=r.exactCenterY();
                p.setColor(WALNUT);c.drawCircle(x,y+dp,12*dp,p);
                p.setColor(0xffd8a447);c.drawCircle(x,y,10.5f*dp,p);
                p.setColor(0xfffbe3a2);c.drawCircle(x-3*dp,y-3*dp,3.5f*dp,p);
            }
            @Override public int getIntrinsicWidth(){return px(26);}
            @Override public int getIntrinsicHeight(){return px(28);}
            @Override public void setAlpha(int a){}
            @Override public void setColorFilter(ColorFilter f){}
            @Override public int getOpacity(){return PixelFormat.TRANSLUCENT;}
        };
    }

    private Drawable tick(boolean checked) {
        return new Drawable(){
            private final Paint p=new Paint(Paint.ANTI_ALIAS_FLAG);
            @Override public void draw(Canvas c){
                Rect r=getBounds();
                float s=22*dp, x=r.left+3*dp, y=r.exactCenterY()-s/2;
                RectF box=new RectF(x,y,x+s,y+s);
                p.setStyle(Paint.Style.FILL);p.setColor(checked?HOLLY:CARD);
                c.drawRoundRect(box,5*dp,5*dp,p);
                p.setStyle(Paint.Style.STROKE);p.setStrokeWidth(1.5f*dp);p.setColor(0xff6d4a2a);
                c.drawRoundRect(box,5*dp,5*dp,p);
                if(!checked)return;
                p.setStrokeWidth(3*dp);p.setStrokeCap(Paint.Cap.ROUND);p.setColor(CREAM);
                c.drawLine(x+5*dp,y+11.5f*dp,x+9.5f*dp,y+16*dp,p);
                c.drawLine(x+9.5f*dp,y+16*dp,x+17*dp,y+7*dp,p);
            }
            @Override public int getIntrinsicWidth(){return px(34);}
            @Override public int getIntrinsicHeight(){return px(28);}
            @Override public void setAlpha(int a){}
            @Override public void setColorFilter(ColorFilter f){}
            @Override public int getOpacity(){return PixelFormat.TRANSLUCENT;}
        };
    }

    void checkbox(CheckBox box) {
        StateListDrawable d=new StateListDrawable();
        d.addState(new int[]{android.R.attr.state_checked},tick(true));
        d.addState(new int[]{},tick(false));
        box.setButtonTintList(null);
        box.setButtonDrawable(d);
        text(box,body,INK);
        box.setTextSize(16);
        box.setPadding(px(8),0,0,0);
    }

    static void holly(Canvas c,Paint p,float x,float y,float s,float sx,float sy) {
        c.save();c.translate(x,y);c.scale(s*sx,s*sy);
        float[] points={0,0,9,-6,15,-3,19,-8,22,-2,32,0,23,4,20,9,14,4,8,6};
        Path leaf=new Path();
        leaf.moveTo(points[0],points[1]);
        for(int i=2;i<points.length;i+=2)leaf.lineTo(points[i],points[i+1]);
        leaf.close();
        for(float turn:new float[]{4,62}){
            c.save();c.translate(12,12);c.rotate(turn);
            p.setStyle(Paint.Style.FILL);p.setColor(HOLLY);c.drawPath(leaf,p);
            p.setStyle(Paint.Style.STROKE);p.setStrokeWidth(1.2f);p.setColor(INK);c.drawPath(leaf,p);
            c.restore();
        }
        p.setStyle(Paint.Style.FILL);p.setColor(CRANBERRY);
        c.drawCircle(12,12,5,p);c.drawCircle(21,15,4,p);c.drawCircle(15,21,4,p);
        p.setColor(CREAM);
        c.drawCircle(10.5f,10.5f,1.3f,p);c.drawCircle(19.8f,13.8f,1,p);c.drawCircle(13.8f,19.8f,1,p);
        c.restore();
    }

    /** Cream margin, gilt rule and holly corners drawn over the whole screen. */
    Drawable frame() {
        return new Drawable(){
            private final Paint p=new Paint(Paint.ANTI_ALIAS_FLAG);
            @Override public void draw(Canvas c){
                Rect r=getBounds();
                p.setStyle(Paint.Style.STROKE);p.setStrokeWidth(8*dp);p.setColor(CREAM);
                c.drawRect(r.left+4*dp,r.top+4*dp,r.right-4*dp,r.bottom-4*dp,p);
                p.setStrokeWidth(1.5f*dp);p.setColor(GILT);
                c.drawRect(r.left+8.5f*dp,r.top+8.5f*dp,r.right-8.5f*dp,r.bottom-8.5f*dp,p);
                float s=.9f*dp;
                holly(c,p,r.left,r.top,s,1,1);holly(c,p,r.right,r.top,s,-1,1);
                holly(c,p,r.left,r.bottom,s,1,-1);holly(c,p,r.right,r.bottom,s,-1,-1);
            }
            @Override public void setAlpha(int a){}
            @Override public void setColorFilter(ColorFilter f){}
            @Override public int getOpacity(){return PixelFormat.TRANSLUCENT;}
        };
    }

    /** A picture mounted on a card with a garland along its top. */
    ImageView picture() {
        ImageView v=new ImageView(context){
            private final Paint p=new Paint(Paint.ANTI_ALIAS_FLAG);
            @Override protected void onDraw(Canvas c){
                super.onDraw(c);
                float left=getPaddingLeft(), right=getWidth()-getPaddingRight(), top=getPaddingTop();
                p.setStyle(Paint.Style.STROKE);p.setStrokeWidth(1.5f*dp);p.setColor(GILT);
                c.drawRect(left,top,right,getHeight()-getPaddingBottom(),p);
                garland(c,p,left-4*dp,top-dp,right-left+8*dp,10*dp,dp);
            }
        };
        v.setScaleType(ImageView.ScaleType.CENTER_CROP);
        v.setCropToPadding(true);
        v.setBackground(box(CREAM,WALNUT,1.5f,4));
        v.setPadding(px(7),px(7),px(7),px(7));
        return v;
    }

    private static void garland(Canvas c,Paint p,float x,float y,float width,float sag,float dp) {
        int count=Math.max(1,(int)(width/(10*dp)));
        p.setStyle(Paint.Style.FILL);
        for(int i=0;i<=count;i++){
            float f=(float)i/count, px=x+width*f;
            float py=y+sag*(float)Math.pow(Math.sin(f*Math.PI*3),2);
            c.save();c.translate(px,py);c.rotate(i%2==0?-24:26);
            p.setColor(i%2==0?HOLLY:0xff2f6a4b);
            c.drawOval(-9*dp,-4*dp,9*dp,4*dp,p);
            c.restore();
            if(i%4==2){
                p.setColor(CRANBERRY);c.drawCircle(px,py+2*dp,3*dp,p);
                p.setColor(CREAM);c.drawCircle(px-dp,py+dp,.8f*dp,p);
            }
        }
    }

    /** Brick fireplace with stockings; the fire flickers only while it is on screen. */
    View hearth() {
        View v=new View(context){
            private final Paint p=new Paint(Paint.ANTI_ALIAS_FLAG);
            private final Path path=new Path();

            private void flame(Canvas c,int color,float x,float y,float w,float h,float lean){
                path.rewind();
                path.moveTo(x,y);
                path.cubicTo(x-w,y-h*.25f,x-w*.1f,y-h*.55f,x+w*.1f+lean,y-h);
                path.cubicTo(x+w*.15f,y-h*.55f,x+w*1.1f,y-h*.4f,x,y);
                p.setColor(color);c.drawPath(path,p);
            }

            @Override protected void onDraw(Canvas c){
                float s=Math.min(getHeight()/90f,getWidth()/300f), w=300;
                c.translate((getWidth()-w*s)/2,getHeight()-90*s);
                c.scale(s,s);
                p.setStyle(Paint.Style.FILL);p.setColor(0xff5a2a2a);
                c.drawRect(10,24,w-10,90,p);
                int[] bricks={0xff8e3b30,0xff9d4634,0xff7f3430,0xffa65039};
                for(int row=0;row<5;row++)for(int k=0;k*28+12<w-22;k++){
                    float x=12+k*28+(row%2)*13, y=27+row*13;
                    p.setColor(bricks[(row*3+k)%4]);
                    c.drawRect(x,y,Math.min(x+25,w-13),y+11,p);
                }
                float mid=w/2;
                path.rewind();
                path.addArc(mid-54,32,mid+54,92,180,180);
                path.lineTo(mid+54,90);path.lineTo(mid-54,90);path.close();
                p.setColor(0xff1c0f14);c.drawPath(path,p);
                p.setStyle(Paint.Style.STROKE);p.setStrokeWidth(4);p.setColor(0xffe9d8b2);c.drawPath(path,p);
                p.setStyle(Paint.Style.FILL);
                double t=SystemClock.uptimeMillis()*.001;
                float a=(float)Math.sin(t*7.1), b=(float)Math.sin(t*11.3+1);
                flame(c,0xffe2572b,mid,83,26,42+3*a,3*b);
                flame(c,0xffffa53a,mid+3,83,16,31+3*b,-2*a);
                flame(c,0xffffe59a,mid+1,83,10,19+2*a,2*b);
                p.setColor(0xff6b3f24);c.drawRoundRect(mid-32,81,mid+32,89,4,4,p);
                p.setColor(0xff6d4128);c.drawRect(3,13,w-3,26,p);
                p.setColor(0xff85512f);c.drawRect(0,7,w,14,p);
                for(int i=0;i<2;i++){
                    float x=i==0?w*.14f:w*.82f;
                    p.setColor(i==0?CRANBERRY:HOLLY);
                    c.drawRect(x,31,x+13,57,p);c.drawOval(x-6,47,x+13,61,p);
                    p.setColor(CREAM);c.drawRect(x-2,29,x+15,37,p);
                }
                garland(c,p,10,23,w-20,7,1);
                if(isShown()&&android.animation.ValueAnimator.areAnimatorsEnabled())postInvalidateDelayed(66);
            }
        };
        v.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_NO);
        return v;
    }
}
