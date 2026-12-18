// Regenerate the checked-in multi-resolution Windows icon with Node + Playwright.
const {chromium}=require('playwright'), fs=require('node:fs');
process.chdir(__dirname);
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try {
    const page=await browser.newPage();
    const svg=fs.readFileSync('native/icons/icon.svg','utf8');
    const sizes=[16,20,24,32,40,48,64,96,128,256];
    const header=Buffer.alloc(6+16*sizes.length), images=[];
    header.writeUInt16LE(1,2);
    header.writeUInt16LE(sizes.length,4);
    let offset=header.length;
    for(const [i,size] of sizes.entries()){
      const data=await page.evaluate(async ({svg,size})=>{
        const image=new Image();
        if(size<=24)svg=svg.replaceAll('class="detail"','display="none"').replace('stroke-width="10"','stroke-width="13"').replace('r="8"','r="10"');
        image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
        await image.decode();
        const c=document.createElement('canvas');
        c.width=c.height=size;
        c.getContext('2d').drawImage(image,0,0,size,size);
        return c.toDataURL().split(',')[1];
      },{svg,size});
      const png=Buffer.from(data,'base64'), pos=6+i*16;
      header[pos]=header[pos+1]=size%256;
      header.writeUInt16LE(1,pos+4);
      header.writeUInt16LE(32,pos+6);
      header.writeUInt32LE(png.length,pos+8);
      header.writeUInt32LE(offset,pos+12);
      images.push(png);
      offset+=png.length;
    }
    fs.writeFileSync('native/icons/Pet.ico',Buffer.concat([header,...images]));
    const icons=images.slice(0,7).reverse().map(p=>'<img src="data:image/png;base64,'+p.toString('base64')+'">').join('');
    await page.setContent('<!doctype html><style>body{margin:0;width:max-content}div{display:flex;align-items:center;padding:12px;gap:14px}</style><div style="background:#202027">'+icons+'</div><div style="background:#f5f6fa">'+icons+'</div>');
    fs.mkdirSync('artifacts',{recursive:true});
    await page.locator('body').screenshot({path:'artifacts/icon-preview.png'});
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
