using System;
using System.Drawing;
using System.Runtime.InteropServices;
using System.Text.Json;
using System.Windows.Interop;
using Forms=System.Windows.Forms;

partial class Pet {
    bool restart, pass, paused, privacy, labels;
    Forms.ToolStripMenuItem modeItem,soloItem,duoItem,keyCats,mouseCats,swapItem;
    readonly System.Collections.Generic.Dictionary<string,Forms.ToolStripMenuItem> mouseChoices=new();
    readonly System.Collections.Generic.Dictionary<string,(Forms.ToolStripItem item,string name)> choices=new();

    [DllImport("user32.dll",EntryPoint="GetWindowLongPtrW")]
    static extern IntPtr WindowStyleOf(IntPtr window,int index);
    [DllImport("user32.dll",EntryPoint="SetWindowLongPtrW")]
    static extern IntPtr SetWindowStyle(IntPtr window,int index,IntPtr style);
    void ApplyPass(){
        var hwnd=new WindowInteropHelper(this).Handle;
        long style=WindowStyleOf(hwnd,-20).ToInt64();
        long next=pass && !panel ? style|0x20 : style&~0x20L;
        if(next!=style)SetWindowStyle(hwnd,-20,new IntPtr(next));
    }
    void ReceiveState(JsonElement state){
        privacy=state.GetProperty("privacy").GetBoolean();
        paused=state.GetProperty("paused").GetBoolean();
        labels=state.GetProperty("labels").GetBoolean();
        pass=state.GetProperty("pass").GetBoolean();
        Topmost=!test && state.GetProperty("top").GetBoolean();
        modeItem.Text=state.GetProperty("mode").GetString()=="dj"?"牛马模式":"Party Time";
        if(state.TryGetProperty("names",out var names))
            foreach(var pair in choices)
                pair.Value.item.Text=(names.TryGetProperty(pair.Key,out var name)?name.GetString():pair.Value.name).Replace("&","&&");
        bool duo=state.GetProperty("duo").GetBoolean();
        soloItem.Checked=!duo;duoItem.Checked=duo;
        keyCats.Text=duo?"键盘猫":"换班";
        mouseCats.Available=swapItem.Available=duo;
        foreach(var (id,choice) in choices){
            ((Forms.ToolStripMenuItem)choice.item).Checked=id==state.GetProperty("breed").GetString();
            mouseChoices[id].Text=choice.item.Text;
            mouseChoices[id].Checked=id==state.GetProperty("mouseBreed").GetString();
        }
        ConfigureFullscreen(state);
        UpdateActivity();
        ApplyPass();
        tray.Text=Title+(privacy?" · 隐私模式":paused?" · 已暂停":labels?" · 键位飘字开启":"");
    }
    Forms.ToolStripMenuItem MakeMenu(JsonElement breeds){

        Forms.ToolStripMenuItem Add(string label,Action action){
            var item=new Forms.ToolStripMenuItem(label);
            if(action!=null)item.Click+=(_,_)=>action();
            menu.Items.Add(item);
            return item;
        }
        Add("显示 / 隐藏桌宠",()=>{
            if(IsVisible){Send("resetInput");Hide();}
            else ShowPet();
        });
        var cats=keyCats=Add("换班",null);
        var modes=Add("桌宠模式",null);
        soloItem=new Forms.ToolStripMenuItem("单猫模式",null,(_,_)=>{ShowPet();Send("pairMode","solo");});
        duoItem=new Forms.ToolStripMenuItem("双猫模式",null,(_,_)=>{ShowPet();Send("pairMode","duo");});
        modes.DropDownItems.AddRange(new Forms.ToolStripItem[]{soloItem,duoItem});
        mouseCats=Add("鼠标猫",null);
        swapItem=Add("交换分工",()=>Send("swapRoles"));
        foreach(var item in breeds.EnumerateArray()){
            string id=item[0].GetString(),name=item[1].GetString();
            var choice=cats.DropDownItems.Add(name.Replace("&","&&"),null,(_,_)=>{ShowPet();Send("breed",id);});
            choices.Add(id,(choice,name));
            var mouseChoice=new Forms.ToolStripMenuItem(choice.Text,null,(_,_)=>{ShowPet();Send("mouseBreed",id);});
            mouseChoices.Add(id,mouseChoice);
            mouseCats.DropDownItems.Add(mouseChoice);
        }
        modeItem=Add("Party Time",()=>Send("dj"));
        Add("设置...",()=>{ShowPet();Send("settings");});
        Add("切换暂停 / 恢复",()=>Send("toggle","paused"));
        Add("切换隐私模式",()=>Send("toggle","privacyMode"));
        Add("切换完全穿透",()=>Send("toggle","clickThrough"));
        Add("重置桌宠位置",()=>{ShowPet();ResetPosition();SavePosition();});
        menu.Items.Add(new Forms.ToolStripSeparator());
        Add("重启 Clack Clack",()=>{restart=true;Close();});
        Add("退出 Clack Clack",Close);
        var renderer=new DarkMenu();
        foreach(var list in new Forms.ToolStripDropDown[]{menu,cats.DropDown,modes.DropDown,mouseCats.DropDown}){
            list.MinimumSize=new Size(192,0);

            list.Renderer=renderer;
            list.BackColor=DarkMenu.Background;
            list.ForeColor=Color.White;
            list.Font=new Font("Microsoft YaHei UI",9);
            list.Padding=new Forms.Padding(2,4,2,4);
            if(list is Forms.ToolStripDropDownMenu drop){
                drop.ShowImageMargin=false;
                drop.ShowCheckMargin=true;
            }
            foreach(Forms.ToolStripItem item in list.Items) {
                item.AutoSize=false;
                item.Size=new Size(188,item is Forms.ToolStripSeparator?9:22);
            }
        }
        menu.Closed+=(_,_)=>{if(ready && IsLoaded)Send("resetInput");};
        return cats;
    }
}

sealed class DarkMenu : Forms.ToolStripProfessionalRenderer {
    public static readonly Color Background=Color.FromArgb(43,43,43);
    protected override void OnRenderToolStripBackground(Forms.ToolStripRenderEventArgs e)=>e.Graphics.Clear(Background);
    protected override void OnRenderImageMargin(Forms.ToolStripRenderEventArgs e){}
    protected override void OnRenderMenuItemBackground(Forms.ToolStripItemRenderEventArgs e){
        if(e.Item.Selected) {
            using var brush=new SolidBrush(Color.FromArgb(68,68,68));
            e.Graphics.FillRectangle(brush,1,0,e.Item.Width-2,e.Item.Height);
        }
    }
    protected override void OnRenderItemText(Forms.ToolStripItemTextRenderEventArgs e){
        e.TextColor=Color.White;
        base.OnRenderItemText(e);
    }
    protected override void OnRenderArrow(Forms.ToolStripArrowRenderEventArgs e){
        var x=e.Item.Owner.ClientSize.Width-20;
        var y=e.ArrowRectangle.Top+e.ArrowRectangle.Height/2;
        e.Graphics.DrawLines(Pens.White,new[]{new Point(x-2,y-4),new Point(x+2,y),new Point(x-2,y+4)});
    }
    protected override void OnRenderSeparator(Forms.ToolStripSeparatorRenderEventArgs e){
        using var pen=new Pen(Color.FromArgb(62,62,62));
        e.Graphics.DrawLine(pen,6,e.Item.Height/2,e.Item.Width-6,e.Item.Height/2);
    }
    protected override void OnRenderToolStripBorder(Forms.ToolStripRenderEventArgs e){
        using var pen=new Pen(Color.FromArgb(69,69,69));
        e.Graphics.DrawRectangle(pen,0,0,e.ToolStrip.Width-1,e.ToolStrip.Height-1);
    }
}
