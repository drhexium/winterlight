// The storybook card look for the Windows installer and settings windows (see DESIGN.md).
using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Text;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Windows.Forms;

static partial class Winterlight {
    static readonly Color ink=Color.FromArgb(42,28,39),inkSoft=Color.FromArgb(91,67,52),paper=Color.FromArgb(244,232,204),
        cream=Color.FromArgb(251,241,220),card=Color.FromArgb(255,249,234),cranberry=Color.FromArgb(143,33,51),
        holly=Color.FromArgb(36,84,65),gilt=Color.FromArgb(179,132,58),walnut=Color.FromArgb(58,35,24),midnight=Color.FromArgb(17,27,59);

    static readonly PrivateFontCollection fonts=new PrivateFontCollection();
    static FontFamily Family(string resource,string match){
        foreach(var f in fonts.Families)if(f.Name.Replace(" ","").StartsWith(match,StringComparison.OrdinalIgnoreCase))return f;
        using(var s=Assembly.GetExecutingAssembly().GetManifestResourceStream(resource)){
            if(s!=null){
                var bytes=new byte[s.Length];s.Read(bytes,0,bytes.Length);
                var memory=Marshal.AllocCoTaskMem(bytes.Length); // must outlive the collection
                Marshal.Copy(bytes,0,memory,bytes.Length);
                fonts.AddMemoryFont(memory,bytes.Length);
            }
        }
        foreach(var f in fonts.Families)if(f.Name.Replace(" ","").StartsWith(match,StringComparison.OrdinalIgnoreCase))return f;
        return new FontFamily("Georgia");
    }
    static Font Make(FontFamily family,float size){
        var style=family.IsStyleAvailable(FontStyle.Regular)?FontStyle.Regular:FontStyle.Bold;
        return new Font(family,size,style);
    }
    static Font Body(float size){return Make(Family("alegreya_medium.ttf","AlegreyaMedium"),size);}
    static Font Strong(float size){return Make(Family("alegreya_extrabold.ttf","AlegreyaExtraBold"),size);}
    static Font Display(float size){return Make(Family("berkshire_swash.ttf","BerkshireSwash"),size);}

    static GraphicsPath Round(RectangleF r,float radius){
        var path=new GraphicsPath();float d=radius*2;
        path.AddArc(r.X,r.Y,d,d,180,90);path.AddArc(r.Right-d,r.Y,d,d,270,90);
        path.AddArc(r.Right-d,r.Bottom-d,d,d,0,90);path.AddArc(r.X,r.Bottom-d,d,d,90,90);
        path.CloseFigure();return path;
    }
    static void Smooth(Graphics g){g.SmoothingMode=SmoothingMode.AntiAlias;g.TextRenderingHint=TextRenderingHint.AntiAliasGridFit;}
    static void Dot(Graphics g,Color color,float x,float y,float r){using(var b=new SolidBrush(color))g.FillEllipse(b,x-r,y-r,r*2,r*2);}

    static void Holly(Graphics g,float x,float y,float s,float sx,float sy){
        var state=g.Save();g.TranslateTransform(x,y);g.ScaleTransform(s*sx,s*sy);
        using(var leaf=new SolidBrush(holly))using(var line=new Pen(ink,1.2f)){
            foreach(float turn in new[]{4f,62f}){
                var inner=g.Save();g.TranslateTransform(12,12);g.RotateTransform(turn);
                var points=new[]{new PointF(0,0),new PointF(9,-6),new PointF(15,-3),new PointF(19,-8),new PointF(22,-2),new PointF(32,0),new PointF(23,4),new PointF(20,9),new PointF(14,4),new PointF(8,6)};
                g.FillPolygon(leaf,points);g.DrawPolygon(line,points);g.Restore(inner);
            }
        }
        Dot(g,cranberry,12,12,5);Dot(g,cranberry,21,15,4);Dot(g,cranberry,15,21,4);
        Dot(g,cream,10.5f,10.5f,1.3f);Dot(g,cream,19.8f,13.8f,1);Dot(g,cream,13.8f,19.8f,1);
        g.Restore(state);
    }

    // A garland with berries, hung across the given width.
    static void Garland(Graphics g,float x,float y,float width,float sag){
        int count=(int)(width/10);
        for(int i=0;i<=count;i++){
            float f=(float)i/count,px=x+width*f,py=y+sag*(float)Math.Pow(Math.Sin(f*Math.PI*3),2);
            var state=g.Save();g.TranslateTransform(px,py);g.RotateTransform(i%2==0?-24:26);
            using(var b=new SolidBrush(i%2==0?holly:Color.FromArgb(47,106,75)))g.FillEllipse(b,-9,-4,18,8);
            g.Restore(state);
            if(i%4==2){Dot(g,cranberry,px,py+2,3);Dot(g,cream,px-1,py+1,.8f);}
        }
    }

    // Brick fireplace with a mantel, stockings and a painted fire.
    sealed class Hearth:Control{
        public Hearth(){DoubleBuffered=true;BackColor=paper;TabStop=false;AccessibleRole=AccessibleRole.Graphic;AccessibleName="";}
        static void Flame(Graphics g,Color color,float x,float y,float w,float h){
            using(var path=new GraphicsPath())using(var brush=new SolidBrush(color)){
                path.AddBezier(x,y,x-w,y-h*.25f,x-w*.1f,y-h*.55f,x+w*.1f,y-h);
                path.AddBezier(x+w*.1f,y-h,x+w*.15f,y-h*.55f,x+w*1.1f,y-h*.4f,x,y);
                g.FillPath(brush,path);
            }
        }
        protected override void OnPaint(PaintEventArgs e){
            var g=e.Graphics;Smooth(g);
            float s=Height/84f;g.ScaleTransform(s,s);float w=Width/s;
            using(var b=new SolidBrush(Color.FromArgb(90,42,42)))g.FillRectangle(b,10,22,w-20,62);
            Color[] bricks={Color.FromArgb(142,59,48),Color.FromArgb(157,70,52),Color.FromArgb(127,52,48),Color.FromArgb(166,80,57)};
            for(int row=0;row<5;row++)for(int k=0;k*28+12<w-22;k++){
                float bx=12+k*28+(row%2)*13,by=25+row*12;
                using(var b=new SolidBrush(bricks[(row*3+k)%4]))g.FillRectangle(b,bx,by,Math.Min(25,w-13-bx),10);
            }
            float c=w/2;
            using(var opening=new GraphicsPath()){
                opening.AddArc(c-52,30,104,56,180,180);opening.AddLine(c+52,84,c-52,84);opening.CloseFigure();
                using(var b=new SolidBrush(Color.FromArgb(28,15,20)))g.FillPath(b,opening);
                using(var p=new Pen(Color.FromArgb(233,216,178),4))g.DrawPath(p,opening);
            }
            Flame(g,Color.FromArgb(226,87,43),c,77,24,40);Flame(g,Color.FromArgb(255,165,58),c+3,77,15,30);Flame(g,Color.FromArgb(255,229,154),c+1,77,9,18);
            using(var log=new SolidBrush(Color.FromArgb(107,63,36)))using(var line=new Pen(ink,1.2f))using(var path=Round(new RectangleF(c-30,75,60,8),4)){g.FillPath(log,path);g.DrawPath(line,path);}
            using(var b=new SolidBrush(Color.FromArgb(109,65,40)))using(var p=new Pen(ink,1.5f)){
                g.FillRectangle(b,3,11,w-6,12);g.DrawRectangle(p,3,11,w-6,12);
                using(var top=new SolidBrush(Color.FromArgb(133,81,47))){g.FillRectangle(top,0,6,w-1,6);g.DrawRectangle(p,0,6,w-1,6);}
            }
            for(int i=0;i<2;i++){
                float x=i==0?w*.14f:w*.82f;
                using(var b=new SolidBrush(i==0?cranberry:holly)){g.FillRectangle(b,x,28,13,24);g.FillEllipse(b,x-6,43,19,13);}
                using(var b=new SolidBrush(cream))g.FillRectangle(b,x-2,26,17,7);
            }
            Garland(g,10,20,w-20,6);
        }
    }

    // Paper-label button; BackColor and ForeColor choose cranberry, holly or cream.
    sealed class CardButton:Button{
        bool hover;
        public CardButton(){SetStyle(ControlStyles.UserPaint|ControlStyles.AllPaintingInWmPaint|ControlStyles.OptimizedDoubleBuffer,true);}
        protected override void OnMouseEnter(EventArgs e){hover=true;Invalidate();base.OnMouseEnter(e);}
        protected override void OnMouseLeave(EventArgs e){hover=false;Invalidate();base.OnMouseLeave(e);}
        protected override void OnPaint(PaintEventArgs e){
            var g=e.Graphics;Smooth(g);g.Clear(Parent==null?paper:Parent.BackColor);
            var fill=Enabled?(hover?ControlPaint.Light(BackColor,.15f):BackColor):Color.FromArgb(214,200,170);
            using(var path=Round(new RectangleF(1,1,Width-3,Height-3),7)){
                using(var b=new SolidBrush(fill))g.FillPath(b,path);
                using(var p=new Pen(BackColor==card?gilt:walnut,1.4f))g.DrawPath(p,path);
            }
            if(BackColor!=card)using(var path=Round(new RectangleF(4,4,Width-9,Height-9),5))using(var p=new Pen(Color.FromArgb(120,cream)))g.DrawPath(p,path);
            using(var b=new SolidBrush(Enabled?ForeColor:inkSoft))using(var format=new StringFormat{Alignment=StringAlignment.Center,LineAlignment=StringAlignment.Center})
                g.DrawString(Text,Font,b,new RectangleF(0,1,Width,Height),format);
            if(Focused&&ShowFocusCues)using(var path=Round(new RectangleF(3,3,Width-7,Height-7),5))using(var p=new Pen(holly,2))g.DrawPath(p,path);
        }
    }

    // Candy-stripe track with a brass bauble, drawn over the native track bar so input stays native.
    sealed class CandySlider:TrackBar{
        [StructLayout(LayoutKind.Sequential)] struct Box{public int Left,Top,Right,Bottom;}
        [DllImport("user32.dll")] static extern IntPtr SendMessage(IntPtr window,int message,IntPtr w,ref Box box);
        public CandySlider(){SetStyle(ControlStyles.UserPaint|ControlStyles.AllPaintingInWmPaint|ControlStyles.OptimizedDoubleBuffer,true);}
        protected override void OnValueChanged(EventArgs e){base.OnValueChanged(e);Invalidate();}
        protected override void OnMouseMove(MouseEventArgs e){base.OnMouseMove(e);if(e.Button!=MouseButtons.None)Invalidate();}
        protected override void OnMouseUp(MouseEventArgs e){base.OnMouseUp(e);Invalidate();}
        protected override void OnGotFocus(EventArgs e){base.OnGotFocus(e);Invalidate();}
        protected override void OnLostFocus(EventArgs e){base.OnLostFocus(e);Invalidate();}
        protected override void OnPaint(PaintEventArgs e){
            var g=e.Graphics;Smooth(g);g.Clear(paper);
            var box=new Box();SendMessage(Handle,0x419,IntPtr.Zero,ref box); // TBM_GETTHUMBRECT
            float middle=Height/2f,x=(box.Left+box.Right)/2f;
            using(var path=Round(new RectangleF(6,middle-3.5f,Width-12,7),3.5f)){
                using(var b=new HatchBrush(HatchStyle.WideUpwardDiagonal,Color.FromArgb(178,58,69),cream))g.FillPath(b,path);
                using(var p=new Pen(Color.FromArgb(109,74,42)))g.DrawPath(p,path);
            }
            Dot(g,walnut,x,middle+1,9.5f);Dot(g,Color.FromArgb(216,164,71),x,middle,8.5f);Dot(g,Color.FromArgb(251,227,162),x-2.5f,middle-2.5f,2.8f);
            if(Focused)using(var p=new Pen(holly,2))g.DrawEllipse(p,x-11,middle-11,22,22);
        }
    }

    sealed class Tick:CheckBox{
        public Tick(){SetStyle(ControlStyles.UserPaint|ControlStyles.AllPaintingInWmPaint|ControlStyles.OptimizedDoubleBuffer,true);Cursor=Cursors.Hand;}
        protected override void OnPaint(PaintEventArgs e){
            var g=e.Graphics;Smooth(g);g.Clear(paper);
            float y=Height/2f-9;
            using(var path=Round(new RectangleF(2,y,18,18),4)){
                using(var b=new SolidBrush(Checked?holly:card))g.FillPath(b,path);
                using(var p=new Pen(Color.FromArgb(109,74,42),1.4f))g.DrawPath(p,path);
                if(Focused&&ShowFocusCues)using(var p=new Pen(cranberry,2))g.DrawPath(p,path);
            }
            if(Checked)using(var p=new Pen(cream,2.6f))g.DrawLines(p,new[]{new PointF(6,y+9),new PointF(10,y+13),new PointF(17,y+5)});
            using(var b=new SolidBrush(ForeColor))using(var format=new StringFormat{LineAlignment=StringAlignment.Center})
                g.DrawString(Text,Font,b,new RectangleF(27,1,Width-27,Height),format);
        }
    }

    // Section title followed by a gilt rule and a berry.
    sealed class Heading:Label{
        protected override void OnPaint(PaintEventArgs e){
            var g=e.Graphics;Smooth(g);
            using(var b=new SolidBrush(ForeColor))g.DrawString(Text,Font,b,0,(Height-Font.GetHeight(g))/2);
            float x=g.MeasureString(Text,Font).Width+6,y=Height/2f+2;
            if(x<Width-20){using(var p=new Pen(gilt))g.DrawLine(p,x+6,y,Width-4,y);Dot(g,cranberry,x+2,y,3);}
        }
    }

    // Cream margin, gilt rule and holly corners painted on the form itself.
    static void CardFrame(Form f){
        f.Paint+=(s,e)=>{
            var g=e.Graphics;Smooth(g);var r=f.ClientRectangle;
            using(var p=new Pen(cream,10))g.DrawRectangle(p,5,5,r.Width-10,r.Height-10);
            using(var p=new Pen(gilt,1.5f))g.DrawRectangle(p,10.5f,10.5f,r.Width-21,r.Height-21);
            Holly(g,0,0,.82f,1,1);Holly(g,r.Width,0,.82f,-1,1);Holly(g,0,r.Height,.82f,1,-1);Holly(g,r.Width,r.Height,.82f,-1,-1);
        };
    }
}
