import { chromium } from '@playwright/test';
import { stat } from 'node:fs/promises';
const browser = await chromium.launch({args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try {
 const page=await browser.newPage({viewport:{width:1600,height:900},deviceScaleFactor:1});
 page.setDefaultTimeout(65000);
 await page.addInitScript(()=>{localStorage.setItem('atlas-language','pt');localStorage.setItem('atlas-protected','true');localStorage.setItem('atlas-progress','6');localStorage.setItem('atlas-motion','true');});
 await page.goto('https://acotar-atlas.vercel.app/#experience:starfall',{waitUntil:'domcontentloaded'});
 await page.locator('#world[data-night-experience="starfall"] canvas').waitFor({state:'visible'});
 await page.waitForTimeout(5500);
 const canvas=page.locator('#world canvas').first();
 const size=await canvas.boundingBox();
 if(!size||size.width<1200)throw new Error('Scene is not high resolution');
 await canvas.screenshot({path:'public/images/acotar-starfall-hd.png',timeout:65000});
 const file=await stat('public/images/acotar-starfall-hd.png');
 if(file.size<35000)throw new Error('Capture too small to verify quality');
 console.log('STARFALL_HD_CAPTURE_OK',size.width,size.height,file.size);
} finally {await browser.close();}
