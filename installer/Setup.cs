using System;
using System.IO;
using System.IO.Compression;
using System.Collections.Generic;
using System.Diagnostics;
using System.Reflection;
using System.Drawing;
using System.Threading;
using System.Windows.Forms;
using System.Web.Script.Serialization;
using Microsoft.Win32;
using Map = System.Collections.Generic.Dictionary<string,object>;

static partial class Winterlight {
    static readonly string local=Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
    static readonly string home=Path.Combine(local,"Lively Wallpaper");
    static readonly string tools=Path.Combine(local,"Programs","Winterlight");
    static readonly string app=Path.Combine(tools,"Winterlight Settings.exe");
    static readonly JavaScriptSerializer json=new JavaScriptSerializer();
    static string lively,wall,save;
    static Map Read(string file){return json.Deserialize<Map>(File.ReadAllText(file));}
    static string Quote(string s){return "\""+s+"\"";}
    static string FindLively(){
        foreach(var p in Process.GetProcessesByName("Lively")){
            try {return p.MainModule.FileName;} catch (Exception) {}
        }
        foreach(var root in new[]{Path.Combine(local,"Programs"),Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles),Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86)}){
            var file=Path.Combine(root,"Lively Wallpaper","Lively.exe");
            if(File.Exists(file))return file;
        }
        foreach(var hive in new[]{Registry.CurrentUser,Registry.LocalMachine}){
            using(var keys=hive.OpenSubKey(@"Software\Microsoft\Windows\CurrentVersion\Uninstall")){
                if(keys==null) continue;
                foreach(var name in keys.GetSubKeyNames())using(var sub=keys.OpenSubKey(name)){
                    if(sub==null || !Convert.ToString(sub.GetValue("DisplayName")).StartsWith("Lively Wallpaper"))continue;
                    var path=Path.Combine(Convert.ToString(sub.GetValue("InstallLocation")),"Lively.exe");
                    if(File.Exists(path))return path;
                }
            }
        }
        return null;
    }
    static void Locate(){
        var config=Path.Combine(home,"Settings.json");
        var library=File.Exists(config)?Convert.ToString(Read(config)["WallpaperDir"]):null;
        if(String.IsNullOrEmpty(library))library=Path.Combine(home,"Library");
        wall=Path.Combine(library,"wallpapers","winterlight");
        save=Path.Combine(library,"SaveData","wpdata","winterlight");
    }
    static bool Running(){return Process.GetProcessesByName("Lively").Length>0;}
    static Process Run(string file,string args){
        return Process.Start(new ProcessStartInfo(file,args){WorkingDirectory=Path.GetDirectoryName(file),UseShellExecute=false,CreateNoWindow=true,WindowStyle=ProcessWindowStyle.Hidden});
    }
    static void Send(string args){
        using(var p=Run(lively,args)){
            if(!p.WaitForExit(20000)||p.ExitCode!=0)throw new Exception("Lively could not process the request. Open Lively and try again.");
        }
    }
    static bool WebView(){
        foreach(var path in new[]{@"HKEY_LOCAL_MACHINE\SOFTWARE\WOW6432Node\Microsoft\EdgeUpdate\Clients",@"HKEY_CURRENT_USER\Software\Microsoft\EdgeUpdate\Clients"}){
            var hive=path.StartsWith("HKEY_LOCAL_MACHINE")?Registry.LocalMachine:Registry.CurrentUser;
            using(var key=hive.OpenSubKey(path.Substring(path.IndexOf('\\')+1))){
                if(key!=null)foreach(var id in key.GetSubKeyNames()){
                    if(Convert.ToString(Registry.GetValue(path+"\\"+id,"name","")).Contains("WebView2")&&Convert.ToString(Registry.GetValue(path+"\\"+id,"pv","")).Length>3)return true;
                }
            }
        }
        return false;
    }
    static void Package(string id){
        var winget=Path.Combine(local,@"Microsoft\WindowsApps\winget.exe");
        if(!File.Exists(winget))throw new Exception("Install Microsoft App Installer from the Microsoft Store, then run setup again. It supplies WinGet to install "+id+".");
        using(var p=Run(winget,"install -e --id "+id+" --source winget --silent --accept-source-agreements --accept-package-agreements --disable-interactivity")){
            p.WaitForExit();
            if(p.ExitCode!=0&&p.ExitCode!=3010)throw new Exception("WinGet could not install "+id+" (0x"+p.ExitCode.ToString("X")+"). Check your connection and any Windows prompts, then retry.");
        }
    }
    static void Dependencies(Action<string> status){
        if(!Environment.Is64BitOperatingSystem)throw new Exception("This installer requires x64 Windows.");
        if(!WebView()){status("Installing Microsoft Edge WebView2…");Package("Microsoft.EdgeWebView2Runtime");}
        if(Convert.ToInt32(Registry.GetValue(@"HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\VisualStudio\14.0\VC\Runtimes\x64","Installed",0))!=1){
            status("Installing Microsoft Visual C++…");Package("Microsoft.VCRedist.2015+.x64");
        }
        var runtime=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles),@"dotnet\shared\Microsoft.WindowsDesktop.App");
        if(!Directory.Exists(runtime)||Directory.GetDirectories(runtime,"9.*").Length==0){
            status("Installing Microsoft .NET Desktop Runtime 9…");Package("Microsoft.DotNet.DesktopRuntime.9");
        }
        lively=FindLively();
        if(lively==null){
            status("Installing Lively Wallpaper…");
            Package("rocksdanister.LivelyWallpaper");
            lively=FindLively();
            if(lively==null)throw new Exception("Open the desktop version of Lively Wallpaper once and retry setup.");
        }
    }
    static void Extract(string target){
        using(var stream=Assembly.GetExecutingAssembly().GetManifestResourceStream("Winterlight.zip"))
        using(var archive=new ZipArchive(stream,ZipArchiveMode.Read)){
            foreach(var entry in archive.Entries){
                string file=Path.GetFullPath(Path.Combine(target,entry.FullName));
                if(!file.StartsWith(Path.GetFullPath(target)+"\\",StringComparison.OrdinalIgnoreCase))throw new InvalidDataException();
                Directory.CreateDirectory(Path.GetDirectoryName(file));
                entry.ExtractToFile(file,true);
            }
        }
    }
    static void Migrate(string path){
        if(!File.Exists(path))return;
        var source=Read(path);
        var merged=Read(Path.Combine(wall,"LivelyProperties.json"));
        foreach(var pair in merged){
            var row=(Map)pair.Value;
            if(source.ContainsKey(pair.Key)&&(string)row["type"]!="button")
                row["value"]=((Map)source[pair.Key])["value"];
        }
        File.WriteAllText(path,json.Serialize(merged));
    }
    static int Monitor(){
        var path=Path.Combine(home,"WallpaperLayout.json");
        if(!File.Exists(path))return 0;
        try{
            foreach(var item in json.Deserialize<Map[]>(File.ReadAllText(path))){
                var screen=(Map)item["LivelyScreen"];
                if(String.Equals(Convert.ToString(item["LivelyInfoPath"]),wall,StringComparison.OrdinalIgnoreCase)&&Convert.ToBoolean(screen["IsPrimary"]))return Convert.ToInt32(screen["Index"]);
            }
        }catch(IOException){}catch(ArgumentException){}
        return 0;
    }
    static bool PlayerRunning(){
        return Process.GetProcessesByName("Lively.Player.WebView2").Length+Process.GetProcessesByName("Lively.Player.CefSharp").Length>0;
    }
    static void Install(Action<string> status){
        status("Checking Windows components…");
        Dependencies(status);
        Locate();
        var info=Path.Combine(wall,"LivelyInfo.json");
        if(Directory.Exists(wall)&&(!File.Exists(info)||Convert.ToString(Read(info)["Title"])!="Winterlight"))
            throw new Exception("Another project already uses "+wall+". Rename it before installing.");
        status("Updating the Winterlight library…");
        if(File.Exists(app)&&Process.GetProcessesByName("Winterlight Settings").Length>0)throw new Exception("Close Winterlight Settings before updating.");
        if(Running()){
            Send("--shutdown true");
            for(int i=0;i<80&&Running();i++)Thread.Sleep(250);
            if(Running())throw new Exception("Quit Lively, then retry setup.");
        }
        try{
            Extract(wall);
            if(Directory.Exists(save))foreach(var dir in Directory.GetDirectories(save))Migrate(Path.Combine(dir,"LivelyProperties.json"));
            Directory.CreateDirectory(tools);
            if(!Application.ExecutablePath.Equals(app,StringComparison.OrdinalIgnoreCase))File.Copy(Application.ExecutablePath,app,true);
            dynamic shell=Activator.CreateInstance(Type.GetTypeFromProgID("WScript.Shell"));
            dynamic shortcut=shell.CreateShortcut(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Programs),"Winterlight Settings.lnk"));
            shortcut.TargetPath=app;shortcut.IconLocation=app+",0";shortcut.Arguments="--settings";shortcut.WorkingDirectory=tools;shortcut.Save();
        }finally{
            if(!Running())Run(lively,"--showApp false");
        }
        status("Applying the wallpaper on the primary display…");
        Thread.Sleep(4500);
        for(int i=0;i<4;i++){
            if(!Running())break;
            if(Monitor()==0||!PlayerRunning())Send("setwp --file "+Quote(wall));
            for(int j=0;j<20;j++){
                if(Monitor()!=0&&PlayerRunning())return;
                Thread.Sleep(350);
            }
        }
        throw new Exception("Files installed. Open Lively, finish any first-run prompts and select Winterlight.");
    }
    [STAThread] static int Main(string[] args){
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        try{
            if((args.Length>0 && args[0]=="--settings")||Application.ExecutablePath.Equals(app,StringComparison.OrdinalIgnoreCase)){
                lively=FindLively();Locate();
                if(lively==null||Monitor()==0||!Running())throw new Exception("Select Winterlight on your primary display in Lively before opening settings.");
                Application.Run(Settings());
            }else if(args.Length>0&&args[0]=="--update"){
                // Only update an existing, active installation with no dependency changes.
                lively=FindLively();Locate();
                if(lively==null||Monitor()==0||!Running())return 2;
                Install(Console.WriteLine);
            }else Application.Run(Setup());
            return 0;
        }catch(Exception e){
            if(args.Length>0&&args[0]=="--update"){File.WriteAllText(Path.Combine(Path.GetTempPath(),"Winterlight-update.log"),e.ToString());return 1;}
            MessageBox.Show(e.Message,"Winterlight",MessageBoxButtons.OK,MessageBoxIcon.Warning);
            return 1;
        }
    }
}
