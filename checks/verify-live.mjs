import {chromium,webkit} from 'playwright';
import sharp from 'sharp';
const base=new URL(process.env.SHIPSITE_URL).origin;
const engine=process.env.SHIPSITE_BROWSER==='webkit'?webkit:chromium;
const browser=await engine.launch();
const controls=[],overflow=[],consoleErrors=[],failedRequests=[];
const check=(name,ok,detail)=>controls.push({name,ok,detail});
try{for(const mobile of engine===chromium?[false,true]:[false]){
 const page=await browser.newPage({isMobile:mobile,hasTouch:mobile,viewport:mobile?{width:390,height:844}:{width:1440,height:900}});
 if(mobile)await page.addInitScript(()=>{delete Navigator.prototype.gpu});
 page.on('console',m=>{if(m.type()==='error'&&!/\[Report Only\]|delivered in report-only mode/i.test(m.text()))consoleErrors.push(m.text())});
 page.on('pageerror',e=>consoleErrors.push(e.message));
 page.on('requestfailed',r=>{if(r.url().startsWith(base+'/'))failedRequests.push([r.url(),r.failure()])});
 page.on('response',r=>{if(r.url().startsWith(base+'/')&&r.status()>=400)failedRequests.push([r.url(),r.status()])});
 const width=async()=>{if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth))overflow.push(page.url())};
 await page.goto(base,{waitUntil:'networkidle',timeout:90000});await width();
 await page.click('.example button');await page.waitForSelector('.reading');
 const text=()=>page.innerText('.reading');
 check('sample',/167\.\d/.test(await text())&&await page.isVisible('#tool[data-shipsite-sample]'),await text());
 await page.click('#photo-frame .quiet');check('undo',!await page.isVisible('.reading'),'example removed');
 await page.setInputFiles('#baseline',{name:'bad.txt',mimeType:'text/plain',buffer:Buffer.from('invalid')});await page.waitForSelector('#tool [role=alert]');check('invalid',/JPG/.test(await page.innerText('#tool [role=alert]')),'format advice');
 await page.setInputFiles('#baseline','public/sample.jpg');await page.click('[data-tool-run]');await page.waitForSelector('.reading');
 check('baseline',/167\.\d/.test(await text())&&/0\.\d°/.test(await text())&&!await page.isVisible('#tool[data-shipsite-sample]'),await text());
 await page.setInputFiles('#retake',{name:'dim.png',mimeType:'image/png',buffer:await sharp('public/sample.jpg').linear(.65).png().toBuffer()});await page.press('[data-tool-run]','Enter');await page.waitForSelector('.reading td:nth-child(4)');
 const diff=parseFloat(await page.innerText('.reading tbody tr:first-child td:last-child'));
 check('compare',diff< -57&&diff> -61&&/°/.test(await text()),await text());await width();
 await page.waitForTimeout(400);
 const boxes=await page.locator('.pick,[data-tool-run],.reading,#photo-frame .quiet').evaluateAll(els=>els.map(e=>Math.round(e.getBoundingClientRect().bottom+scrollY)));
 check('first screen',boxes.length===5&&boxes.every(v=>v<=(mobile?844:900)),boxes.join(','));
 await page.click('#photo-frame .quiet');check('reset',await page.isVisible('.example')&&!await page.isVisible('.reading'),'picker restored');
 await page.waitForTimeout(1200);for(const route of ['pricing','privacy','terms','cookies','refund','contact']){await page.goto(`${base}/${route}/`,{waitUntil:'networkidle',timeout:90000});await width();await page.waitForTimeout(1200)}
 await page.fill('input[name=email]','qa@example.com');await page.fill('textarea[name=message]','QA 自动检查：验证自拍对照留言表单，无需回复。');await page.click('form[data-shipsite-contact] button');await page.getByText('留言已保存。',{exact:true}).waitFor();check('contact',await page.inputValue('textarea[name=message]')==='','saved and reset');await page.waitForTimeout(1200);await page.close();
}}catch(e){check('flow',false,e.message)}finally{await browser.close()}
console.log('VERIFY_LIVE '+JSON.stringify({controls,overflow,consoleErrors,failedRequests}));if(controls.some(x=>!x.ok)||overflow.length||consoleErrors.length||failedRequests.length)process.exitCode=1;
