using System.IO;
using System.Threading.Tasks;
using Microsoft.Web.WebView2.Core;

partial class Pet {
    async Task<int> CheckPair(){
        var core=view.CoreWebView2;
        async Task<bool> Check(string expression){
            await Task.Delay(260);
            return await core.ExecuteScriptAsync("(()=>{const s=window.__mosslingDebug.snapshot();return "+expression+"})()")=="true";
        }
        duoItem.PerformClick();
        if(!await Check("s.settings.duo && s.settings.breed==='devon' && s.settings.mouseBreed==='american' && !!s.partner") || !duoItem.Checked)return 41;
        if(!tray.Visible || tray.Icon==null || Icon==null)return 48;
        using(var bitmap=tray.Icon.ToBitmap())bitmap.Save("test-tray.png",System.Drawing.Imaging.ImageFormat.Png);
        await core.ExecuteScriptAsync("window.__mosslingDebug.setSettings({handoverAnimation:true,reducedMotion:false})");
        mouseChoices["black"].PerformClick();
        if(!await Check("s.settings.mouseBreed==='black'"))return 42;
        await core.ExecuteScriptAsync("window.__mosslingDebug.desktopInput({action:'move',x:422,y:255})");
        if(!await Check("s.actions[1]==='handover' && s.actions[0]!=='handover'"))return 49;
        await core.ExecuteScriptAsync("window.__mosslingDebug.setSettings({handoverAnimation:false})");
        mouseChoices["american"].PerformClick();
        await Task.Delay(200);
        await core.ExecuteScriptAsync("window.__mosslingDebug.desktopInput({action:'keycaps',held:['KeyJ']})");
        input.Mouse(1,0);
        if(!await Check("s.pose.bubbles.some(k=>k.code==='KeyJ') && s.partner.bubbles.some(k=>k.code==='MouseLeft') && !s.pose.buttons.length && s.partner.buttons.has('MouseLeft')"))return 43;
        using(var file=File.Create("test-duo.png"))await core.CapturePreviewAsync(CoreWebView2CapturePreviewImageFormat.Png,file);
        Send("resetInput");
        swapItem.PerformClick();
        if(!await Check("s.settings.breed==='american' && s.settings.mouseBreed==='devon'"))return 44;
        modeItem.PerformClick();
        if(!await Check("s.headphones && s.settings.workMode===\u0027dj\u0027"))return 46;
        using(var file=File.Create("test-headphones.png"))await core.CapturePreviewAsync(CoreWebView2CapturePreviewImageFormat.Png,file);
        modeItem.PerformClick();
        if(!await Check("!s.headphones"))return 47;
        soloItem.PerformClick();
        if(!await Check("!s.settings.duo && s.settings.breed==='devon' && !s.partner") || !soloItem.Checked)return 45;
        return 0;
    }
}
