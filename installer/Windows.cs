using System;
using System.IO;
using System.Linq;
using System.Drawing;
using System.Windows.Forms;
using System.Collections.Generic;
using System.Globalization;
using System.Threading.Tasks;
using Map=System.Collections.Generic.Dictionary<string,object>;

static partial class Winterlight {
    static readonly Color ink=Color.FromArgb(19,31,57),gold=Color.FromArgb(255,215,132),ice=Color.FromArgb(222,232,248);
    static Form Window(string title,int width,int height){
        var f=new Form{Text=title,Font=new Font("Segoe UI",10),BackColor=ink,ForeColor=ice,StartPosition=FormStartPosition.CenterScreen,FormBorderStyle=FormBorderStyle.FixedSingle,MaximizeBox=false,AutoScaleMode=AutoScaleMode.Dpi,ClientSize=new Size(width,height)};
        f.Icon=Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        return f;
    }
    static Label Caption(Control parent,string text,int x,int y,int w,int h,bool bold=false){
        var c=new Label{Text=text,Left=x,Top=y,Width=w,Height=h,ForeColor=bold?gold:ice,Font=new Font("Segoe UI",bold?11:10,bold?FontStyle.Bold:FontStyle.Regular),TextAlign=ContentAlignment.MiddleLeft};
        parent.Controls.Add(c);return c;
    }
    static Button ActionButton(Control parent,string text,int x,int y,int w){
        var b=new Button{Text=text,Left=x,Top=y,Width=w,Height=34,FlatStyle=FlatStyle.Flat,ForeColor=ink,BackColor=gold,Cursor=Cursors.Hand};
        b.FlatAppearance.BorderSize=0;parent.Controls.Add(b);return b;
    }
    static Form Setup(){
        var f=Window("Winterlight Setup",500,490);
        using(var stream=System.Reflection.Assembly.GetExecutingAssembly().GetManifestResourceStream("thumb.png"))
        using(var img=Image.FromStream(stream)){
            f.Controls.Add(new PictureBox{Width=500,Height=195,Image=new Bitmap(img),SizeMode=PictureBoxSizeMode.CenterImage});
        }
        Caption(f,"Winterlight   /   Animated Alpine village",22,204,458,36,true);
        Caption(f,"Apply Winterlight to your primary display and add Winterlight Settings to Start. Setup restarts Lively and preserves existing Winterlight preferences.",22,245,457,66);
        Caption(f,"Setup uses WinGet to install missing components under their package agreements. These include Lively Wallpaper, WebView2, Visual C++ and .NET Desktop 9. Internet access and Windows approval may be needed.",22,313,452,94);
        var status=Caption(f,"Ready to install",22,410,460,30);
        var cancel=ActionButton(f,"Cancel",230,446,104);
        var install=ActionButton(f,"Install",347,446,130);
        bool busy=false,done=false;
        f.FormClosing+=(s,e)=>{e.Cancel=busy;};
        cancel.Click+=(s,e)=>f.Close();
        install.Click+=async(s,e)=>{
            if(done){Run(app,"--settings");f.Close();return;}
            busy=true;install.Enabled=cancel.Enabled=false;
            try{
                await Task.Run(()=>Install(text=>f.BeginInvoke((Action)(()=>status.Text=text))));
                done=true;status.Text="Winterlight is installed.";cancel.Text="Close";install.Text="Open settings";
            }catch(Exception ex){
                status.Text="Installation needs attention.";
                MessageBox.Show(f,ex.Message,"Winterlight",MessageBoxButtons.OK,MessageBoxIcon.Warning);
            }finally{busy=false;install.Enabled=cancel.Enabled=true;}
        };
        return f;
    }
    static string Display(string key,double value){
        if(key=="scene")return value==1?"Forest camp":"Village";
        if(key=="quality")return new[]{"Low-end","Economy","Balanced","Ultra"}[(int)value];
        if(key=="pixelSize")return value==0?"Auto":value+"×";
        if(key=="hour")return TimeSpan.FromMinutes(Math.Round(value*60)%1440).ToString(@"hh\:mm");
        if(new[]{"exposure","contrast","keyLight","ambLight","shadows","windows","lamps","poolLight","glow","skyLight","wind","orbitSpeed"}.Contains(key))return value+"%";
        return value.ToString("0.#")+(key=="rotation"||key=="tilt"?"°":key=="magnification"||key=="volume"||key=="snow"||key=="softFocus"||key=="snowCover"?"%":"");
    }
    static Form Settings(){
        int monitor=Monitor();
        var config=Path.Combine(save,monitor.ToString(),"LivelyProperties.json");
        var defaults=Read(Path.Combine(wall,"LivelyProperties.json"));
        var props=File.Exists(config)?Read(config):defaults;
        int height=Math.Min(820,Screen.PrimaryScreen.WorkingArea.Height-70);
        var f=Window("Winterlight Settings",456,height);
        Caption(f,"Winterlight",16,6,220,36,true);
        var close=ActionButton(f,"Close",350,9,86);
        close.Click+=(s,e)=>f.Close();f.CancelButton=close;
        var basic=new Panel{Left=0,Top=98,Width=456,Height=height-139,AutoScroll=true};
        var advanced=new Panel{Bounds=basic.Bounds,AutoScroll=true};
        f.Controls.AddRange(new Control[]{basic,advanced});
        var first=ActionButton(f,"Basic",16,53,206);
        var second=ActionButton(f,"Advanced",230,53,206);
        Action<bool> select=more=>{
            basic.Visible=!more;
            advanced.Visible=more;
            first.BackColor=second.ForeColor=more?Color.FromArgb(42,59,90):gold;
            second.BackColor=first.ForeColor=more?gold:Color.FromArgb(42,59,90);
        };
        first.Click+=(s,e)=>select(false);
        second.Click+=(s,e)=>select(true);
        select(false);
        var status=Caption(f,"Changes apply automatically",16,height-37,430,31);
        var pending=new Dictionary<string,string>();
        var timer=new System.Windows.Forms.Timer{Interval=260};
        var cameraReset=new List<Action>();
        var lightReset=new List<Action>();
        TrackBar hour=null;
        CheckBox live=null,cycle=null;
        bool sending=false,closing=false;
        Action<string,string> queue=(key,value)=>{
            pending[key]=value;status.Text="Applying…";timer.Stop();timer.Start();
        };
        timer.Tick+=async(s,e)=>{
            if(sending)return;
            timer.Stop();sending=true;
            var batch=new Dictionary<string,string>(pending);pending.Clear();
            try{
                await Task.Run(()=>{
                    if(!Running()||Monitor()!=monitor)throw new Exception("Open Winterlight in Lively to apply changes.");
                    foreach(var kv in batch)Send("setprop --monitor "+monitor+" --property "+Quote(kv.Key+"="+kv.Value));
                });
                status.Text="Applied to display "+monitor;
            }catch(Exception ex){status.Text=ex.Message;}
            finally{sending=false;if(closing&&pending.Count==0)f.Close();}
        };
        f.FormClosing+=(s,e)=>{
            if((sending||pending.Count>0)&&e.CloseReason==CloseReason.UserClosing){
                closing=true;basic.Enabled=advanced.Enabled=false;e.Cancel=true;
            }
        };
        f.FormClosed+=(s,e)=>timer.Dispose();
        string[] descriptions={
            "30 FPS  ·  Coarser pixels with Auto render style",
            "30 FPS  ·  Original pixel size, lighter effects",
            "60 FPS  ·  Detailed trees and soft lighting",
            "60 FPS  ·  Full forest detail and finest shadows"
        };
        int y=0;
        string[] groups={
            "Display|scene quality pixelSize softFocus autoOrbit aurora",
            "Life outdoors|people campers cats squirrels dogs campDog snow snowCover",
            "Music|music volume",
            "Performance|fps adaptive batterySaver",
            "Camera|rotation tilt magnification horizontal vertical orbitSpeed",
            "Time of day|hour realTime cycle",
            "Lighting and tone|exposure contrast keyLight ambLight shadows windows lamps poolLight glow skyLight",
            "Atmosphere|wind events sound"
        };
        var panel=basic;
        var sceneRows=new Dictionary<string,Control[]>();
        TrackBar selector=null;
        foreach(string group in groups){
            if(group.StartsWith("Performance|")){panel=advanced;y=0;}
            var parts=group.Split('|');
            Caption(panel,parts[0],16,y,210,39,true);
            if(parts[0]=="Camera")ActionButton(panel,"Reset camera",282,y+1,136).Click+=(s,e)=>cameraReset.ForEach(a=>a());
            if(parts[0]=="Lighting and tone")ActionButton(panel,"Reset lighting",282,y+1,136).Click+=(s,e)=>lightReset.ForEach(a=>a());
            y+=43;
            if(parts[0]=="Time of day"){
                var presets=new[]{"Night","Dawn","Day","Dusk","Live"};
                for(int i=0;i<presets.Length;i++){
                    int preset=i;
                    var button=ActionButton(panel,presets[i],16+i*84,y,78);
                    button.BackColor=Color.FromArgb(42,59,90);
                    button.ForeColor=ice;
                    button.Click+=(s,e)=>{
                        cycle.Checked=false;
                        live.Checked=preset==4;
                        if(!live.Checked){
                            hour.Value=new[]{220,67,120,180}[preset];
                            // Reapply even when live time has moved away from the saved hour.
                            queue("hour",(hour.Value/10.0).ToString(CultureInfo.InvariantCulture));
                        }
                    };
                }
                y+=42;
            }

            foreach(string k in parts[1].Split(' ')){
                string key=k;
                var row=(Map)defaults[key];
                var current=(Map)(props.ContainsKey(key)?props[key]:row);
                string text=Convert.ToString(row["text"]).Split('·')[0].Trim();
                if(key=="rotation")text="Rotation";
                if(key=="tilt")text="Tilt";
                if(key=="magnification")text="Zoom";
                if(key=="events")text="Stars per 4 minutes";
                if(key=="sound")text="Action sounds";
                if(key=="glow")text="Bloom halo";
                if(key=="cycle")text="Day/night cycle";
                if(key=="skyLight")text="Sky and haze";
                if(key=="windows")text="Windows and tents";
                if(key=="lamps")text="Lamp brightness";
                if(key=="realTime")text="Sync with clock";
                if(key=="aurora")text="Northern lights";
                if(key=="autoOrbit")text="Slow sway";
                if(key=="softFocus")text="Soft focus";
                if(key=="snowCover")text="Snow on ground";
                if(key=="snow")text="Snowfall";
                if(key=="volume")text="Music volume";

                if((string)row["type"]=="checkbox"){
                    var box=new CheckBox{Name=key,Left=16,Top=y,Width=392,Height=32,Text=text,Checked=Convert.ToBoolean(current["value"])};
                    panel.Controls.Add(box);
                    if(key=="realTime")live=box;
                    if(key=="cycle")cycle=box;
                    box.CheckedChanged+=(s,e)=>{
                        if(box.Checked&&box==live)cycle.Checked=false;
                        if(box.Checked&&box==cycle)live.Checked=false;
                        queue(key,box.Checked?"true":"false");
                    };
                    y+=36;continue;
                }
                double step=Convert.ToDouble(row["step"]);
                int lo=(int)(Convert.ToDouble(row["min"])/step),hi=(int)(Convert.ToDouble(row["max"])/step);
                int initial=Math.Min(hi,Math.Max(lo,(int)Math.Round(Convert.ToDouble(current["value"])/step)));
                if(key=="campers"||key=="campDog"||key=="squirrels")y-=40;
                var label=Caption(panel,text,16,y,147,36);
                var value=Caption(panel,Display(key,initial*step),342,y,88,36);
                value.TextAlign=ContentAlignment.MiddleRight;
                var slider=new TrackBar{Name=key,AccessibleName=text,Left=160,Top=y+6,Width=180,Minimum=lo,Maximum=hi,Value=initial,TickStyle=TickStyle.None,AutoSize=false,Height=30,LargeChange=Math.Max(1,(hi-lo)/12),BackColor=ink};
                panel.Controls.Add(slider);
                if(key=="scene")selector=slider;
                if(key=="hour")hour=slider;
                if(parts[0]=="Life outdoors" && key!="snow")sceneRows[key]=new Control[]{slider,label,value};
                Label description=null;
                if(key=="quality"){
                    description=Caption(panel,descriptions[initial],16,y+36,414,30);
                    description.ForeColor=Color.FromArgb(172,195,220);
                    y+=30;
                }
                slider.ValueChanged+=(s,e)=>{
                    if(slider==hour){live.Checked=false;cycle.Checked=false;}
                    double v=Math.Round(slider.Value*step,4);
                    value.Text=Display(key,v);
                    if(description!=null)description.Text=descriptions[slider.Value];
                    queue(key,v.ToString(CultureInfo.InvariantCulture));
                };
                Action reset=()=>slider.Value=(int)Math.Round(Convert.ToDouble(row["value"])/step);
                if(parts[0]=="Camera")cameraReset.Add(reset);
                if(parts[0]=="Lighting and tone")lightReset.Add(reset);
                y+=40;
            }
        }
        var musicRows=basic.Controls.Cast<Control>().Where(c=>c.Top>sceneRows["snowCover"][1].Top+36).ToArray();
        bool compact=false;
        Action swap=()=>{
            if(compact!=(selector.Value==1)){
                compact=selector.Value==1;
                foreach(var c in musicRows)c.Top+=compact?-40:40;
            }
            foreach(var pair in sceneRows)foreach(var control in pair.Value)
                control.Visible=(pair.Key=="campers"||pair.Key=="campDog"||pair.Key=="squirrels")== (selector.Value==1);
        };
        selector.ValueChanged+=(s,e)=>swap();
        swap();
        return f;
    }
}
