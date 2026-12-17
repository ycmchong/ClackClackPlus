using System;
static class MusicTest {
    public static bool Check(){
        var analyzer=new Music.Analyzer();
        var samples=new float[4800];
        if(analyzer.Read(0,false).playing)return false;
        bool beat=false;
        for(int step=0;step<14;step++){
            for(int i=0;i<samples.Length;i++)
                samples[i]=(float)(Math.Sin(i*2*Math.PI*100/48000)*(step%5==0?.23:.04));
            analyzer.Push(samples,1,48000,step*100);
            var state=analyzer.Read(step*100,false);
            if(step<2 && state.playing)return false;
            if(step>=3 && !state.playing)return false;
            if(step>=5 && state.beat)beat=true;
        }
        return beat && !analyzer.Read(1750,false).playing && !analyzer.Read(1800,true).playing;
    }
}
