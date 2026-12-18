using System;
using System.IO;
using System.Linq;
using System.Drawing;
using System.Windows.Forms;
using System.Threading.Tasks;
using System.Collections.Generic;

static partial class Winterlight {
    static void Capture(Form f,string name){
        using(Bitmap bitmap=new Bitmap(f.ClientSize.Width,f.ClientSize.Height)){
            using(var graphics=Graphics.FromImage(bitmap))graphics.Clear(f.BackColor);
            foreach(Control c in f.Controls){if(!c.Visible)continue;
                c.DrawToBitmap(bitmap,new Rectangle(c.Left,c.Top,c.Width,c.Height));
            }
            bitmap.Save("proofs/"+name+".png",System.Drawing.Imaging.ImageFormat.Png);
        }
    }
    [STAThread] public static int TestMain(){
        Application.EnableVisualStyles();
        lively=FindLively();Locate();
        var setup=Setup();
        setup.Opacity=0;setup.ShowInTaskbar=false;setup.Show();Capture(setup,"setup");setup.Close();
        var form=Settings();
        form.Opacity=0;form.ShowInTaskbar=false;
        int code=0;
        form.Shown+=async (sender,ev)=>{
            try{
                Capture(form,"settings-window");
                foreach(Control c in form.Controls)if(c is Button&&c.Text=="Advanced")((Button)c).PerformClick();
                Capture(form,"advanced-window");
                var defaults=Read(Path.Combine(wall,"LivelyProperties.json"));
                foreach(var key in defaults.Keys)if(form.Controls.Find(key,true).Length!=1)throw new Exception("Missing setting "+key);
                var panel=(Panel)form.Controls.Find("hour",true)[0].Parent;
                var buttons=panel.Controls.OfType<Button>().ToDictionary(b=>b.Text);
                var clock=(TrackBar)form.Controls.Find("hour",true)[0];
                var live=(CheckBox)form.Controls.Find("realTime",true)[0];
                var cycle=(CheckBox)form.Controls.Find("cycle",true)[0];
                int savedHour=clock.Value;
                bool wasLive=live.Checked,wasCycle=cycle.Checked;
                var lights=new[]{"exposure","contrast","keyLight","ambLight","shadows","windows","lamps","poolLight","glow","skyLight"}
                    .ToDictionary(k=>k,k=>(TrackBar)form.Controls.Find(k,true)[0]);
                var initial=lights.ToDictionary(k=>k.Key,k=>k.Value.Value);
                try{
                    buttons["Dawn"].PerformClick();
                    if(clock.Value!=67||live.Checked||cycle.Checked)code=1;
                    buttons["Live"].PerformClick();
                    if(!live.Checked||cycle.Checked)code=1;
                    foreach(var bar in lights.Values)bar.Value=bar.Minimum;
                    buttons["Reset lighting"].PerformClick();
                    foreach(var kv in lights){
                        var row=(Dictionary<string,object>)defaults[kv.Key];
                        if(kv.Value.Value*Convert.ToDouble(row["step"])!=Convert.ToDouble(row["value"]))code=1;
                    }
                    panel.AutoScrollPosition=new Point(0,600);
                    Capture(form,"lighting-window");
                }finally{
                    foreach(var kv in lights)kv.Value.Value=initial[kv.Key];
                    clock.Value=savedHour;
                    live.Checked=wasLive;cycle.Checked=wasCycle;
                }
                await Task.Delay(3500);
                foreach(Control c in form.Controls)if(c is Button&&c.Text=="Basic")((Button)c).PerformClick();
                var config=Path.Combine(save,Monitor().ToString(),"LivelyProperties.json");
                foreach(var key in new[]{"scene","exposure","keyLight"}){
                    var bar=(TrackBar)form.Controls.Find(key,true)[0];
                    int original=bar.Value;
                    int step=Convert.ToInt32(((Dictionary<string,object>)Read(config)[key])["step"]);
                    try{
                        int target=key=="scene"?1-original:original==bar.Minimum?original+1:original-1;
                        bar.Value=target;
                        await Task.Delay(1700);
                        int current=Convert.ToInt32(((Dictionary<string,object>)Read(config)[key])["value"]);
                        Console.WriteLine(key+" target "+target+" actual "+current);
                        if(target*step!=current)code=1;
                        if(key=="scene"){
                            Capture(form,"camp-settings");
                            if(!form.Controls.Find(target==1?"campers":"people",true)[0].Visible)code=1;
                        }
                    }finally{bar.Value=original;}await Task.Delay(1700);
                    if(Convert.ToInt32(((Dictionary<string,object>)Read(config)[key])["value"])!=original*step)code=1;
                }
            }catch(Exception e){Console.WriteLine(e);code=1;}
            form.Close();
        };
        Application.Run(form);
        return code;
    }
}
static class TestEntry {
    [STAThread] public static int Main(){return Winterlight.TestMain();}
}
