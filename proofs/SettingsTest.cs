using System;
using System.IO;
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
                foreach(Control c in form.Controls)if(c is Button&&c.Text=="Basic")((Button)c).PerformClick();
                var config=Path.Combine(save,Monitor().ToString(),"LivelyProperties.json");
                foreach(var key in new[]{"quality","scene","softFocus","snowCover"}){
                    var bar=(TrackBar)form.Controls.Find(key,true)[0];
                    int original=bar.Value;
                    int step=Convert.ToInt32(((Dictionary<string,object>)Read(config)[key])["step"]);
                    try{
                        int target=key=="scene"?1-original:original==1?2:1;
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
