import {chromium} from 'playwright';
import sharp from 'sharp';
const browser=await chromium.launch();
try{
 const page=await browser.newPage();page.setDefaultTimeout(60000);await page.goto(process.env.SHIPSITE_URL,{waitUntil:'networkidle'});
 for(const factor of [.55,1.6]){
 const buffer=await sharp('public/sample.jpg').linear(factor).png().toBuffer();
 const pixels=await sharp(buffer).removeAlpha().raw().toBuffer();let total=0,hi=0,lo=0;
 for(let i=0;i<pixels.length;i+=3){const y=Math.round((299*pixels[i]+587*pixels[i+1]+114*pixels[i+2])/1000);total+=y;hi+=Number(y>=250);lo+=Number(y<=5)}
 const expected=[total,hi*100,lo*100].map(v=>v*3/pixels.length);
 await page.setInputFiles('#baseline',{name:'photo.png',mimeType:'image/png',buffer});await page.click('[data-tool-run][aria-disabled=false]');await page.waitForSelector('.reading');
 const vals=await page.locator('.reading td').allTextContents();
 expected.forEach((x,i)=>{const value=parseFloat(vals[i]),ok=Math.abs(value-x)<.07;console.log('MEASURE '+JSON.stringify({name:['brightness','highlights','shadows'][i]+' x'+factor,ok,value,unit:i?'%':'gray',detail:`expected ${x.toFixed(3)} ±0.07`}));if(!ok)process.exitCode=1});await page.click('#photo-frame .quiet');
 }
}finally{await browser.close()}
