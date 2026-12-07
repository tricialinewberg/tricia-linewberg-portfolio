import {test,expect} from '@playwright/test';
import {translations,type Locale} from '../src/locales';
const base=process.env.VITE_BASE_PATH||'/';
const live='https://agrofield-eight.vercel.app/';
const figma='https://www.figma.com/design/RkvdVt8YDMc5H7oYUA5c0N/';
for(const locale of ['pt-br','en','es'] as Locale[])for(const width of [320,1440])test(`AgroField destinations ${locale} ${width}`,async({page,context})=>{
 await page.setViewportSize({width,height:900});await page.goto(`${base}${locale}/`);
 const project=page.locator('.project--agrofield');await project.scrollIntoViewIfNeeded();await page.waitForTimeout(1100);
 const t=translations[locale];
 await expect(page.locator('.project').nth(1)).toHaveClass(/project--agrofield/);
 await expect(page.locator('.project--assistant-to-the-villain')).toHaveCount(0);
 await expect(project.locator('.project-copy > p').nth(1)).toHaveText(t.descriptions[1]);
 await expect(project.locator('img')).toHaveAttribute('src',`${base}images/agrofield-cover.webp`);
 await expect.poll(()=>project.locator('img').evaluate(img=>(img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
 await expect(project.locator('img')).toHaveCSS('object-fit','contain');
 await expect(page.locator('a a')).toHaveCount(0);
 await expect(project.locator('.project-actions a')).toHaveCount(1);
 const links=project.locator('a');await expect(links).toHaveCount(3);
 for(let i=0;i<3;i++){
  await expect(links.nth(i)).toHaveAttribute('href',i===2?figma:live);
  await expect(links.nth(i)).toHaveAttribute('target','_blank');
  await expect(links.nth(i)).toHaveAttribute('rel','noopener noreferrer');
 }
 await expect(links.nth(1)).toHaveAccessibleName(`${t.exploreProject} — AgroField — ${t.newTab}`);
 await expect(links.nth(2)).toHaveAccessibleName(/Figma/);
 await page.locator('.project--satra-wallet a').last().focus();
 await page.keyboard.press('Tab');
 for(let i=0;i<3;i++){
  await expect(links.nth(i)).toBeFocused();await expect(links.nth(i)).toHaveCSS('outline-style','solid');
  await page.keyboard.press('Tab');
 }
 await expect(page.locator('.project--aquawatch a').first()).toBeFocused();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await context.route('https://agrofield-eight.vercel.app/**',r=>r.fulfill({body:'Live demo'}));
 await context.route('https://www.figma.com/**',r=>r.fulfill({body:'Design system'}));
 for(let i=0;i<3;i++){
  const popupPromise=page.waitForEvent('popup');await links.nth(i).click();const popup=await popupPromise;
  await expect(popup).toHaveURL(i===2?figma:live);await popup.close();
 }
});
