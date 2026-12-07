import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {translations, type Locale} from '../src/locales';
const base=process.env.VITE_BASE_PATH || '/';
const route=(path:string)=>base+path.replace(/^\/+/, '');
for(const locale of ['pt-br','en','es'])for(const width of [320,375,768,1024,1280,1339,1440,1920]){
 test(`${locale} at ${width}px`,async({page})=>{
  await page.setViewportSize({width,height:900});
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(route(`${locale}/`));
  await expect(page.locator('h1')).toBeVisible();
  await page.locator('.hero').evaluate(el=>Promise.all(el.getAnimations({subtree:true}).map(a=>a.finished.catch(()=>{}))));
  await expect(page.locator('html')).toHaveAttribute('lang',locale==='pt-br'?'pt-BR':locale);
  for(const image of await page.locator('.brand img, .portrait img').all()){
   await expect.poll(()=>image.evaluate(img=>(img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
  const copy=translations[locale as Locale];
  await expect(page.locator('.welcome')).toHaveText(copy.welcome);
  await expect(page.locator('.intro')).toHaveText(copy.intro);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveText(`${copy.intro} Trícia Linewberg.`);
  await expect(page.locator('h1 .welcome')).toHaveCount(0);
  await expect(page.locator('.designer-name')).toHaveText('Trícia Linewberg.');
  await expect(page.locator('.hero-subtitle')).toHaveText(copy.subtitle);
  await expect(page.locator('.hero')).not.toContainText('THE LEGEND');
  await expect(page.locator('.ticket')).toHaveAccessibleName(/ADMIT ONE/);
  await expect(page.locator('.hero')).toHaveCSS('background-color','rgb(248, 243, 234)');
  await expect(page.locator('.hero')).toHaveCSS('background-image',/radial-gradient/);
  await expect(page.locator('#projects')).toHaveCSS('border-top-width','0px');
  if(width>=850){
   const container=(await page.locator('.hero-inner').boundingBox())!;
   const clientWidth=await page.evaluate(()=>document.documentElement.clientWidth);
   expect(container.width).toBeCloseTo(Math.min(1680,clientWidth-64),0);
   await expect(page.locator('.welcome')).toHaveCSS('font-size','28px');
   expect((await page.locator('.ticket').boundingBox())!.height).toBeGreaterThanOrEqual(60);
  }
  await expect(page.locator('.designer-name')).toHaveCSS('font-weight','800');
  await expect(page.locator('.hero')).toHaveCSS('font-family',/^system-ui, -apple-system/);
  const portrait=(await page.locator('.portrait').boundingBox())!;
  const headline=(await page.locator('.hero-copy').boundingBox())!;
  if(width>=850)expect(portrait.x).toBeGreaterThan(headline.x+headline.width);
  else expect(portrait.y).toBeGreaterThan(headline.y+headline.height);
  expect(Math.abs(portrait.width/portrait.height-3375/4219)).toBeLessThan(.01);
  await page.evaluate(()=>document.fonts.ready);
  const heroBottom=await page.locator('.hero').evaluate(el=>el.getBoundingClientRect().bottom);
  await page.screenshot({path:`work/test-results/hero-${locale}-${width}.png`,fullPage:true,clip:{x:0,y:0,width,height:Math.ceil(heroBottom)}});
  await expect(page.locator('.project-link')).toHaveCount(8);
  await expect(page.locator('.project h3')).toHaveText(['SATRA Wallet','AgroField','AquaWatch','iFood Drone','Once Upon a Bitcoin','Avec — Redesign','Bitcoin Beauty School','Sena Pinheiro']);
  await expect(page.locator('#projects')).not.toContainText('Lumier');
  await expect(page.locator('#works-title')).toHaveText(copy.works);
  await expect(page.locator('.works .section-heading > p')).toHaveText(copy.worksIntro);
  await expect(page.locator('.works .eyebrow')).toHaveCount(0);
  await expect(page.locator('.works')).toHaveCSS('font-family', await page.locator('.hero').evaluate(el=>getComputedStyle(el).fontFamily));
  for(const row of await page.locator('.project-link').all()){
   await row.scrollIntoViewIfNeeded();
   const destination=await row.evaluate(el=>el.tagName==='A')?row:row.locator('.project-image');
   const image=row.locator('img');
   await expect(destination).toHaveAttribute('target','_blank');
   await expect(destination).toHaveAttribute('rel','noopener noreferrer');
   if(await row.evaluate(el=>el.closest('.project')?.classList.contains('project--ifood-drone'))){
    await expect(destination).toHaveAttribute('href','https://ifood-drone-conceito.vercel.app/');
    await expect(destination).toHaveAccessibleName(new RegExp(copy.exploreProject));
    await expect(row.locator('.project-actions a')).toHaveAttribute('href','https://www.figma.com/design/m3vodx4bw6YMFY6prJYRWi/');
    await expect(row.locator('.project-actions a')).toHaveAccessibleName(/Figma/);
    await expect(row.locator('.project-actions a')).toHaveAttribute('target','_blank');
    await expect(row.locator('.project-actions a')).toHaveAttribute('rel','noopener noreferrer');
    await expect(row.locator('.project-copy > p').nth(1)).toHaveText(copy.descriptions[3]);
    await expect(image).toHaveCSS('object-fit','cover');
   }else if(await row.evaluate(el=>el.closest('.project')?.classList.contains('project--agrofield'))){
    await expect(destination).toHaveAttribute('href','https://agrofield-eight.vercel.app/');
    await expect(destination).toHaveAccessibleName(new RegExp(copy.exploreProject));
    await expect(row.locator('.project-actions a')).toHaveCount(1);
    await expect(row.locator('.project-actions a')).toHaveAttribute('href','https://www.figma.com/design/RkvdVt8YDMc5H7oYUA5c0N/');
    await expect(row.locator('.project-actions a')).toHaveAccessibleName(/Figma/);
    await expect(row.locator('.project-copy > p').nth(1)).toHaveText(copy.descriptions[1]);
    await expect(image).toHaveAttribute('src',route('images/agrofield-cover.webp'));
    await expect(image).toHaveCSS('object-fit','contain');
   }else if(await row.evaluate(el=>el.closest('.project')?.classList.contains('project--aquawatch'))){
    await expect(destination).toHaveAttribute('href','https://tricialinewberg.github.io/CaseStudyWearOS/');
    await expect(row.locator('.project-actions a').first()).toHaveAttribute('href','https://www.figma.com/design/SfCZ282jGtmuRXsWhNgRkk/');
    await expect(image).toHaveCSS('object-fit','contain');
   }else if(await row.evaluate(el=>el.closest('.project')?.classList.contains('project--once-upon-a-bitcoin'))){
    await expect(destination).toHaveAttribute('href','https://once-upon-a-bitcoin.vercel.app/');
    await expect(destination).toHaveAccessibleName(new RegExp(copy.exploreWebsite));
    await expect(row.locator('.project-copy > p').nth(1)).toHaveText(copy.descriptions[4]);
    await expect(image).toHaveAttribute('src',route('images/once-upon-a-bitcoin-cover.webp'));
    await expect(image).toHaveCSS('object-fit','contain');
   }else if(await row.evaluate(el=>el.closest('.project')?.classList.contains('project--sena-pinheiro'))){
    await expect(destination).toHaveAttribute('href','https://sena-pinheiro.vercel.app/');
    await expect(destination).toHaveAccessibleName(new RegExp(copy.exploreWebsite));
    await expect(row.locator('.project-copy > p').nth(1)).toHaveText(copy.descriptions[7]);
    await expect(image).toHaveCSS('object-fit','contain');
   }else{
    await expect(destination).toHaveAttribute('href',/^https:\/\/www\.behance\.net\/gallery\//);
    await expect(destination).toHaveAccessibleName(/Behance/);
    await expect(image).toHaveCSS('object-fit','contain');
   }
   await expect.poll(()=>image.evaluate(img=>(img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
   const cover=(await row.locator('.project-image').boundingBox())!;
   const projectCopy=(await row.locator('.project-copy').boundingBox())!;
   expect(cover.width).toBeGreaterThan(cover.height);
   expect(cover.width).toBeGreaterThanOrEqual(width<600?100:250);
   const isSatra=await row.evaluate(el=>el.closest('.project')?.classList.contains('project--satra-wallet'));
   await expect(image).toHaveCSS('object-position',isSatra?'50% 100%':'50% 50%');
   if(isSatra) {
    const asset=(await row.locator('.project-image .asset').boundingBox())!;
    const img=(await image.boundingBox())!;
    expect(img.y+img.height).toBeLessThanOrEqual(asset.y+asset.height+1);
   }
   expect(projectCopy.x).toBeGreaterThan(cover.x+cover.width);
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
  await page.locator('.ticket').click();
  await expect(page).toHaveURL(/#projects$/);
  if(width<850){await page.locator('.menu-toggle').click();await expect(page.locator('#main-nav')).toBeVisible();await page.keyboard.press('Escape');await expect(page.locator('.menu-toggle')).toBeFocused();await expect(page.locator('#main-nav')).toBeHidden()}
  const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
  expect(result.violations).toEqual([]);expect(errors).toEqual([]);
  await expect(page.locator('.contact-links a > span:not(.sr-only)')).toHaveText(['GitHub','LinkedIn','Email','WhatsApp']);
  await expect(page.locator('.contact-links a').first()).toHaveAttribute('href','https://github.com/tricialinewberg');
  await expect(page.locator('.footer')).toHaveText('Trícia Linewberg');
  await expect(page.locator('.contact')).not.toContainText('Instagram');
  for(const link of await page.locator('.contact-links a').all()){await expect(link).toHaveCSS('border-top-width','0px');await expect(link).toHaveCSS('background-color','rgba(0, 0, 0, 0)');}
  if([375,1440].includes(width)){await page.locator('#contact').screenshot({path:'work/test-results/contact-'+locale+'-'+width+'.png'});}
  await expect(page.locator('#about h2')).toHaveText(copy.about);
  await expect(page.locator('#about .biography')).toHaveCount(0);
  await expect(page.locator('.about-lead')).toHaveText(copy.aboutLead);
  await expect(page.locator('#awards-title')).toHaveText(copy.recognition);
  await expect(page.locator('.about-award h4')).toHaveText(copy.awardNames);
  await expect(page.locator('.award-placement')).toHaveText(copy.awards);
  await expect(page.locator('.competencies li')).toHaveText(copy.skills);
  await expect(page.locator('.award-detail')).toHaveText(copy.awardsDetail);
  await expect(page.locator('.competencies a, .competencies button, .competencies [tabindex]')).toHaveCount(0);
  if([320,375,768,1024,1440].includes(width)){await page.locator('#about-title').click();await page.mouse.move(0,0);await page.locator('#about').screenshot({path:`work/test-results/about-${locale}-${width}.png`});}
  if([320,375,1440].includes(width)){await page.locator('#works-title').click();await page.mouse.move(0,0);await page.locator('#projects').screenshot({path:`work/test-results/projects-${locale}-${width}.png`});}
 });
}
test('locale switching preserves section',async({page})=>{await page.goto(route('en/#about'));await page.getByRole('link',{name:'Español',exact:true}).click();await expect(page).toHaveURL(route('es/#about'));await expect(page.locator('html')).toHaveAttribute('lang','es');});
test('keyboard entry and reduced motion',async({page})=>{await page.emulateMedia({reducedMotion:'reduce'});await page.goto(route('en/'));await page.keyboard.press('Tab');await expect(page.getByRole('link',{name:'Skip to content'})).toBeFocused();expect(await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');});
test('project rows have visible keyboard focus',async({page})=>{await page.goto(route('en/'));await page.locator('.ticket').focus();await page.keyboard.press('Tab');await expect(page.locator('#marquee-pause')).toBeFocused();await page.keyboard.press('Tab');const links=page.locator('.project--satra-wallet a, .project--agrofield a, .project--aquawatch a, .project--ifood-drone a');for(const link of await links.all()){await expect(link).toBeFocused();expect(await link.evaluate(el=>getComputedStyle(el).outlineStyle)).toBe('solid');await page.keyboard.press('Tab');}});
test('root defaults to Portuguese and direct locale refreshes work',async({page})=>{
 await page.goto(base);
 await expect(page).toHaveURL(route('pt-br/'));
 for(const locale of ['pt-br','en','es']){
  await page.goto(route(`${locale}/`));
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang',locale==='pt-br'?'pt-BR':locale);
  await expect(page.locator('.languages a[aria-current="page"]')).toHaveAttribute('href',route(`${locale}/`));
  for(const href of await page.locator('.brand, .languages a').evaluateAll(links=>links.map(a=>a.getAttribute('href')!)))expect(href.startsWith(base)).toBe(true);
 }
});
