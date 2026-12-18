// Commands are limited to messages from the bundled page.
(() => {
  const listeners = [];
  const send = data => window.__TAURI_INTERNALS__.invoke("pet", {data});
  window.petHost = {
    postMessage: send,
    addEventListener(_, handler) { listeners.push(handler); }
  };
  window.petReceive = data => {
    for (const handler of listeners) handler({data});
  };
  window.chrome.webview.addEventListener("message", event => {
    if (event.data?.action) window.petReceive(event.data);
  });
  document.addEventListener("contextmenu", event => event.preventDefault());
  addEventListener("wheel", e=>{if(e.ctrlKey)e.preventDefault()}, {passive:false});
  addEventListener("keydown", e=>{
    if(e.key==="F5" || e.key==="F12" || (e.ctrlKey && ["r","p","s","-","+","=","0"].includes(e.key.toLowerCase())))e.preventDefault();
  },true);
})();

// Sample only while crossing the transparent window. Copy a tiny patch to a
// separate readback canvas so the renderer itself stays GPU accelerated.
let transparent=false, point=null, pending=false;
const probe=document.createElement("canvas");
probe.width=probe.height=3;
const pixels=probe.getContext("2d",{willReadFrequently:true});
function hitTest(){
  pending=false;
  const canvas=document.querySelector("#pet");
  if(!canvas||!point)return;
  const {x,y}=point, box=canvas.getBoundingClientRect();
  let blank=false;
  if(x>=0&&y>=0&&x<innerWidth&&y<innerHeight&&!document.querySelector(".preview-settings")){
    blank=true;
    if(box.width&&box.height&&x>=box.left&&x<box.right&&y>=box.top&&y<box.bottom){
      pixels.clearRect(0,0,3,3);
      pixels.drawImage(canvas,(x-box.left)*canvas.width/box.width-1,(y-box.top)*canvas.height/box.height-1,3,3,0,0,3,3);
      blank=!pixels.getImageData(0,0,3,3).data.some((v,i)=>i%4===3&&v>10);
    }
  }
  if(blank!==transparent){
    transparent=blank;
    window.petHost.postMessage({action:"blank",blank});
  }
}
window.petHost.addEventListener("message",({data})=>{
  if(data.action!=="move" && data.action!=="probe")return;
  point=data;
  if(!transparent && (point.x<0||point.y<0||point.x>=innerWidth||point.y>=innerHeight))return;
  if(!pending){pending=true;requestAnimationFrame(hitTest)}
});

addEventListener("pointermove",e=>{if(!pending&&!transparent){point={x:e.clientX,y:e.clientY};pending=true;requestAnimationFrame(hitTest)}});
